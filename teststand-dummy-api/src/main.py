#!/usr/bin/env python3
"""
Test Stand Dummy API - Local imitation of ESP32 API endpoints
for frontend application testing.
"""

import os
import time
import threading
import random
from flask import Flask, request, send_from_directory, render_template_string
import json
import asyncio
import websockets
from werkzeug.serving import make_server

app = Flask(__name__)

# Operating modes
SETUP = 0x10
RUN = 0x20
POSTRUN = 0x40
DATA_READ = 0x80

# Sensor IDs
SENSOR_IDS = {
    '0x21': 'ADS1234 #1 (Force) Channel 1',
    '0x22': 'ADS1234 #1 (Force) Channel 2',
    '0x23': 'ADS1234 #1 (Force) Channel 3',
    '0x24': 'ADS1234 #1 (Force) Channel 4',
    '0x31': 'ADS1234 #2 (Force) Channel 5',
    '0x32': 'ADS1234 #2 (Force) Channel 6',
    '0x33': 'ADS1234 #2 (Force) Channel 7',
    '0x34': 'ADS1234 #2 (Force) Channel 8',
    '0x11': 'MCP9601 (Thermocouple) Channel 1',
    '0x12': 'MCP9601 (Thermocouple) Channel 2',
    '0x13': 'MCP9601 (Thermocouple) Channel 3',
    '0x41': 'Internal ADC Channel 1',
    '0x42': 'Internal ADC Channel 2',
    '0x43': 'Internal ADC Channel 3'
}

class SystemState:
    def __init__(self):
        self.mode = SETUP
        self.log_file = None
        self.sensor_config = {
            'f1': False, 'f2': False, 'f3': False, 'f4': False,
            'f5': False, 'f6': False, 'f7': False, 'f8': False,
            't1': False, 't2': False, 't3': False,
            'a1': False, 'a2': False,
            'o1': 0, 'o2': 0, 'o3': 0
        }
        self.output_modes = {
            'o1': 'OFF', 'o2': 'OFF', 'o3': 'OFF'
        }
        self.run_timer = None
        self.run_duration = 0
        self.run_start_time = 0

    def reset(self):
        self.mode = SETUP
        self.log_file = None
        self.sensor_config = {
            'f1': False, 'f2': False, 'f3': False, 'f4': False,
            'f5': False, 'f6': False, 'f7': False, 'f8': False,
            't1': False, 't2': False, 't3': False,
            'a1': False, 'a2': False,
            'o1': 0, 'o2': 0, 'o3': 0
        }
        self.output_modes = {
            'o1': 'OFF', 'o2': 'OFF', 'o3': 'OFF'
        }
        self.stop_run_timer()

    def start_run_timer(self, duration):
        self.run_duration = duration
        self.run_start_time = time.time()
        self.run_timer = threading.Timer(duration, self._timer_callback)
        self.run_timer.start()

    def stop_run_timer(self):
        if self.run_timer:
            self.run_timer.cancel()
            self.run_timer = None

    def _timer_callback(self):
        if self.mode == RUN:
            self.mode = POSTRUN
            # Note: We'll handle this in the telemetry thread

    def get_remaining_time(self):
        if self.mode == RUN and self.run_start_time > 0:
            elapsed = time.time() - self.run_start_time
            remaining = max(0, self.run_duration - elapsed)
            return remaining
        return 0

# Global system state
system_state = SystemState()

def generate_telemetry_data():
    """Generate mock telemetry data"""
    data = []
    for sensor_id in SENSOR_IDS.keys():
        # Generate random hex value (4 bytes)
        value = random.randint(0, 0xFFFFFFFF)
        data.append(f"{sensor_id}={value:08X}")
    return " ".join(data)

def parse_command(command):
    """Parse WebSocket command"""
    parts = command.strip().split()
    if not parts:
        return None, None, None

    cmd = parts[0].upper()
    modifier = None
    argument = None

    # Check for modifier (starts with -)
    if len(parts) > 1 and parts[1].startswith('-'):
        modifier = parts[1].lower()
        if len(parts) > 2:
            argument = parts[2]
    elif len(parts) > 1:
        argument = parts[1]

    return cmd, modifier, argument


@app.route('/download')
def download_site():
    """File download site - list files on SD card"""
    # Create a mock list of files
    mock_files = [
        "data_log_20240101.txt",
        "calibration_data.txt",
        "test_results.txt",
        "config_backup.txt"
    ]

    # Generate HTML page
    html_content = """
    <!DOCTYPE html>
    <html>
    <head>
        <title>File Download</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            h1 { color: #333; }
            ul { list-style-type: none; padding: 0; }
            li { margin: 10px 0; padding: 10px; background: #f5f5f5; border: 1px solid #ddd; }
            a { text-decoration: none; color: #0066cc; }
            a:hover { text-decoration: underline; }
        </style>
    </head>
    <body>
        <h1>SD Card Files</h1>
        <p>Available files for download:</p>
        <ul>
    """

    for file in mock_files:
        html_content += f'            <li><a href="/fileserver/{file}">{file}</a></li>\n'

    html_content += """
        </ul>
    </body>
    </html>
    """

    return render_template_string(html_content)

@app.route('/fileserver/<path:filename>')
def file_download(filename):
    """File download endpoint"""
    # Check if file extension is .txt
    if not filename.endswith('.txt'):
        return "Only .txt files are supported", 500

    # In a real implementation, this would serve the actual file
    # For this dummy API, we'll return mock content
    mock_content = f"This is mock content for file: {filename}\n"
    mock_content += "This would be the actual sensor data in a real implementation.\n"
    mock_content += f"File created: {time.strftime('%Y-%m-%d %H:%M:%S')}\n"
    mock_content += "Sensor readings would be stored here in CSV or similar format.\n"

    return mock_content, 200, {
        'Content-Type': 'text/plain',
        'Content-Disposition': f'attachment; filename="{filename}"'
    }

async def websocket_handler(websocket, path):
    """Handle WebSocket connections"""
    print("Client connected")
    try:
        # Add to active connections
        active_websockets.add(websocket)

        # Send connection established message
        await websocket.send('WebSocket connection established')

        async for message in websocket:
            print(f"Received command: {message}")

            # Strip leading quote if present (as per API spec)
            if message.startswith('"'):
                message = message[1:]

            cmd, modifier, argument = parse_command(message)

            if not cmd:
                await websocket.send('ERR Command-key-word-not-matched')
                continue

            # Process command
            response = process_command(cmd, modifier, argument)
            await websocket.send(response)

    except Exception as e:
        print(f"WebSocket error: {e}")
    finally:
        active_websockets.discard(websocket)
        print("Client disconnected")

def process_command(cmd, modifier, argument):
    """Process console commands"""
    try:
        if cmd == 'START':
            return handle_start(argument)
        elif cmd == 'STOP':
            return handle_stop()
        elif cmd == 'SET':
            return handle_set(modifier, argument)
        elif cmd == 'GET':
            return handle_get(modifier)
        elif cmd == 'FILE':
            return handle_file(argument)
        elif cmd == 'STATUS':
            return handle_status()
        elif cmd == 'RESET':
            return handle_reset()
        elif cmd == 'OMODE':
            return handle_omode(modifier, argument)
        elif cmd == 'OWRITE':
            return handle_owrite(modifier, argument)
        else:
            return 'ERR Command-key-word-not-matched'
    except Exception as e:
        print(f"Error processing command: {e}")
        return 'ERR Unknown-error'

def handle_start(argument):
    """Handle START command"""
    if system_state.mode != SETUP:
        return 'ERR Command-use-ouside-of-proper-mode'

    if not argument:
        return 'ERR Command-require-argument'

    try:
        duration = int(argument)
        if duration <= 0:
            return 'ERR Invalid-Argument'
    except ValueError:
        return 'ERR Invalid-Argument'

    if not system_state.log_file:
        return 'ERR Command-start-require-exsistence-of-log-file-use-FILE-command'

    system_state.mode = RUN
    system_state.start_run_timer(duration)
    return 'CMD OK'

def handle_stop():
    """Handle STOP command"""
    if system_state.mode != RUN:
        return 'ERR Command-use-ouside-of-proper-mode'

    system_state.mode = POSTRUN
    system_state.stop_run_timer()
    return 'CMD OK'

def handle_set(modifier, argument):
    """Handle SET command"""
    if system_state.mode != SETUP:
        return 'ERR Command-use-ouside-of-proper-mode'

    if not modifier or not argument:
        return 'ERR Command-require-modyfire'

    if modifier not in system_state.sensor_config:
        return 'ERR Invalid-Modyfire'

    # Handle force channels (f1-f8)
    if modifier.startswith('f') and len(modifier) == 2:
        if argument.lower() not in ['y', 'n']:
            return 'ERR Invalid-Argument'
        system_state.sensor_config[modifier] = (argument.lower() == 'y')
        return 'CMD OK'

    # Handle thermocouple channels (t1-t3)
    elif modifier.startswith('t') and len(modifier) == 2:
        if argument.lower() not in ['y', 'n']:
            return 'ERR Invalid-Argument'
        system_state.sensor_config[modifier] = (argument.lower() == 'y')
        return 'CMD OK'

    # Handle internal ADC channels (a1-a2)
    elif modifier.startswith('a') and len(modifier) == 2:
        if argument.lower() not in ['y', 'n']:
            return 'ERR Invalid-Argument'
        system_state.sensor_config[modifier] = (argument.lower() == 'y')
        return 'CMD OK'

    # Handle output channels (o1-o3)
    elif modifier.startswith('o') and len(modifier) == 2:
        try:
            value = int(argument)
            if value < 0:
                return 'ERR Invalid-Argument'
            system_state.sensor_config[modifier] = value
            return 'CMD OK'
        except ValueError:
            return 'ERR Invalid-Argument'

    else:
        return 'ERR Invalid-Modyfire'

def handle_get(modifier):
    """Handle GET command"""
    if system_state.mode != SETUP:
        return 'ERR Command-use-ouside-of-proper-mode'

    if not modifier:
        return 'ERR Command-require-modyfire'

    if modifier not in system_state.sensor_config:
        return 'ERR Invalid-Modyfire'

    value = system_state.sensor_config[modifier]
    if isinstance(value, bool):
        return f'GET {modifier} {"y" if value else "n"}'
    else:
        return f'GET {modifier} {value}'

def handle_file(argument):
    """Handle FILE command"""
    if system_state.mode != SETUP:
        return 'ERR Command-use-ouside-of-proper-mode'

    if not argument:
        return 'ERR Command-require-argument'

    # In a real implementation, this would create a file on SD card
    # For this dummy API, we just store the filename
    system_state.log_file = argument
    return 'CMD OK'

def handle_status():
    """Handle STATUS command"""
    if system_state.mode == SETUP:
        return 'CMD Mode-setup'
    elif system_state.mode == RUN:
        return 'CMD Mode-run'
    elif system_state.mode == POSTRUN:
        return 'CMD Mode-postrun'
    elif system_state.mode == DATA_READ:
        return 'CMD Mode-get-data'
    else:
        return 'ERR Mode-invalid-code'

def handle_reset():
    """Handle RESET command"""
    if system_state.mode != DATA_READ:
        return 'ERR Command-use-ouside-of-proper-mode'

    system_state.reset()
    return 'ESP Resets now'

def handle_omode(modifier, argument):
    """Handle OMODE command"""
    if system_state.mode != SETUP:
        return 'ERR Command-use-ouside-of-proper-mode'

    if not modifier or not argument:
        return 'ERR Command-require-modyfire'

    if modifier not in ['-o1', '-o2', '-o3']:
        return 'ERR Invalid-Modyfire'

    channel = modifier[2:]  # Extract 'o1', 'o2', 'o3'

    valid_modes = ['OFF', 'PULSE', 'PERSIST', 'API']
    if argument.upper() not in valid_modes:
        return 'ERR Invalid-Argument'

    system_state.output_modes[channel] = argument.upper()
    return 'CMD OK'

def handle_owrite(modifier, argument):
    """Handle OWRITE command"""
    if not modifier or not argument:
        return 'ERR Command-require-modyfire'

    if modifier not in ['-o1', '-o2', '-o3']:
        return 'ERR Invalid-Modyfire'

    channel = modifier[2:]  # Extract 'o1', 'o2', 'o3'

    if system_state.output_modes[channel] != 'API':
        return 'ERR Invalid-output-channel-mode'

    if argument.lower() not in ['h', 'l']:
        return 'ERR Invalid-Argument'

    # In a real implementation, this would set the GPIO pin
    # For this dummy API, we just acknowledge the command
    return 'CMD OK'

# Global variable to track active WebSocket connections
active_websockets = set()

def start_telemetry_thread():
    """Start background thread for telemetry data"""
    async def telemetry_loop():
        while True:
            if not active_websockets:
                await asyncio.sleep(1)
                continue

            # Send telemetry data to all connected clients
            data = generate_telemetry_data()
            message = f'"DATA {data}"'

            # Send to all active WebSockets
            for ws in list(active_websockets):
                try:
                    await ws.send(message)
                except Exception as e:
                    print(f"Error sending to WebSocket: {e}")
                    active_websockets.discard(ws)

            # Wait for 250ms interval
            await asyncio.sleep(0.25)

    # Start the telemetry loop in a separate thread with its own event loop
    def run_telemetry_in_thread():
        loop = asyncio.new_event_loop()
        asyncio.set_event_loop(loop)
        loop.run_until_complete(telemetry_loop())

    thread = threading.Thread(target=run_telemetry_in_thread, daemon=True)
    thread.start()

async def run_server():
    """Run both HTTP and WebSocket servers"""
    # Start Flask HTTP server in a separate thread
    import threading
    def run_flask():
        app.run(host='0.0.0.0', port=5000, debug=False)

    flask_thread = threading.Thread(target=run_flask, daemon=True)
    flask_thread.start()

    # Start WebSocket server
    async with websockets.serve(websocket_handler, "0.0.0.0", 5001):
        print("Starting Test Stand Dummy API...")
        print("HTTP server running on: http://localhost:5000")
        print("WebSocket endpoint: ws://localhost:5001/ws")
        print("HTTP endpoints:")
        print("  GET /download - File download site")
        print("  GET /fileserver/<filename> - File download")
        print("WebSocket commands: START, STOP, SET, GET, FILE, STATUS, RESET, OMODE, OWRITE")

        await asyncio.Future()  # run forever

if __name__ == '__main__':
    # Start telemetry thread
    start_telemetry_thread()

    # Run both servers
    asyncio.run(run_server())
