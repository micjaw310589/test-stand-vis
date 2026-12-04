# how to run
1. clone the repo (duh)
2. open terminal at `test-stand-vis/teststand-dummy-api` catalog
3. to start dummy-server, run these commands (these are linux-specific):
```shell
python3 -m venv .venv
source .venv/bin/activate
python3 src/main.py
```
4. open separate terminal at `test-stand-vis` (main catalog)
5. run (i use node.js v24.22.1):
```shell
npm install
npm run dev
```

# implementation plan
###### idk i dunno what im doing

+ [x] prerequirements:
    + [x] download npm
    + [x] create github repo
    + [x] create vue+electron project
    + [x] configure vs-code
    + [x] initial commit
+ [x] "hello world": make electron app display simplest page in existance

+ [x] connection with backend
    + [x] create API documentation
    + [x] check how to send and receive data

+ [x] apache echarts
+ [x] it works (it just works)

+ [x] implement some mega simple command send (raw text input for now)
+ [x] add chart logic controls:
    - [x] auto x-axis and y-axis adjustment,
    - [x] manual x-axis scroll,
    - [x] x-axis range override,

+ [x] add combobox to chart - allow user to switch between what sensor data is displayed at what chart
+ [x] copy the chart 3 times

+ [x] add http get command
+ [x] create component for file download page
+ [x] open page inside another window

+ [x] create command panel (form)

+ [x] distinguish one frame from another in websocket onmessage (DATA and ERR)
+ [x] display ERR's in MessagePanel (create a component for that).

+ [x] add data export/import to CSV
+ [x] add "new reading"/"clear charts" button
+ [x] update messagepanel by adding message type enum(?) for success
+ [ ] improve ui a little
+ [ ] refactor components (mainly divide big components into smaller ones and clean up css) (really not fond of that bullet point)
