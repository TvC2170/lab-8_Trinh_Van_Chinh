#!/usr/bin/env bash
set -euo pipefail

mkdir -p screenshots

capture_log() {
  local title="$1" log_file="$2" image_file="$3"
  if [[ ! -s "$log_file" ]]; then
    printf 'Chưa có log cho bước này. Xem trạng thái trong results/STATUS.txt.\n' > "$log_file"
  fi
  rm -f -- "$image_file"
  TITLE="$title" LOG_FILE="$log_file" SHOT_FILE="$image_file" \
    xvfb-run -a -s '-screen 0 1920x1080x24' bash -c '
      xterm -geometry 160x48+0+0 -fa "DejaVu Sans Mono" -fs 11 -title "$TITLE" \
        -e bash -lc '\''tail -n 46 "$LOG_FILE"; sleep 3'\'' &
      sleep 2
      scrot -z "$SHOT_FILE"
      wait
    '
}

capture_log 'Lab 8 | Docker multi-stage build' results/docker-build.log screenshots/01-docker-build.png
capture_log 'Lab 8 | Docker image sizes' results/docker-images-size.log screenshots/02-docker-images-size.png
capture_log 'Lab 8 | Docker Compose services' results/compose-ps.log screenshots/03-compose-ps.png
capture_log 'Lab 8 | Docker Hub publish status' results/dockerhub.log screenshots/04-docker-hub.png
capture_log 'Lab 8 | Jenkins CD pipeline status' results/jenkins-status.log screenshots/05-jenkins-cd-pipeline.png
capture_log 'Lab 8 | Verify deployed app' results/verify-deploy.log screenshots/06-verify-deploy.png
capture_log 'Lab 8 | CI vs CD' results/ci-vs-cd-table.txt screenshots/07-ci-vs-cd-table.png
