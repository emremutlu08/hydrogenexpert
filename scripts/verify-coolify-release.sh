#!/usr/bin/env bash
set -euo pipefail

release_hash=$(printf '%s\n' "$GITHUB_SHA" "$GITHUB_RUN_ID" "$GITHUB_RUN_ATTEMPT" | sha256sum)
release_hash=${release_hash%% *}
printf '%s' "$release_hash" > /opt/apps/hydrogenexpert/src/public/release-check.txt

if last_stdout_line=$(/opt/apps/deploy.sh hydrogenexpert 2>/dev/null | tail -n 1); then
  echo 'HydrogenExpert deploy command completed.'
else
  deploy_status=$?
  # The shared script can exit 1 when Coolify has queued the rollout but is still replacing the container.
  if [[ $deploy_status != 1 || $last_stdout_line != 'Coolify deployment queued' ]]; then
    echo "HydrogenExpert deploy command failed (exit $deploy_status)." >&2
    exit "$deploy_status"
  fi
  echo 'Coolify deployment queued. Waiting for the new release.'
fi

if ! image_id=$(timeout 5s docker image inspect --format '{{.Id}}' app-hydrogenexpert:latest 2>/dev/null) ||
  [[ ! $image_id =~ ^sha256:[0-9a-f]{64}$ ]]; then
  echo 'Could not resolve the HydrogenExpert build image ID.' >&2
  exit 1
fi

check_public_release() {
  local deadline=$1 attempt=$2
  local path remaining request_timeout code

  for path in "/release-check.txt?check=$release_hash&attempt=$attempt" / /hire-me /sitemap.xml; do
    remaining=$((deadline - SECONDS))
    (( remaining > 0 )) || return 1
    request_timeout=$((remaining < 5 ? remaining : 5))
    if [[ $path == /release-check.txt\?* ]]; then
      # Compare the exact body and status, including any extra bytes in the body.
      curl --silent --max-time "$request_timeout" --max-filesize 64 --header 'Cache-Control: no-cache' \
        --write-out '%{http_code}' "https://hydrogenexpert.co$path" |
        cmp -s - <(printf '%s200' "$release_hash") || return 1
    else
      code=$(curl --silent --output /dev/null --max-time "$request_timeout" \
        --write-out '%{http_code}' "https://hydrogenexpert.co$path") || return 1
      [[ $code == 200 ]] || return 1
    fi
  done
  (( SECONDS < deadline ))
}

wait_for_release() {
  local deadline=$((SECONDS + 180))
  local candidates container_id state remaining
  local attempt=0

  while (( SECONDS < deadline )); do
    if candidates=$(timeout 5s docker ps --no-trunc --filter "ancestor=$image_id" --filter 'name=^/app-' --format '{{.ID}}' 2>/dev/null); then
      while IFS= read -r container_id && (( SECONDS < deadline )); do
        [[ -n $container_id ]] || continue
        state=$(timeout 5s docker container inspect --format '{{.Image}} {{.State.Running}}' "$container_id" 2>/dev/null) || continue
        [[ $state == "$image_id true" ]] || continue

        if timeout 5s docker exec "$container_id" node -e '
          const { readFileSync } = require("node:fs");
          async function check() {
            if (readFileSync("/app/public/release-check.txt", "utf8") !== process.argv[1]) {
              return false;
            }
            const response = await fetch("http://127.0.0.1:3000/", {
              redirect: "manual",
              signal: AbortSignal.timeout(3000),
            });
            await response.body?.cancel();
            return response.status === 200;
          }
          check().then(ready => { if (!ready) process.exitCode = 1; })
            .catch(() => { process.exitCode = 1; });
        ' "$release_hash" >/dev/null 2>&1; then
          ((attempt += 1))
          check_public_release "$deadline" "$attempt" && return 0
        fi
      done <<< "$candidates"
    fi
    remaining=$((deadline - SECONDS))
    (( remaining > 0 )) || break
    sleep "$((remaining < 5 ? remaining : 5))"
  done
  return 1
}

if ! wait_for_release; then
  echo 'Timed out waiting for the HydrogenExpert release to pass container and public HTTP checks.' >&2
  exit 1
fi
echo 'Verified the new HydrogenExpert release inside its container and on the public site.'
