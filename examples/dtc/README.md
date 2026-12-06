# Description

This directory contains an OBD-II Diagnostic Trouble Codes (DTC) reader application for Hudiy. Communication with the ELM327 adapter is handled via the Hudiy API.

The application consists of two components:

- Python backend
- HTML/JavaScript frontend

![Main screen](../../images/screenshot73.png)

![Main screen](../../images/screenshot74.png)

## HTML/JavaScript

The frontend communicates with the Python backend via a simple REST API. It displays the list of stored trouble codes, allows viewing details for each code, and provides controls to refresh or clear the codes.

The frontend is fully integrated with Hudiy's native UI.

## Python

The Python backend features a simple Flask HTTP server that serves both the application and the REST API.

Through the REST API, the frontend can check connection status via `GET /status`, scan stored DTCs via `GET /dtcs`, clear trouble codes via `POST /clear`, and close the application via `POST /close`.

The Hudiy API is used to communicate with the ELM327 device.

Fault code names and descriptions are stored in [dtc_codes.json](dtc_codes.json) and can be extended.

### Mock

[dtc_mock.py](dtc_mock.py) contains an example that does not require an ELM327 adapter and instead returns a sample set of DTCs. You can use it for testing the UI or as a starting point for your own data source.

## Dependencies

To use the script, the following dependencies must be installed:

```bash
sudo apt install -y python3-flask python3-flask-cors python3-jinja2 python3-protobuf python3-websocket
```

## How to run

After installing dependencies simply run

```bash
python3 dtc.py
```

### Autostart

The script can be configured to run automatically at system startup, for example, by adding it to **$HOME/.config/labwc/autostart** (before Hudiy startup)

```bash
python3 /home/pi/hudiy/examples/dtc/dtc.py &
```

*Note: Update the path to dtc.py to match your local file location.*

## Example configuration

Example configuration is available in config directory.