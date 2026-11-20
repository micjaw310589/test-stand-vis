#!/usr/bin/env python3
"""
Simple WebSocket test client to verify the new implementation
"""

import asyncio
import websockets
import time

async def test_websocket():
    """Test WebSocket connection and basic commands"""
    uri = "ws://localhost:5001/ws"

    try:
        async with websockets.connect(uri) as websocket:
            print("✅ WebSocket connection established")

            # Test connection message
            message = await websocket.recv()
            print(f"📥 Received: {message}")

            # Test STATUS command
            await websocket.send("STATUS")
            response = await websocket.recv()
            print(f"📥 STATUS response: {response}")

            # Test SET command
            await websocket.send("SET -f1 y")
            response = await websocket.recv()
            print(f"📥 SET response: {response}")

            # Test GET command
            await websocket.send("GET -f1")
            response = await websocket.recv()
            print(f"📥 GET response: {response}")

            # Test FILE command
            await websocket.send("FILE test_log.txt")
            response = await websocket.recv()
            print(f"📥 FILE response: {response}")

            # Test START command (should work now that we have a file)
            await websocket.send("START 10")
            response = await websocket.recv()
            print(f"📥 START response: {response}")

            # Wait for telemetry data
            print("🕒 Waiting for telemetry data...")
            for i in range(3):
                message = await websocket.recv()
                print(f"📥 Telemetry: {message[:50]}...")  # Show first 50 chars

            print("✅ All tests passed!")

    except Exception as e:
        print(f"❌ WebSocket test failed: {e}")

if __name__ == "__main__":
    asyncio.run(test_websocket())