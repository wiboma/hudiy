#
#  Copyright (C) Hudiy Project - All Rights Reserved
#

import threading
import common.Api_pb2 as hudiy_api
from common.Client import Client, ClientEventHandler


class EventHandler(ClientEventHandler):

    def __init__(self):
        self._id = None
        self._transient = False
        self._timer = None

    def on_hello_response(self, client, message):
        print(
            "received hello response, result: {}, app version: {}.{}, api version: {}.{}"
            .format(message.result, message.app_version.major,
                    message.app_version.minor, message.api_version.major,
                    message.api_version.minor))

        register_audio_focus_receiver_request = hudiy_api.RegisterAudioFocusReceiverRequest(
        )
        register_audio_focus_receiver_request.name = "audio focus example"
        register_audio_focus_receiver_request.duck_priority = -1
        register_audio_focus_receiver_request.category = hudiy_api.RegisterAudioFocusReceiverRequest.AUDIO_STREAM_CATEGORY_COMMUNICATION
        client.send(hudiy_api.MESSAGE_REGISTER_AUDIO_FOCUS_RECEIVER_REQUEST, 0,
                    register_audio_focus_receiver_request.SerializeToString())

    def on_register_audio_focus_receiver_response(self, client, message):
        print("register audio focus receiver response, result: {}, id: {}".
              format(message.result, message.id))
        self._id = message.id
        self.toggle_transient(client)

    def on_audio_focus_change_response(self, client, message):
        print("audio focus change response, result: {}, id: {}".format(
            message.result, message.id))

    def toggle_transient(self, client):
        self._transient = not self._transient

        audio_focus_change_request = hudiy_api.AudioFocusChangeRequest()
        audio_focus_change_request.id = self._id

        if self._transient:
            audio_focus_change_request.type = hudiy_api.AudioFocusChangeRequest.AUDIO_FOCUS_TYPE_TRANSIENT
        else:
            audio_focus_change_request.type = hudiy_api.AudioFocusChangeRequest.AUDIO_FOCUS_TYPE_RELEASE

        client.send(hudiy_api.MESSAGE_AUDIO_FOCUS_CHANGE_REQUEST, 0,
                    audio_focus_change_request.SerializeToString())

        self._timer = threading.Timer(5, self.toggle_transient, [client])
        self._timer.start()

    def on_disconnected(self, client):
        if self._timer is not None:
            self._timer.cancel()
            self._timer = None

        if self._id is not None:
            unregister_audio_focus_receiver = hudiy_api.UnregisterAudioFocusReceiver(
            )
            unregister_audio_focus_receiver.id = self._id
            client.send(hudiy_api.MESSAGE_UNREGISTER_AUDIO_FOCUS_RECEIVER, 0,
                        unregister_audio_focus_receiver.SerializeToString())
            self._id = None


def main():
    client = Client("audio focus transient")
    event_handler = EventHandler()
    client.set_event_handler(event_handler)
    client.connect('127.0.0.1', 44405)


if __name__ == "__main__":
    main()
