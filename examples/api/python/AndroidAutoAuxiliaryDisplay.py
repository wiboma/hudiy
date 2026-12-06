#
#  Copyright (C) Hudiy Project - All Rights Reserved
#

import threading
import common.Api_pb2 as hudiy_api
from common.Client import Client, ClientEventHandler


class EventHandler(ClientEventHandler):

    def __init__(self):
        self._visible = True
        self._timer = None

    def on_hello_response(self, client, message):
        print(
            "received hello response, result: {}, app version: {}.{}, api version: {}.{}"
            .format(message.result, message.app_version.major,
                    message.app_version.minor, message.api_version.major,
                    message.api_version.minor))

        self.set_position(client, 200, 100)
        self.toggle_visibility(client)

    def set_position(self, client, x, y):
        print(
            "set android auto auxiliary display position, x: {}, y: {}".format(
                x, y))

        set_position = hudiy_api.SetAndroidAutoAuxiliaryDisplayPosition()
        set_position.x = x
        set_position.y = y
        client.send(
            hudiy_api.MESSAGE_SET_ANDROID_AUTO_AUXILIARY_DISPLAY_POSITION, 0,
            set_position.SerializeToString())

    def toggle_visibility(self, client):
        self._visible = not self._visible
        print("set android auto auxiliary display visibility: {}".format(
            self._visible))

        set_visibility = hudiy_api.SetAndroidAutoAuxiliaryDisplayVisibility()
        set_visibility.visible = self._visible
        client.send(
            hudiy_api.MESSAGE_SET_ANDROID_AUTO_AUXILIARY_DISPLAY_VISIBILITY, 0,
            set_visibility.SerializeToString())

        self._timer = threading.Timer(10, self.toggle_visibility, [client])
        self._timer.start()

    def on_disconnected(self, client):
        if self._timer is not None:
            self._timer.cancel()
            self._timer = None


def main():
    client = Client("android auto auxiliary display example")
    event_handler = EventHandler()
    client.set_event_handler(event_handler)
    client.connect('127.0.0.1', 44405)


if __name__ == "__main__":
    main()
