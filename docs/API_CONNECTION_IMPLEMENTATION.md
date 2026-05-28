# Test Stand Visualization - API Connection Implementation Plan

## 1. Overview

This document outlines the technical implementation plan for creating backend connection services to interface with the ESP32 test stand firmware. The implementation will build upon the existing Angular architecture while addressing crucial integrity points and potential conflicts.

## 2. Current Architecture Analysis

### 2.1 Existing Components

- **WebSocketService**: Basic WebSocket connection to `/ws` endpoint
- **FileService**: HTTP client for file operations (`/download` endpoint)
- **TelemetryComponent**: Consumes WebSocket messages for display
- **Proxy Configuration**: Routes `/ws`, `/download`, and `/fileserver` to `localhost:5000`

### 2.2 Current Limitations

- WebSocket service lacks command sending functionality
- No implementation for WebSocket console commands (SET, GET, START, etc.)
- File download functionality is incomplete
- No state management for ESP32 operating modes
- No error handling for WebSocket disconnections/reconnections
- No telemetry data parsing/processing

## 3. Implementation Plan

### 3.1 WebSocket Service Enhancement

**Objective**: Extend WebSocketService to support bidirectional communication and command execution.

**Implementation Steps**:

1. **Add Command Sending Method**
   - Implement `sendCommand(command: string): Promise<string>` method
   - Handle command queueing to prevent race conditions
   - Add response matching using command IDs

2. **Enhanced Connection Management**
   - Implement automatic reconnection with exponential backoff
   - Add connection state observables (`connected$`, `reconnecting$`)
   - Implement PING/PONG heartbeat monitoring

3. **Telemetry Data Processing**
   - Parse incoming DATA frames according to specification
   - Extract sensor values with proper hex decoding
   - Map sensor IDs to human-readable names

4. **Error Handling**
   - Parse and categorize error responses
   - Implement error recovery strategies
   - Add error event observables

### 3.2 Console Command Service

**Objective**: Create a dedicated service for ESP32 console commands with mode awareness.

**Implementation Steps**:

1. **Command Service Interface**
   - Create `ConsoleCommandService` with typed methods for each command
   - Implement mode restriction enforcement
   - Add command validation

2. **Command Implementations**
   - `startAcquisition(durationSeconds: number): Promise<void>`
   - `stopAcquisition(): Promise<void>`
   - `setChannelConfig(modifier: string, value: string): Promise<void>`
   - `getChannelConfig(modifier: string): Promise<string>`
   - `createLogFile(filename: string): Promise<void>`
   - `getStatus(): Promise<string>`
   - `resetDevice(): Promise<void>`
   - `setOutputMode(channel: number, mode: string): Promise<void>`
   - `writeOutput(channel: number, state: 'high' | 'low'): Promise<void>`

3. **State Management**
   - Track current ESP32 operating mode
   - Maintain channel configuration state
   - Implement mode transition validation

### 3.3 File Service Enhancement

**Objective**: Complete file download functionality and add file management.

**Implementation Steps**:

1. **File Listing Parsing**
   - Parse HTML response from `/download` endpoint
   - Extract file information and download links
   - Create structured file list observable

2. **File Download Implementation**
   - Implement `downloadFile(filename: string): Observable<Blob>`
   - Handle chunked file transfers
   - Add progress reporting

3. **File Management**
   - Add file deletion capability (if supported by firmware)
   - Implement file metadata extraction
   - Add file type validation

### 3.4 Telemetry Service

**Objective**: Create a dedicated telemetry processing service.

**Implementation Steps**:

1. **Data Processing Pipeline**
   - Parse raw DATA frames
   - Convert hex values to engineering units
   - Apply sensor-specific scaling factors

2. **Data Aggregation**
   - Implement time-series data buffering
   - Add data sampling/decimation options
   - Provide historical data access

3. **Real-time Processing**
   - Calculate derived metrics (averages, rates, etc.)
   - Implement threshold alerts
   - Add data quality validation

### 3.5 State Management Integration

**Objective**: Integrate with application state management.

**Implementation Steps**:

1. **NgRx Store Integration**
   - Create feature stores for:
     - Connection state
     - ESP32 operating mode
     - Channel configurations
     - Telemetry data
     - File listings

2. **Selectors and Actions**
   - Define comprehensive action set
   - Create derived selectors for UI components
   - Implement state persistence

## 4. Crucial Integrity Points

### 4.1 WebSocket Connection Reliability

**Challenges**:
- Network instability in test environments
- ESP32 resource constraints
- WebSocket protocol limitations

**Solutions**:
- Implement robust reconnection logic
- Use PING/PONG for connection health monitoring
- Add command queueing with retry logic
- Implement graceful degradation during disconnections

### 4.2 Command Execution Integrity

**Challenges**:
- Mode-dependent command restrictions
- Command sequencing requirements
- Error recovery

**Solutions**:
- Enforce mode restrictions at service level
- Implement command pre-flight validation
- Add transaction-like command sequences
- Provide clear error feedback to UI

### 4.3 Data Consistency

**Challenges**:
- Telemetry data parsing accuracy
- Sensor value interpretation
- Timing synchronization

**Solutions**:
- Rigorous data frame validation
- Sensor ID to name mapping
- Timestamp synchronization
- Data quality indicators

### 4.4 State Synchronization

**Challenges**:
- UI state vs. device state divergence
- Race conditions in bidirectional communication
- Mode transition handling

**Solutions**:
- Implement state reconciliation protocols
- Add optimistic UI updates with rollback
- Use atomic state transitions
- Provide clear state indicators

## 5. Potential Conflicts and Resolutions

### 5.1 WebSocket vs. HTTP Endpoints

**Conflict**: WebSocket commands vs. HTTP file operations may interfere.

**Resolution**:
- Implement request prioritization
- Add WebSocket command throttling during file transfers
- Provide clear user feedback about operation conflicts

### 5.2 Mode Transition Timing

**Conflict**: Commands may be sent during mode transitions.

**Resolution**:
- Implement mode transition state
- Queue commands during transitions
- Add transition timeout handling

### 5.3 Data Rate Limitations

**Conflict**: High telemetry data rates may overwhelm UI.

**Resolution**:
- Implement data decimation
- Add adaptive sampling
- Provide user-configurable refresh rates

### 5.4 Browser Compatibility

**Conflict**: WebSocket implementation differences across browsers.

**Resolution**:
- Use feature detection
- Implement polyfills where needed
- Add comprehensive browser testing

## 6. Implementation Phases

### Phase 1: Core Infrastructure (2-3 days)
- Enhance WebSocketService with command support
- Implement basic console command service
- Add connection state management
- Create telemetry data parsing

### Phase 2: Command Implementation (3-4 days)
- Implement all console commands with validation
- Add mode restriction enforcement
- Create state management integration
- Implement error handling

### Phase 3: File Operations (2-3 days)
- Complete file listing and download functionality
- Add file management features
- Implement progress reporting

### Phase 4: Advanced Features (3-4 days)
- Add telemetry processing and aggregation
- Implement derived metrics
- Add threshold alerts
- Create data visualization hooks

### Phase 5: Testing and Optimization (3-5 days)
- Comprehensive unit testing
- Integration testing
- Performance optimization
- Browser compatibility testing

## 7. Testing Strategy

### 7.1 Unit Testing
- Mock WebSocket connections
- Test command parsing and validation
- Verify data processing accuracy
- Test error handling scenarios

### 7.2 Integration Testing
- Test with ESP32 firmware simulator
- Verify end-to-end command flows
- Test state synchronization
- Validate data consistency

### 7.3 Performance Testing
- Measure WebSocket throughput
- Test with high data rates
- Verify memory usage patterns
- Assess CPU utilization

### 7.4 User Acceptance Testing
- Validate UI integration
- Test error recovery scenarios
- Verify user workflows
- Assess overall system usability

## 8. Documentation Requirements

- API service documentation
- Command reference guide
- Error code documentation
- Integration examples
- Troubleshooting guide

## 9. Future Considerations

- WebSocket protocol version compatibility
- Firmware update mechanisms
- Multi-device support
- Authentication and security
- Data export/import capabilities