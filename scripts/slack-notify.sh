#!/bin/bash
# 프로젝트 루트의 .env.local에서 SLACK_WEBHOOK_URL 로드
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
ENV_FILE="$ROOT_DIR/.env.local"

if [ -f "$ENV_FILE" ]; then
  set -a
  source "$ENV_FILE"
  set +a
fi

# URL 미설정 시 조용히 종료 (훅 실패로 Claude Code를 중단시키지 않음)
if [ -z "$SLACK_WEBHOOK_URL" ]; then
  exit 0
fi

EVENT_TYPE="${1:-Unknown}"
TIMESTAMP=$(date '+%Y-%m-%d %H:%M:%S')

# stdin으로 Claude Code 이벤트 JSON 수신
INPUT=$(cat 2>/dev/null || echo "{}")

# Notification 이벤트에서 메시지 추출 (jq 없이 grep으로)
NOTIFICATION_MSG=$(echo "$INPUT" | grep -o '"message":"[^"]*"' | head -1 | sed 's/"message":"//;s/"//')

# Slack Block Kit 페이로드 구성
if [ "$EVENT_TYPE" = "Stop" ]; then
  ICON=":white_check_mark:"
  TITLE="Claude Code 작업 완료"
  BODY="작업이 완료되었습니다. 결과를 확인해주세요."
elif [ "$EVENT_TYPE" = "Notification" ]; then
  ICON=":bell:"
  TITLE="Claude Code 알림"
  BODY="${NOTIFICATION_MSG:-주의가 필요합니다.}"
else
  ICON=":robot_face:"
  TITLE="Claude Code 이벤트"
  BODY="$EVENT_TYPE 이벤트 발생"
fi

PAYLOAD=$(cat <<EOF
{
  "blocks": [
    {
      "type": "header",
      "text": { "type": "plain_text", "text": "$ICON $TITLE" }
    },
    {
      "type": "section",
      "text": { "type": "mrkdwn", "text": "$BODY" }
    },
    {
      "type": "context",
      "elements": [
        { "type": "mrkdwn", "text": ":clock3: $TIMESTAMP  |  :computer: $(hostname -s)" }
      ]
    }
  ]
}
EOF
)

curl -s -o /dev/null -X POST \
  -H 'Content-type: application/json' \
  --data "$PAYLOAD" \
  "$SLACK_WEBHOOK_URL"
