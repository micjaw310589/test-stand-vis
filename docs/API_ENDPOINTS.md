# Test Stand Firmware — API Endpoints

> ESP32 HTTP server running on port **80** (default `HTTPD_DEFAULT_CONFIG`).
> Wi-Fi AP credentials: SSID `TEST_AP_ESP32` / Password `qwerty123`

---

## 1. HTTP Endpoints

### 1.1 `GET /ws` — WebSocket Upgrade

| Property | Value |
|---|---|
| **URI** | `/ws` |
| **Method** | `GET` (upgrade to WebSocket) |
| **Handler** | `WS_handlder` |
| **Source** | [WEB_server.c:188-195](file:///home/reddiusz/Projects/Repos/teststand_firmware/main/WEB_server.c#L188-L195) |

**Purpose:** Opens a WebSocket connection used for bidirectional communication between the ground station control app and the ESP32. Once the handshake completes, the connection supports:

- **Client → Server:** Sending text-based console commands (see [Section 2](#2-websocket-console-commands)).
- **Server → Client (async):** Periodic telemetry data pushes (`DATA` frames) at ~250 ms intervals, gated by a PING/PONG liveness check.
- **Control frames:** PING, PONG, and CLOSE are handled transparently.

---

### 1.2 `GET /download` — File Download Site

| Property    | Value                                                                                                       |
| ----------- | ----------------------------------------------------------------------------------------------------------- |
| **URI**     | `/download`                                                                                                 |
| **Method**  | `GET`                                                                                                       |
| **Handler** | `download_site_handle`                                                                                      |
| **Source**  | [WEB_server.c:201-239](file:///home/reddiusz/Projects/Repos/teststand_firmware/main/WEB_server.c#L201-L239) |

**Purpose:** Returns an HTML page listing all files stored on the SD card (`/sdcard` mount point). Each file entry includes a download link pointing to `/fileserver/<filename>`. Directories are skipped. Limited to a maximum of **32 files** (`SD_MAX_FILE_NUM`).

---

### 1.3 `GET /fileserver/*` — File Download

| Property | Value |
|---|---|
| **URI** | `/fileserver/*` (wildcard match) |
| **Method** | `GET` |
| **Handler** | `file_download_handle` |
| **Source** | [WEB_server.c:246-303](file:///home/reddiusz/Projects/Repos/teststand_firmware/main/WEB_server.c#L246-L303) |

**Purpose:** Serves individual files from the SD card for download. The filename is extracted from the URI path. Only `.txt` files are supported — any other extension returns a `500` error. The response uses `Content-Type: text/plain` with `Content-Disposition: attachment` to trigger a browser download. Files are streamed in 4 KB chunks (`FILE_BUFFOR_SIZE`).

---

## 2. WebSocket Console Commands

All commands below are sent as **text frames** over the WebSocket connection at `/ws`. The firmware parses each message into up to three parts:

```
COMMAND [-modifier] [argument]
```

Responses are returned as text frames. On success, the response is `"CMD OK"` unless otherwise noted.

### Operating Mode Restrictions

The firmware operates in a state machine with four modes. Many commands are restricted to a specific mode:

| Mode          | Code   | Description                                               |
| ------------- | ------ | --------------------------------------------------------- |
| **SETUP**     | `0x10` | Initial configuration mode — most commands only work here |
| **RUN**       | `0x20` | Active data acquisition in progress                       |
| **POSTRUN**   | `0x40` | Acquisition complete, data being finalized                |
| **DATA_READ** | `0x80` | Data available for download                               |

---

### 2.1 `START <time_seconds>`

| Property             | Value                                                                                                 |
| -------------------- | ----------------------------------------------------------------------------------------------------- |
| **Syntax**           | `START <time>`                                                                                        |
| **Modifier**         | None                                                                                                  |
| **Argument**         | Duration in seconds (integer, must be > 0)                                                            |
| **Mode restriction** | SETUP only                                                                                            |
| **ID Code**          | `0x01`                                                                                                |
| **Source**           | [console.c:678-691](file:///home/reddiusz/Projects/Repos/teststand_firmware/main/console.c#L678-L691) |

**Purpose:** Starts data acquisition for the specified duration. Transitions the system from SETUP to RUN mode. Requires a log file to have been previously created with the `FILE` command.

**Errors:**
- `ERR Command-use-ouside-of-proper-mode` — not in SETUP mode
- `ERR Command-start-require-exsistence-of-log-file-use-FILE-command` — no log file created
- `ERR Invalid-Argument` — argument is 0 or non-numeric

---

### 2.2 `STOP`

| Property | Value |
|---|---|
| **Syntax** | `STOP` |
| **Modifier** | None |
| **Argument** | None |
| **Mode restriction** | RUN only |
| **ID Code** | `0x02` |
| **Source** | [console.c:693-700](file:///home/reddiusz/Projects/Repos/teststand_firmware/main/console.c#L693-L700) |

**Purpose:** Manually stops an active data acquisition session. Transitions the system from RUN to POSTRUN mode.

---

### 2.3 `SET <-modifier> <argument>`

| Property | Value |
|---|---|
| **Syntax** | `SET -<type><channel> <y\|n\|value>` |
| **Modifier** | Required |
| **Argument** | Required |
| **Mode restriction** | SETUP only |
| **ID Code** | `0x03` |
| **Source** | [console.c:279-504](file:///home/reddiusz/Projects/Repos/teststand_firmware/main/console.c#L279-L504) |

**Purpose:** Configures sensor channel enable/disable state or output channel parameters.

#### Modifier types

| Modifier      | Channels                      | Argument     | Description                                                                          |
| ------------- | ----------------------------- | ------------ | ------------------------------------------------------------------------------------ |
| `-f1` … `-f8` | Force (ADS1234) ch 1–8        | `y` / `n`    | Enable/disable force measurement channel                                             |
| `-t1` … `-t3` | Thermocouple (MCP9601) ch 1–3 | `y` / `n`    | Enable/disable temperature channel                                                   |
| `-a1` … `-a2` | Internal ADC ch 1–2           | `y` / `n`    | Enable/disable internal ADC channel                                                  |
| `-o1` … `-o3` | Output ch 1–3                 | integer (ms) | Set output channel pulse period parameter (in milliseconds, stored internally as µs) |

**Examples:**
```
SET -f1 y       → Enable force channel 1
SET -t2 n       → Disable thermocouple channel 2
SET -o1 500     → Set output channel 1 parameter to 500 ms
```

---

### 2.4 `GET <-modifier>`

| Property | Value |
|---|---|
| **Syntax** | `GET -<type><channel>` |
| **Modifier** | Required |
| **Argument** | None |
| **Mode restriction** | SETUP only |
| **ID Code** | `0x04` |
| **Source** | [console.c:506-635](file:///home/reddiusz/Projects/Repos/teststand_firmware/main/console.c#L506-L635) |

**Purpose:** Queries the current configuration of a sensor or output channel.

#### Modifier types

| Modifier      | Channels                      | Response                                     |
| ------------- | ----------------------------- | -------------------------------------------- |
| `-f1` … `-f8` | Force (ADS1234) ch 1–8        | `GET -fN y` or `GET -fN n`                   |
| `-t1` … `-t3` | Thermocouple (MCP9601) ch 1–3 | `GET -tN y` or `GET -tN n`                   |
| `-a1` … `-a2` | Internal ADC ch 1–2           | `GET -aN y` or `GET -aN n`                   |
| `-o1` … `-o3` | Output ch 1–3                 | `GET -oN <value_ms>` (parameter value in ms) |

**Examples:**
```
GET -f1          → "GET -f1 y"   (force channel 1 is enabled)
GET -o2          → "GET -o2 500" (output channel 2 param = 500 ms)
```

---

### 2.5 `FILE <filename>`

| Property | Value |
|---|---|
| **Syntax** | `FILE <filename>` |
| **Modifier** | None |
| **Argument** | Log file name (string) |
| **Mode restriction** | SETUP only |
| **ID Code** | `0x05` |
| **Source** | [console.c:637-646](file:///home/reddiusz/Projects/Repos/teststand_firmware/main/console.c#L637-L646) |

**Purpose:** Creates a new log file on the SD card with the specified name. This file is required before `START` can be executed — it will store recorded sensor data.

**Errors:**
- `ERR File-creation-failed` — SD card issue or filesystem error

---

### 2.6 `STATUS`

| Property | Value |
|---|---|
| **Syntax** | `STATUS` |
| **Modifier** | None |
| **Argument** | None |
| **Mode restriction** | None (works in any mode) |
| **ID Code** | `0x06` |
| **Source** | [console.c:648-676](file:///home/reddiusz/Projects/Repos/teststand_firmware/main/console.c#L648-L676) |

**Purpose:** Returns the current operating mode of the system.

**Responses:**

| Mode | Response |
|---|---|
| SETUP | `CMD Mode-setup` |
| RUN | `CMD Mode-run` |
| POSTRUN | `CMD Mode-postrun` |
| DATA_READ | `CMD Mode-get-data` |
| Unknown | `ERR Mode-invalid-code` |

---

### 2.7 `RESET`

| Property | Value |
|---|---|
| **Syntax** | `RESET` |
| **Modifier** | None |
| **Argument** | None |
| **Mode restriction** | DATA_READ only |
| **ID Code** | `0x07` |
| **Source** | [console.c:702-709](file:///home/reddiusz/Projects/Repos/teststand_firmware/main/console.c#L702-L709) |

**Purpose:** Triggers a full ESP32 reset. Closes any open WebSocket connection and stops the HTTP server before resetting. Can only be called after data acquisition is complete and the system is in DATA_READ mode.

**Response:** `ESP Resets now`

---

### 2.8 `OMODE <-modifier> <mode>`

| Property | Value |
|---|---|
| **Syntax** | `OMODE -o<channel> <mode>` |
| **Modifier** | Required (`-o1`, `-o2`, `-o3`) |
| **Argument** | Required (mode string) |
| **Mode restriction** | SETUP only |
| **ID Code** | `0x08` |
| **Source** | [console.c:711-764](file:///home/reddiusz/Projects/Repos/teststand_firmware/main/console.c#L711-L764) |

**Purpose:** Sets the operating mode for an output channel (GPIO pins 48, 47, 21).

| Mode Argument | Description |
|---|---|
| `OFF` | Output disabled |
| `PULSE` | Pulsed output using the period set via `SET -oN` |
| `PERSIST` | Persistent (held) output |
| `API` | Manual control via `OWRITE` command |

**Examples:**
```
OMODE -o1 PULSE      → Set output channel 1 to pulse mode
OMODE -o2 API        → Set output channel 2 to API-controlled mode
```

---

### 2.9 `OWRITE <-modifier> <state>`

| Property | Value |
|---|---|
| **Syntax** | `OWRITE -o<channel> <h\|l>` |
| **Modifier** | Required (`-o1`, `-o2`, `-o3`) |
| **Argument** | Required (`h` = high, `l` = low) |
| **Mode restriction** | None (but channel must be in API mode) |
| **ID Code** | `0x09` |
| **Source** | [console.c:766-803](file:///home/reddiusz/Projects/Repos/teststand_firmware/main/console.c#L766-L803) |

**Purpose:** Directly sets the state of an output channel GPIO pin. The target channel must have been previously configured to `API` mode using `OMODE`.

**Errors:**
- `ERR Invalid-output-channel-mode` — channel is not in API mode

**Examples:**
```
OWRITE -o1 h         → Set output channel 1 HIGH
OWRITE -o3 l         → Set output channel 3 LOW
```

---

## 3. WebSocket Async Telemetry (Server → Client)

| Property | Value |
|---|---|
| **Source** | [WEB_server.c:408-422](file:///home/reddiusz/Projects/Repos/teststand_firmware/main/WEB_server.c#L408-L422), [console.c:919-961](file:///home/reddiusz/Projects/Repos/teststand_firmware/main/console.c#L919-L961) |

**Purpose:** While the WebSocket is open, a background FreeRTOS task periodically pushes sensor telemetry data to the client every **250 ms** (`WS_GROUND_STATION_UPDATE_PERIOD_MS`). The task first sends a PING frame; if a PONG is received (confirming connectivity), it sends a DATA text frame.

### DATA Frame Format

```
"DATA <record1> <record2> ... <recordN>"
```

Each record follows the format `<ID>=<HEX_VALUE>`, separated by spaces. The ID encodes the sensor type and channel number:

| ID (hex) | Sensor                 | Channel   |
| -------- | ---------------------- | --------- |
| `0x21`   | ADS1234 #1 (Force)     | Channel 1 |
| `0x22`   | ADS1234 #1 (Force)     | Channel 2 |
| `0x23`   | ADS1234 #1 (Force)     | Channel 3 |
| `0x24`   | ADS1234 #1 (Force)     | Channel 4 |
| `0x31`   | ADS1234 #2 (Force)     | Channel 5 |
| `0x32`   | ADS1234 #2 (Force)     | Channel 6 |
| `0x33`   | ADS1234 #2 (Force)     | Channel 7 |
| `0x34`   | ADS1234 #2 (Force)     | Channel 8 |
| `0x11`   | MCP9601 (Thermocouple) | Channel 1 |
| `0x12`   | MCP9601 (Thermocouple) | Channel 2 |
| `0x13`   | MCP9601 (Thermocouple) | Channel 3 |
| `0x41`   | Internal ADC           | Channel 1 |
| `0x42`   | Internal ADC           | Channel 2 |
| `0x43`   | Internal ADC           | Channel 3 |

> **Note:** When `ANGULAR_CONTROL_APP` is defined (default), DATA frames are wrapped in double quotes: `"DATA ... "`. Client-sent commands also have a leading `"` stripped before parsing.

---

## 4. Error Responses Reference

| Error Response                                                      | Meaning                                          |
| ------------------------------------------------------------------- | ------------------------------------------------ |
| `ERR Command-key-word-not-matched`                                  | Command keyword not recognized                   |
| `ERR Command-must-not-contain-argument`                             | Unexpected argument provided                     |
| `ERR Command-require-argument`                                      | Required argument missing                        |
| `ERR Command-must-not-contain-modyfire`                             | Unexpected modifier provided                     |
| `ERR Command-require-modyfire`                                      | Required modifier missing                        |
| `ERR Invalid-Argument`                                              | Argument value not valid                         |
| `ERR Invalid-Modyfire`                                              | Modifier value not valid                         |
| `ERR Command-use-ouside-of-proper-mode`                             | Command used in wrong operating mode             |
| `ERR File-creation-failed`                                          | Log file could not be created on SD card         |
| `ERR Command-start-require-exsistence-of-log-file-use-FILE-command` | `START` called without creating a log file first |
| `ERR Invalid-output-channel-mode`                                   | `OWRITE` used on a channel not in API mode       |
| `ERR Unknown-error`                                                 | Unspecified internal error                       |
