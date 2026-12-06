#
#  Copyright (C) Hudiy Project - All Rights Reserved
#

import threading
import common.Api_pb2 as hudiy_api
from common.Client import Client, ClientEventHandler


class EventHandler(ClientEventHandler):

    def __init__(self):
        self._reverse_camera_visible = False
        self._timer = None

    def on_hello_response(self, client, message):
        print(
            "received hello response, result: {}, app version: {}.{}, api version: {}.{}"
            .format(message.result, message.app_version.major,
                    message.app_version.minor, message.api_version.major,
                    message.api_version.minor))

        self.toggle_reverse_camera_status(client)

    def toggle_reverse_camera_status(self, client):
        self._reverse_camera_visible = not self._reverse_camera_visible

        set_reverse_camera_status = hudiy_api.SetReverseCameraStatus()
        set_reverse_camera_status.visible = self._reverse_camera_visible
        client.send(hudiy_api.MESSAGE_SET_REVERSE_CAMERA_STATUS, 0,
                    set_reverse_camera_status.SerializeToString())

        self._timer = threading.Timer(15, self.toggle_reverse_camera_status,
                                      [client])
        self._timer.start()

    def on_disconnected(self, client):
        if self._timer is not None:
            self._timer.cancel()
            self._timer = None


def main():
    client = Client("reverse camera status example")
    event_handler = EventHandler()
    client.set_event_handler(event_handler)
    client.connect('127.0.0.1', 44405)


if __name__ == "__main__":
    main()
