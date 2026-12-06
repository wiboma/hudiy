#
#  Copyright (C) Hudiy Project - All Rights Reserved
#

import common.Api_pb2 as hudiy_api
from common.Client import Client, ClientEventHandler


class EventHandler(ClientEventHandler):

    def __init__(self):
        self._projection_active = None
        self._current_menu_action = None
        self._visible = None

    def on_hello_response(self, client, message):
        print(
            "received hello response, result: {}, app version: {}.{}, api version: {}.{}"
            .format(message.result, message.app_version.major,
                    message.app_version.minor, message.api_version.major,
                    message.api_version.minor))

        set_status_subscriptions = hudiy_api.SetStatusSubscriptions()
        set_status_subscriptions.subscriptions.append(
            hudiy_api.SetStatusSubscriptions.Subscription.PROJECTION)
        set_status_subscriptions.subscriptions.append(
            hudiy_api.SetStatusSubscriptions.Subscription.CURRENT_MENU_ACTION)
        client.send(hudiy_api.MESSAGE_SET_STATUS_SUBSCRIPTIONS, 0,
                    set_status_subscriptions.SerializeToString())

    def on_projection_status(self, client, message):
        print(
            "projection status, active: {}, connected: {}, auxiliary_active: {}"
            .format(message.active, message.connected,
                    message.auxiliary_active))
        self._projection_active = message.active
        self._update_visibility(client)

    def on_current_menu_action(self, client, message):
        print("current menu action: {}".format(message.action_name))
        self._current_menu_action = message.action_name
        self._update_visibility(client)

    def on_disconnected(self, client):
        self._projection_active = None
        self._current_menu_action = None
        self._visible = None

    def _update_visibility(self, client):
        if (self._projection_active is None
                or self._current_menu_action is None):
            return

        visible = (not self._projection_active) and (self._current_menu_action
                                                     == "hudiy_dashboard")

        if visible != self._visible:
            self._visible = visible
            print("set android auto auxiliary display visibility: {}".format(
                visible))

            set_visibility = hudiy_api.SetAndroidAutoAuxiliaryDisplayVisibility(
            )
            set_visibility.visible = visible
            client.send(
                hudiy_api.
                MESSAGE_SET_ANDROID_AUTO_AUXILIARY_DISPLAY_VISIBILITY, 0,
                set_visibility.SerializeToString())


def main():
    client = Client("android auto auxiliary widget example")
    event_handler = EventHandler()
    client.set_event_handler(event_handler)
    client.connect('127.0.0.1', 44405)


if __name__ == "__main__":
    main()
