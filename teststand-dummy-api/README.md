# Test Stand Dummy API

A local Python implementation that imitates the ESP32 API endpoints described in `API_ENDPOINTS.md` for frontend application testing.

## Features

- **HTTP Endpoints**:
  - `GET /ws` - WebSocket upgrade endpoint
  - `GET /download` - File download site (HTML page listing mock files)
  - `GET /fileserver/*` - File download endpoint (only accepts `.txt` files)

- **WebSocket Console Commands**:
  - `START <time_seconds>` - Start data acquisition
  - `STOP` - Stop data acquisition
  - `SET <-modifier> <argument>` - Configure sensor channels
  - `GET <-modifier>` - Query sensor configuration
  - `FILE <filename>` - Create log file
  - `STATUS` - Get current operating mode
  - `RESET` - Reset system (DATA_READ mode only)
  - `OMODE <-modifier> <mode>` - Set output channel mode
  - `OWRITE <-modifier> <state>` - Write to output channel

- **WebSocket Async Telemetry**:
  - Periodic sensor data pushes every ~250ms
  - PING/PONG liveness checking
  - Mock sensor data generation

## Installation

1. Clone this repository
2. Create and activate virtual environment:
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # Linux/Mac
   # venv\Scripts\activate  # Windows
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

## Usage

Start the server:
```bash
python src/main.py
```

The server will start on `http://localhost:5000` with the following endpoints:

- WebSocket: `ws://localhost:5000/ws`
- HTTP: `http://localhost:5000/download`
- HTTP: `http://localhost:5000/fileserver/<filename>`

## Testing

Run the test script to verify functionality:
```bash
python test_api.py
```

## Implementation Details

### Operating Modes
- `SETUP` (0x10) - Initial configuration mode
- `RUN` (0x20) - Active data acquisition
- `POSTRUN` (0x40) - Acquisition complete
- `DATA_READ` (0x80) - Data available for download

### Sensor Configuration
- Force channels: `f1-f8` (ADS1234 sensors)
- Thermocouple channels: `t1-t3` (MCP9601 sensors)
- Internal ADC channels: `a1-a2`
- Output channels: `o1-o3` (with configurable modes)

### Telemetry Data Format
```
"DATA <sensor_id>=<hex_value> <sensor_id>=<hex_value> ..."
```

Sensor IDs follow the format:
- `0x21-0x24`, `0x31-0x34` - Force sensors
- `0x11-0x13` - Thermocouple sensors
- `0x41-0x43` - Internal ADC sensors

## Frontend Integration

This dummy API is designed to be used with frontend applications that need to test against the ESP32 API without requiring the actual hardware. The WebSocket interface and HTTP endpoints match the specification in `API_ENDPOINTS.md`.

## Error Handling

The API implements the same error responses as the ESP32 firmware:
- Mode restrictions
- Argument validation
- Command parsing errors
- File type restrictions

## License

This project is for testing purposes only and mimics the behavior of the ESP32 firmware described in the original API specification.