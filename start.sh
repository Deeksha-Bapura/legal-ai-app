#!/bin/bash

echo "Starting LEGAL.ai..."
echo ""
echo "Opening browser in a few seconds..."
echo ""

# Wait a bit for the server to start, then open browser
(sleep 3 && open http://localhost:5173/) &

pnpm dev
