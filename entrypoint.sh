#!/bin/sh
set -e

cd /usr/share/nginx/html

npx json-server --watch db.json --host 127.0.0.1 --port 3000 &
JSON_PID=$!

trap "kill -TERM $JSON_PID 2>/dev/null; wait $JSON_PID" TERM INT

nginx -g 'daemon off;'
