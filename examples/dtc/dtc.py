import itertools
import logging
import threading
from queue import Empty, Queue
from flask import Flask, jsonify, render_template
from flask_cors import CORS
import common.Api_pb2 as hudiy_api
from common.Client import Client, ClientEventHandler
from dtc_parser import describe_dtc, load_dtc_database, parse_dtc_response

log = logging.getLogger('werkzeug')
log.setLevel(logging.ERROR)

app = Flask(__name__, template_folder='templates', static_folder='static')
CORS(app)

client = Client('DTC')
request_counter = itertools.count(1)
pending_requests = {}
obd_lock = threading.Lock()
obd_connected = False
protocol_ready = False
dtc_db = load_dtc_database()


def query_obd(commands, timeout=20):
    response_queue = Queue()
    req_id = next(request_counter)
    pending_requests[req_id] = response_queue

    query = hudiy_api.QueryObdDeviceRequest()
    query.commands[:] = commands
    query.request_code = req_id

    try:
        with obd_lock:
            sent = client.send(hudiy_api.MESSAGE_QUERY_OBD_DEVICE_REQUEST, 0,
                               query.SerializeToString())
        if not sent:
            return None, 'Hudiy is disconnected'

        return response_queue.get(timeout=timeout), None
    except Empty:
        return None, 'Timeout'
    finally:
        pending_requests.pop(req_id, None)


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/status', methods=['GET'])
def status():
    return jsonify({'connected': obd_connected})


@app.route('/dtcs', methods=['GET'])
def get_dtcs():
    global protocol_ready
    commands = ['03'] if (obd_connected and protocol_ready) else ['0100', '03']
    response, error = query_obd(commands)
    if error:
        return jsonify({
            'connected': obd_connected,
            'error': error,
            'dtcs': []
        }), 503

    if not response['result']:
        protocol_ready = False
        return jsonify({
            'connected': obd_connected,
            'error': 'OBD query failed',
            'dtcs': []
        }), 502

    if len(commands) == 2 and response['data'] and response['data'][0]:
        protocol_ready = True

    raw = response['data'][-1] if response['data'] else ''
    codes = parse_dtc_response(raw, '43')
    items = [describe_dtc(code, dtc_db) for code in codes]
    return jsonify({'connected': True, 'dtcs': items})


@app.route('/clear', methods=['POST'])
def clear_dtcs():
    response, error = query_obd(['04'])
    if error:
        return jsonify({'ok': False, 'error': error}), 503

    return jsonify({'ok': bool(response['result'])})


@app.route('/close', methods=['POST'])
def close_app():
    msg = hudiy_api.DispatchAction()
    msg.action = 'go_home'
    with obd_lock:
        ok = client.send(hudiy_api.MESSAGE_DISPATCH_ACTION, 0,
                         msg.SerializeToString())
    return jsonify({'ok': bool(ok)})


class EventHandler(ClientEventHandler):

    def on_hello_response(self, client, message):
        subs = hudiy_api.SetStatusSubscriptions()
        subs.subscriptions.append(
            hudiy_api.SetStatusSubscriptions.Subscription.OBD)
        client.send(hudiy_api.MESSAGE_SET_STATUS_SUBSCRIPTIONS, 0,
                    subs.SerializeToString())

    def on_query_obd_device_response(self, client, message):
        queue = pending_requests.get(message.request_code)
        if queue:
            queue.put({'result': message.result, 'data': list(message.data)})

    def on_obd_connection_status(self, client, message):
        global obd_connected, protocol_ready
        obd_connected = (message.state == hudiy_api.ObdConnectionStatus.
                         OBD_CONNECTION_STATE_CONNECTED)
        if not obd_connected:
            protocol_ready = False


def run_api():
    app.run(host='0.0.0.0', port=44413, debug=False, use_reloader=False)


def main():
    threading.Thread(target=run_api, daemon=True).start()
    client.set_event_handler(EventHandler())
    client.connect('127.0.0.1', 44405)


if __name__ == '__main__':
    main()
