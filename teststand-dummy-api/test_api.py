#!/usr/bin/env python3
"""
Test script for the Test Stand Dummy API
"""

import time
import requests
import socketio
import threading

# Test configuration
BASE_URL = "http://localhost:5000"
WS_URL = "ws://localhost:5000"

def test_http_endpoints():
    """Test HTTP endpoints"""
    print("Testing HTTP endpoints...")

    # Test /download endpoint
    try:
        response = requests.get(f"{BASE_URL}/download")
        if response.status_code == 200:
            print("✓ /download endpoint working")
            print(f"  Response length: {len(response.text)} characters")
        else:
            print(f"✗ /download endpoint failed: {response.status_code}")
    except Exception as e:
        print(f"✗ /download endpoint error: {e}")

    # Test /fileserver endpoint
    try:
        response = requests.get(f"{BASE_URL}/fileserver/test.txt")
        if response.status_code == 200:
            print("✓ /fileserver endpoint working")
            print(f"  Content-Type: {response.headers.get('Content-Type')}")
        else:
            print(f"✗ /fileserver endpoint failed: {response.status_code}")
    except Exception as e:
        print(f"✗ /fileserver endpoint error: {e}")

    # Test /fileserver with non-txt file (should return 500)
    try:
        response = requests.get(f"{BASE_URL}/fileserver/test.pdf")
        if response.status_code == 500:
            print("✓ /fileserver correctly rejects non-txt files")
        else:
            print(f"✗ /fileserver should reject non-txt files, got: {response.status_code}")
    except Exception as e:
        print(f"✗ /fileserver non-txt test error: {e}")

def test_websocket_commands():
    """Test WebSocket commands"""
    print("\nTesting WebSocket commands...")

    sio = socketio.Client()

    def on_connect():
        print("✓ WebSocket connected")

    def on_disconnect():
        print("WebSocket disconnected")

    def on_message(data):
        print(f"  Received: {data}")

    sio.on('connect', on_connect)
    sio.on('disconnect', on_disconnect)
    sio.on('message', on_message)

    try:
        sio.connect(WS_URL)
        time.sleep(1)  # Wait for connection

        # Test STATUS command
        sio.emit('message', 'STATUS')
        time.sleep(0.5)

        # Test FILE command
        sio.emit('message', 'FILE test_log.txt')
        time.sleep(0.5)

        # Test SET command
        sio.emit('message', 'SET -f1 y')
        time.sleep(0.5)

        # Test GET command
        sio.emit('message', 'GET -f1')
        time.sleep(0.5)

        # Test START command
        sio.emit('message', 'START 5')
        time.sleep(0.5)

        # Test STATUS again (should be RUN)
        sio.emit('message', 'STATUS')
        time.sleep(0.5)

        # Test STOP command
        sio.emit('message', 'STOP')
        time.sleep(0.5)

        # Test STATUS again (should be POSTRUN)
        sio.emit('message', 'STATUS')
        time.sleep(0.5)

        # Test OMODE command
        sio.emit('message', 'OMODE -o1 API')
        time.sleep(0.5)

        # Test OWRITE command
        sio.emit('message', 'OWRITE -o1 h')
        time.sleep(0.5)

        # Test RESET command (should fail - not in DATA_READ mode)
        sio.emit('message', 'RESET')
        time.sleep(0.5)

        sio.disconnect()
        print("✓ WebSocket commands test completed")

    except Exception as e:
        print(f"✗ WebSocket test error: {e}")

def test_telemetry():
    """Test telemetry data"""
    print("\nTesting telemetry data...")

    sio = socketio.Client()

    telemetry_received = False

    def on_message(data):
        nonlocal telemetry_received
        if isinstance(data, str) and data.startswith('"DATA'):
            telemetry_received = True
            print(f"✓ Telemetry received: {data[:50]}...")

    sio.on('message', on_message)

    try:
        sio.connect(WS_URL)
        time.sleep(3)  # Wait for telemetry messages

        if telemetry_received:
            print("✓ Telemetry data working")
        else:
            print("✗ No telemetry data received")

        sio.disconnect()

    except Exception as e:
        print(f"✗ Telemetry test error: {e}")

if __name__ == "__main__":
    print("Starting Test Stand Dummy API tests...")
    print(f"Testing against server at {BASE_URL}")

    # Wait a moment for server to start
    time.sleep(2)

    test_http_endpoints()
    test_websocket_commands()
    test_telemetry()

    print("\nTest completed!")