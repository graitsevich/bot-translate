#!/bin/bash
# Stop Translate Bot

echo "Stopping Translate Bot..."

pkill -f "node dist/bot.js"

if [ $? -eq 0 ]; then
    echo "Bot stopped successfully"
else
    echo "Bot was not running"
fi
