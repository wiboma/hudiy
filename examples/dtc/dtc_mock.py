import logging
import threading
import time
from flask import Flask, jsonify, render_template
from flask_cors import CORS
import common.Api_pb2 as hudiy_api
from common.Client import Client, ClientEventHandler
from dtc_parser import describe_dtc, load_dtc_database

log = logging.getLogger('werkzeug')
log.setLevel(logging.ERROR)

app = Flask(__name__, template_folder='templates', static_folder='static')
CORS(app)

client = Client('DTC Mock')
api_lock = threading.Lock()
dtc_db = load_dtc_database()
MOCK_CODES = [
    'P0300',
    'P0302',
    'P0420',
    'B1318',
    'P0171',
    'P0128',
    'P0442',
    'C0035',
    'U0100',
    'P1570',
]

cleared = False


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/status', methods=['GET'])
def status():
    return jsonify({'connected': True})


@app.route('/dtcs', methods=['GET'])
def get_dtcs():
    global cleared
    time.sleep(0.3)
    if cleared:
        cleared = False
        return jsonify({'connected': True, 'dtcs': []})
    items = [describe_dtc(code, dtc_db) for code in MOCK_CODES]
    return jsonify({'connected': True, 'dtcs': items})


@app.route('/clear', methods=['POST'])
def clear_dtcs():
    global cleared
    time.sleep(0.3)
    cleared = True
    return jsonify({'ok': True})


@app.route('/close', methods=['POST'])
def close_app():
    msg = hudiy_api.DispatchAction()
    msg.action = 'go_home'
    with api_lock:
        ok = client.send(hudiy_api.MESSAGE_DISPATCH_ACTION, 0,
                         msg.SerializeToString())
    return jsonify({'ok': bool(ok)})


class EventHandler(ClientEventHandler):

    def on_hello_response(self, client, message):
        pass


def run_api():
    app.run(host='0.0.0.0', port=44413, debug=False, use_reloader=False)


def main():
    threading.Thread(target=run_api, daemon=True).start()
    client.set_event_handler(EventHandler())
    client.connect('127.0.0.1', 44405)


if __name__ == '__main__':
    main()
