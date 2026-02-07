#!/bin/bash
# Start Translate Bot

echo "Starting Translate Bot..."

# Check if already running
if pgrep -f "node dist/bot.js" > /dev/null; then
    echo "Bot is already running!"
    echo "To restart, run: ./stop.sh && ./start.sh"
    exit 1
fi

# Start bot
node dist/bot.js > bot.log 2>&1 &
BOT_PID=$!

echo "Bot started with PID: $BOT_PID"
echo "Logs: tail -f bot.log"
echo ""
echo "To stop: ./stop.sh"
