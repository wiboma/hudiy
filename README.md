# Description

## Table of Contents

- [Introduction](#introduction)
  - [Features](#features)
  - [Customizations](#customizations)
- [Supported platforms](#supported-platforms)
- [Requirements](#requirements)
- [Configuration](#configuration)
- [Interface](#interface)
- [Theming](#theming)
  - [Icons](#icons)
  - [Colors](#colors)
  - [Calibration](#calibration)
- [Actions](#actions)
  - [Defining an action](#defining-an-action)
  - [List of predefined actions](#list-of-predefined-actions)
  - [Backgrounds](#backgrounds)
- [API](#api)
  - [Frame format](#frame-format)
  - [Features](#features-1)
- [Menu](#menu)
  - [Configuration](#applications-menu-configuration)
- [Shortcuts](#shortcuts)
  - [Configuration](#shortcuts-configuration)
- [Web view](#web-view)
  - [Input events](#input-events)
    - [Input focus](#input-focus)
  - [`hudiy` Object](#hudiy-object)
  - [`hudiy.colorScheme` Object](#hudiycolorscheme-object)
  - [Available color definitions](#available-color-definitions)
- [Applications](#applications)
  - [Configuration](#applications-configuration)
- [Dashboards](#dashboards)
  - [Widgets](#widgets)
  - [Configuration](#dashboards-configuration)
- [Overlays](#overlays)
  - [Configuration](#overlays-configuration)
    - [Built-in overlays configuration](#built-in-overlays-configuration)
    - [Positioning configuration](#positioning-configuration)
- [Bluetooth](#bluetooth)
  - [Phone notifications](#phone-notifications)
  - [Time synchronization](#time-synchronization)
- [Audio](#audio)
  - [Audio focus](#audio-focus)
  - [Equalizer](#equalizer)
  - [Players](#players)
    - [Audio files](#audio-files)
    - [FM Radio](#fm-radio)
    - [DAB Radio](#dab-radio)
    - [AUX](#aux)
    - [A2DP (Bluetooth)](#a2dp-bluetooth)
    - [CarPlay](#carplay)
    - [Android Auto](#android-auto)
    - [Web](#web)
    - [Audio CD](#audio-cd)
- [Android Auto projection](#android-auto-projection)
  - [Multi-touch](#android-auto-multi-touch)
  - [Cluster projection](#android-auto-cluster-projection)
- [CarPlay projection](#carplay-projection)
  - [Multi-touch](#carplay-multi-touch)
  - [Cluster projection](#carplay-cluster-projection)
- [Reverse camera](#reverse-camera)
- [Updating](#updating)
- [Multiple screens](#multiple-screens)
- [Companion app](#companion-app)
  - [Permissions](#permissions)
- [Splash](#splash)
- [Web Viewer](#web-viewer)
  - [Window](#window)
  - [Frameless window](#frameless-window)
  - [Offscreen](#offscreen)
    - [Message format](#message-format)
    - [Messages](#messages)
  - [Command-Line arguments](#command-line-arguments)
- [OBD-II](#obd-ii)

## Introduction

To get Hudiy, visit our website at [hudiy.eu](https://hudiy.eu)

Hudiy is advanced software designed to help you build and expand your own custom infotainment system. It runs on **Raspberry Pi**, **Radxa**, **Orange Pi** and **x86_64** hardware. Thanks to the extensive Linux ecosystem, you can choose hardware such as audio devices, screens, or controllers that perfectly match your needs.

<table style="width:100%">
  <tr>
    <td><img src="images/photo1.jpg" width="100%" /></td>
    <td><img src="images/photo2.jpg" width="100%" /></td>
    <td><img src="images/photo3.jpg" width="100%" /></td>
    <td><img src="images/photo4.jpg" width="100%" /></td>
    <td><img src="images/photo5.jpg" width="100%" /></td>
    <td><img src="images/photo6.jpg" width="100%" /></td>
    <td><img src="images/photo7.jpg" width="100%" /></td>
  </tr>
  <tr>
  <td><img src="images/photo8.jpg" width="100%" /></td>
    <td><img src="examples/external_display/images/demo1.jpg" width="100%" /></td>
    <td><img src="examples/external_display/images/demo2.jpg" width="100%" /></td>
    <td><img src="examples/external_display/images/demo3.jpg" width="100%" /></td>
    <td><img src="examples/external_display/images/demo4.jpg" width="100%" /></td>
    <td><img src="examples/external_display/images/demo5.jpg" width="100%" /></td>
    <td><img src="examples/external_display/images/demo6.jpg" width="100%" /></td>
  </tr>
</table>

### Features

- Multiplatform
  - Raspberry Pi Zero 2, 3A+, 3B, 3B+, 4B, 5 and appropriate compute module variants
  - x86_64
  - Radxa
  - Orange Pi
  - Latest Raspberry Pi OS Trixie or Debian Trixie
- Android Auto wired and wireless
- CarPlay wired and wireless via Carlinkit CPC200-CCPA or CPC200-Autokit dongles
- Bluetooth
  - Hands-free calling
  - Phonebook and call history
  - A2DP music
  - Phone notifications
  - Time synchronization
- Audio
  - Equalizer
  - Bass and treble boost
  - Stereo, 2.1, 4.0 and 4.1 speaker setup with balance, fader and subwoofer controls
- Multimedia
  - Audio file player
  - FM Radio with RDS via RTL-SDR
  - DAB Radio via RTL-SDR
  - AUX
  - CarPlay
  - Android Auto
  - Bluetooth music
  - Audio CD
- Vehicle Data
  - Navigation maneuvers
  - Media metadata
  - OBD-II via ELM327
- Rendering HTML/JavaScript to external displays
- Touchscreen and button control support
- Reverse camera
- Multi-screen
- Flexible and scalable UI
- Material 3 Design with Dark/Light modes and custom color palettes
- Hardware acceleration (VPU, GPU)
- Built-in updater
- API

### Customizations

Hudiy supports extensive customization including:

- Customizing the appearance of the UI
- Customizing the splash screen
- Creating your own menus
- Adding shortcuts to frequently used functions
- Creating custom applications written in HTML/JavaScript that can be fully integrated with Hudiy
- Creating custom dashboards and integrating your own widgets written in HTML/JavaScript
- Creating custom overlays written in HTML/JavaScript
- Exposing the `hudiy` JavaScript object to user-created HTML/JavaScript elements to enable even deeper integration with the application
- Providing an API for external systems to retrieve data, perform actions, and integrate with application features

You can create custom elements using HTML/JavaScript with any content (e.g. with a custom backend that reads CAN bus or raw sensor data) and display them as overlays, widgets or applications.

## Supported platforms

Currently, Hudiy supports the **x86_64** platform and selected **Raspberry Pi**, **Radxa**, and **Orange Pi** models. For each of these platforms, we have prepared detailed descriptions in dedicated documents:

- [x86_64](x86_64.md)
- [Raspberry Pi](raspberry_pi.md)
- [Radxa](radxa.md)
- [Orange Pi](orange_pi.md)

## Requirements

Detailed requirements are provided in the document dedicated to a specific platform:

- [x86_64](x86_64.md)
- [Raspberry Pi](raspberry_pi.md)
- [Radxa](radxa.md)
- [Orange Pi](orange_pi.md)

## Configuration

The Hudiy configuration documentation is divided into several sections.

The main configuration documentation is located in the [Main Configuration](main_configuration.md) document.

The configuration for applications menu, applications, shortcuts, dashboards and overlays can be found in separate chapters of this document:

- [Applications menu configuration](#applications-menu-configuration)
- [Applications configuration](#applications-configuration)
- [Shortcuts configuration](#shortcuts-configuration)
- [Dashboards configuration](#dashboards-configuration)
- [Overlays configuration](#overlays-configuration)

Configuration files can be reloaded at runtime using the corresponding [actions](#actions).

## Interface

The interface automatically scales to screen resolution and supports widescreen, standard, and multi-screen configurations.

The application window can operate in fullscreen mode or be configured with a specific size. Elements such as Android Auto projection, CarPlay projection, the reverse camera view, and overlays can each be assigned custom width, height, and x/y coordinates to allow precise positioning on the screen.

The interface can be controlled using both touch and key events. Navigating via keys is mapped to the following events:

- Scroll left
- Scroll right
- Move focus left
- Move focus right
- Move focus up
- Move focus down
- Go back
- Trigger

Supported Key Bindings:

- Right `right arrow`
- Up `up arrow`
- Down `down arrow`
- Left `left arrow`
- Back `escape`
- Scroll left `1`
- Scroll right `2`
- Trigger `enter`
- Home `h`
- Toggle input focus (between projection, native UI and overlays) `t`
- Voice assistant (for projections) `m`
- End voice call `o`
- Answer voice call `p`
- Phone menu `g`
- Go to media player `j`
- Navigation menu `f`
- Play `x`
- Pause `c`
- Previous media `v`
- Next media `n`
- Toggle play/pause `b`

<br>

![Main screen](images/screenshot64.png)

![Main screen](images/screenshot68.png)

![Main screen](images/screenshot70.png)

![Main screen](images/screenshot69.png)

![Main screen](images/screenshot71.png)

![Main screen](images/screenshot1.png)

![Main screen](images/screenshot48.png)

![Main screen](images/screenshot35.png)

![Main screen](images/screenshot10.png)

![Main screen](images/screenshot37.png)

![Main screen](images/screenshot38.png)

![Main screen](images/screenshot39.png)

![Main screen](images/screenshot40.png)

![Main screen](images/screenshot41.png)

![Main screen](images/screenshot42.png)

![Main screen](images/screenshot43.png)

![Main screen](images/screenshot44.png)

![Main screen](images/screenshot45.png)

![Main screen](images/screenshot46.png)

![Main screen](images/screenshot14.png)

![Main screen](images/screenshot11.png)

![Main screen](images/screenshot23.png)

![Main screen](images/screenshot73.png)

## Theming

Hudiy follows the guidelines of Material 3 Design.

### Icons

All icons used in Hudiy are defined in fonts to ensure perfect scalability across various resolutions.  
You can provide your own font with icons and use it in configured shortcuts or menus.

See [Main Configuration – Appearance](main_configuration.md#appearance) for details on configuring custom fonts.

### Colors

Material 3 Design defines two themes: dark and light.

For both dark and light themes, you can define a source color and set the contrast level.

![Main screen](images/screenshot2.png)
<br><br>
![Main screen](images/screenshot3.png)
<br><br>
![Main screen](images/screenshot4.png)
<br><br>
![Main screen](images/screenshot5.png)

See the [Material Theme Builder](https://material-foundation.github.io/material-theme-builder/) for a live preview of colors based on the selected source color.

Individual colors can be overridden in the [Main Configuration – Theme](main_configuration.md#theme).

### Calibration

Hudiy provides global color calibration (RGB, gamma, contrast, saturation) for all rendering surfaces to improve display color accuracy. 

![Main screen](images/screenshot59.png)
![Main screen](images/screenshot60.png)

## Actions

**Actions** are the primary trigger mechanism in Hudiy. Actions serve as triggers for:

- displaying menus  
- displaying dashboards  
- launching applications  
- controlling volume  
- controlling audio playback  
- controlling voice calls  
- controlling the reverse camera  
- controlling Android Auto and CarPlay projections

Actions can be triggered through buttons, widgets, overlays, or API.

### Defining an action

Each dashboard or application you define must also provide the name of an action that will trigger it. In this context, an action can be considered an identifier.

Another way to define an action is through the API. You can register an action via the API and configure, for example, a shortcut to trigger it. When triggered, Hudiy dispatches the action and notifies the client that registered it.

The name of an action must be unique. If you declare more than one action with the same name, the behavior is undefined.

### List of predefined actions

Hudiy includes the following predefined actions:

- **applications_menu**:  
  Display the main menu

- **settings_menu**:  
  Display the settings menu

- **autobox_settings**:  
  Display the Autobox settings menu

- **theme_settings**:  
  Display the theme settings menu

- **android_auto_settings**:  
  Display the Android Auto settings menu

- **backup_cam_settings**:  
  Display the reverse camera settings menu

- **appearance_settings**:  
  Display the appearance settings menu

- **application_settings**:  
  Display the application settings menu

- **sound_settings**:  
  Display the sound settings menu

- **equalizer_settings**:  
  Display the equalizer menu

- **notification_settings**:  
  Display the notification settings menu

- **overlay_settings**:  
  Display the overlay settings menu

- **output_volume_up**:  
  Increase output volume by the configured step

- **output_volume_down**:  
  Decrease output volume by the configured step

- **toggle_output_muted**:  
  Mute or unmute output audio

- **input_volume_up**:  
  Increase input volume by the configured step

- **input_volume_down**:  
  Decrease input volume by the configured step

- **toggle_input_muted**:  
  Mute or unmute input audio

- **equalizer_preset_settings**:  
  Display the equalizer presets menu

- **background_applications**:  
  Display a menu with a list of applications running in the background

- **storage_music_player**:  
  Display the storage music player menu

- **storage_music_browser**:  
  Display the storage music browser menu

- **storage_music_playlist**:  
  Display the storage music playlist menu

- **now_playing_next_track**:  
  Switch to the next track in the current player

- **now_playing_previous_track**:  
  Switch to the previous track in the current player

- **now_playing_toggle_play**:  
  Toggle play/pause in the current player

- **now_playing_pause**:  
  Pause playback in the current player

- **now_playing_play**:  
  Start playback in the current player

- **now_playing_go_to_player**:  
  Display the current player menu

- **fm_radio_player**:  
  Display the FM radio player menu

- **fm_radio_presets**:  
  Display the FM radio presets menu

- **dab_radio_player**:  
  Display the DAB radio player menu

- **dab_radio_stations**:  
  Display the radio stations (services) of current ensemble

- **dab_radio_ensembles**:  
  Display the ensembles (multiplexes)

- **dab_radio_presets**:  
  Display the DAB radio presets menu

- **cd_audio_player**:  
  Display the CD Audio player menu

- **cd_audio_playlist**:  
  Display the CD Audio playlist menu

- **a2dp_music_player**:  
  Display the A2DP (Bluetooth) music player menu

- **aux_player**:  
  Display the AUX music player menu

- **status_icon_details**:  
  Display a menu with descriptions of status icons visible on the bottom bar

- **contacts**:  
  Display the contacts menu

- **favorite_contacts**:  
  Display the favorite contacts menu

- **calls_history**:  
  Display the call history menu

- **dialpad**:  
  Display the dialpad menu

- **active_call**:  
  Display the active call menu

- **autobox_player**:  
  Display the Autobox player menu

- **resume_autobox_projection**:  
  Resume projection from the Autobox (CarPlay) device

- **suspend_autobox_projection**:  
  Suspend projection from the Autobox (CarPlay) device

- **resume_autobox_cluster_projection**:  
  Resume cluster projection from the Autobox (CarPlay) device

- **suspend_autobox_cluster_projection**:  
  Suspend cluster projection from the Autobox (CarPlay) device

- **about_autobox_device**:  
  Display a menu with details about the Autobox device

- **connect_autobox_wifi**:  
  Request a wireless connection to the phone from the Autobox device

- **resume_android_auto_projection**:  
  Resume Android Auto projection

- **suspend_android_auto_projection**:  
  Suspend Android Auto projection

- **resume_android_auto_cluster_projection**:  
  Resume Android Auto cluster projection

- **suspend_android_auto_cluster_projection**:  
  Suspend Android Auto cluster projection

- **resume_android_auto_auxiliary_projection**:  
  Resume Android Auto auxiliary projection

- **suspend_android_auto_auxiliary_projection**:  
  Suspend Android Auto auxiliary projection

- **android_auto_player**:  
  Display the Android Auto player menu

- **connect_android_auto_usb**:  
  Initiate a USB connection to Android Auto

- **connect_android_auto_wifi**:  
  Initiate a wireless connection to Android Auto

- **quit_android_auto**:  
  Request to quit the Android Auto projection

- **answer_call**:  
  Answer an incoming voice call

- **end_call**:  
  End the current voice call

- **remove_paired_devices**:  
  Display the menu to remove Bluetooth paired devices

- **pairing_menu**:  
  Display the Bluetooth pairing menu

- **phone_notifications**:  
  Display the list of phone notifications

- **show_reverse_camera**:  
  Display the reverse camera feed

- **hide_reverse_camera**:  
  Hide the reverse camera feed

- **quit_hudiy**:  
  Quits Hudiy application

- **go_back**:  
  Triggers back action on native UI

- **go_home**:  
  Triggers home action (default dashboard or action configured in Application.defaultAction)

- **go_back_on_web_view_application**:  
  Triggers a browser-like back navigation on the currently visible web application

- **go_forward_on_web_view_application**:  
  Triggers a browser-like forward navigation on the currently visible web application

- **reload_dashboards**:  
  Reloads `dashboards.json`

- **reload_overlays**:  
  Reloads `overlays.json`

- **reload_applications**:  
  Reloads `applications.json` and `applications_menu.json`

- **reload_shortcuts**:  
  Reloads `shortcuts.json`

- **reload_keyboard**:  
  Reloads `keyboard.json`

- **reload_main_configuration**:  
  Reloads runtime-adjustable settings from `main_configuration.json`

### Backgrounds

Hudiy allows you to define a custom image file as the background for each menu in both dark and light themes.  
Menus are identified by their corresponding actions.

See [Main Configuration – Theme](main_configuration.md#theme) for instructions on configuring custom backgrounds for menus.

## API

Hudiy exposes an API for external systems to retrieve data, perform actions, and integrate with application features.

There are two endpoints exposed by Hudiy:

- WebSocket
- TCP

Both endpoints use [Protocol Buffers](https://protobuf.dev/) for communication protocol definition. Protobuf messages are packed into frames with the following structure:

### Frame format

|               | Field 1                                  | Field 2                                  | Field 3                                  | Field 4                      |
|---------------|------------------------------------------|------------------------------------------|------------------------------------------|------------------------------|
|**Description**| Size of the Protocol Buffers byte stream | Message ID                               | Reserved                                 | Protocol Buffers byte stream |
|**Size**       | 32-bit unsigned integer (little endian)  | 32-bit unsigned integer (little endian)  | 32-bit unsigned integer (little endian)  | `n` bytes                      |

### Features

For more details about the features and protocol, please check the [Api](api/Api.proto) definition.

Configuration options for the Api are described in [Main Configuration - Api](main_configuration.md#api) documentation.

## Menu

The applications menu serves as the primary interface for launching actions. The applications menu has a default structure that can be fully customized.

All items in the applications menu can be organized into categories, though this is not mandatory.

Each menu item has a configurable label, icon, category, and associated action.

![Main screen](images/screenshot6.png)
<br><br>
![Main screen](images/screenshot7.png)
<br><br>
![Main screen](images/screenshot8.png)
<br><br>

### Applications Menu configuration

The configuration of the applications menu is stored in $HOME/.hudiy/share/config/applications_menu.json. It can be reloaded at runtime using the `reload_applications` action.

It contains two arrays: `categories` and `items`.

The `categories` array stores objects with the following structure:

- `isDefault`  
Boolean value that determines whether the category is the default one. If no default category is defined, the application assumes the first one is the default. The default category will be automatically selected when the menu is opened.

- `iconFontFamily`  
Font family used for the category icon.

- `iconName`  
Identifier of the icon within the font.

- `label`  
Label of the category, visible in the menu.

The `items` array stores objects with the following structure:

- `categories`  
*Array that stores the labels of the categories the item is assigned to. An item can be assigned to multiple categories or to none of them.*

- `iconFontFamily`  
Font family used for the item icon.

- `iconName`  
Identifier of the icon within the font.

- `label`  
Label of the item, visible in the menu.

- `action`  
Action that will be triggered when the item is pressed.

## Shortcuts

Shortcuts for frequently used actions can be placed on the bottom bar.

Each shortcut has a configurable icon and an associated action.

The available space on the bottom bar can be used for shortcuts, but it is limited by the status icon container.

![Main screen](images/screenshot9.png)
<br>

### Shortcuts configuration

The configuration of the shortcuts is stored in $HOME/.hudiy/share/config/shortcuts.json. It can be reloaded at runtime using the `reload_shortcuts` action.

It contains `shortcuts` array with objects of following structure:

- `iconFontFamily`  
Font family used for the item icon.

- `iconName`  
Identifier of the icon within the font.

- `action`  
Action that will be triggered when the shortcut is pressed.

## Web view

All custom applications, widgets, and overlays written in HTML/JavaScript are displayed in the Hudiy interface using an embedded web view based on the Chromium engine.

The web view can display local HTML files or load web pages from a provided URL.

All web views can communicate with Hudiy via its API. Hudiy also exposes a special `hudiy` object with a set of callbacks and properties that can be used to match the current UI theme or handle input events.

Additionally, Hudiy integrates with the [Media Session API](https://developer.mozilla.org/en-US/docs/Web/API/MediaSession) to control audio focus and playback, and to obtain media metadata.

![YouTube Music](images/screenshot12.png)
<br><br>
![Main screen](images/screenshot75.png)
<br><br>
![Main screen](images/screenshot13.png)

All browsing data like cache and storage are located in $HOME/.hudiy/cache/web and $HOME/.hudiy/storage/web directories.

*Note: DRM (Digital Rights Management) support plugins are not included with Hudiy, are untested, and must be manually installed by the user.*

### Input events

Web view elements can be controlled using both touch and key events. Handling key events is optional in web views, but to ensure the best consistency with the native UI, it is recommended to implement it.

Touch events are handled directly by the Chromium engine, whereas UI-relevant key events (e.g., directional keys, selection keys) are delivered to the web view via a set of dedicated callbacks provided by the application.

Users can switch between touch and key input at any time. Both the switch event and the current input method are exposed via callbacks and properties in the `hudiy` object.

Possible input events:

- Scroll left
- Scroll right
- Move focus left (reserved only for applications)
- Move focus right (reserved only for applications)
- Move focus up (reserved only for applications)
- Move focus down (reserved only for applications)
- Go back (reserved only for applications)

#### Input focus

UI elements are divided into input scopes. Examples of input scopes include the bottom bar, dashboards, or menus (like main menu, settings, music players, etc). Each input scope contains controls that the user can highlight and press to trigger an action. Switching between input scopes effectively changes the input focus. Only one input scope can have active focus at a time. Highlighting should be handled internally by the web view.

From **Hudiy's** perspective, each web view (overlay, widget, or application) is treated as a separate input scope.

The input focus remains on the current input scope even after switching to touch input, but no interface control callbacks will be triggered until the user switches back to key input. Switching back to key input is indicated by another invocation of the `hudiy.onActivatedChanged` callback and the value of the `hudiy.activated` property.

### `hudiy` Object

#### `hudiy.onColorSchemeChanged`

**Type:** `function`  
**Description:**  
*Callback invoked when the color scheme (e.g., dark/light mode or source color) changes.*

**Parameters:**  
*None*

**Return value:**  
*None*

#### `hudiy.onInputFocusChanged`

**Type:** `function`  
**Description:**  
*Callback invoked when state of the input focus for web view changed. Current state is stored in `hudiy.inputFocus` property.*

**Parameters:**  
*None*

**Return value:**  
*None*

#### `hudiy.onActivatedChanged`

**Type:** `function`  
**Description:**  
*Callback invoked when the user changes the control method to either touch or key input. Current state is stored in `hudiy.activated` property.*

**Parameters:**  
*None*

**Return value:**  
*None*

#### `hudiy.onMoveToNextControl`

**Type:** `function`  
**Description:**  
*Callback invoked when user wants to highlight next control.*

**Parameters:**  
*None*

**Return value:**  
*Boolean. `true` when next control was highlighted, `false` otherwise.*

#### `hudiy.onMoveToPreviousControl`

**Type:** `function`  
**Description:**  
*Callback invoked when user wants to highlight previous control.*

**Return value:**  
*Boolean. `true` when previous control was highlighted, `false` otherwise.*

**Parameters:**  
*None*

#### `hudiy.onTriggered`

**Type:** `function`  
**Description:**  
*Callback invoked when the user attempts to press the currently highlighted control. Highlighting should be handled internally by the web view.*

**Parameters:**  
*None*

**Return value:**  
*None*

#### `hudiy.onAttached`

**Type:** `function`  
**Description:**  
*Callback invoked when the web view has finished loading and the Hudiy application has been attached to it.*

**Parameters:**  
*None*

**Return value:**  
*None*

#### `hudiy.onGoLeft`

**Type:** `function`  
**Description:**  
*Callback invoked when the user attempts to navigate left within the web view. Available only for custom applications.*

**Parameters:**  
*None*

**Return value:**  
*None*

#### `hudiy.onGoRight`

**Type:** `function`  
**Description:**  
*Callback invoked when the user attempts to navigate right within the web view. Available only for custom applications.*

**Parameters:**  
*None*

**Return value:**  
*None*

#### `hudiy.onGoUp`

**Type:** `function`  
**Description:**  
*Callback invoked when the user attempts to navigate up within the web view. Available only for custom applications.*

**Parameters:**  
*None*

**Return value:**  
*Boolean. `true` when the application utilized the event, `false` when the application didn’t utilize the event (then focus can move to the native UI, e.g., an active notification).*

#### `hudiy.onGoDown`

**Type:** `function`  
**Description:**  
*Callback invoked when the user attempts to navigate down within the web view. Available only for custom applications.*

**Parameters:**  
*None*

**Return value:**  
*Boolean. `true` when the application utilized the event, `false` when the application didn’t utilize the event (then focus moves to the bottom bar if it is visible).*

#### `hudiy.onGoBack`

**Type:** `function`  
**Description:**  
*Callback invoked when the user attempts to navigate back within the web view. Available only for custom applications.*

**Parameters:**  
*None*

**Return value:**  
*Boolean. `true` when the application utilized the event (e.g., it navigated back internally), `false` when the application didn’t utilize the event (then Back in the native UI will be triggered).*

#### `hudiy.inputFocus`

**Type:** `boolean`  
**Description:**  
*Indicates the current state of input focus. `true` means the web view has focus; `false` means it does not.*

#### `hudiy.activated`

**Type:** `boolean`  
**Description:**  
*Indicates whether key input is currently being used. `true` means the user is controlling the interface via key input; `false` means it has switched to touch input.*

### `hudiy.colorScheme` Object

#### `hudiy.colorScheme.darkThemeEnabled`

**Type:** `boolean`  
**Description:**  
*Indicates whether the dark theme is enabled. `true` means the dark theme is currently in use; `false` means the light theme is active.*

#### `hudiy.colorScheme.lightContrastLevel`

**Type:** `number`  
**Description:**  
*Indicates the color contrast level for the light theme, in the range [-1.0, 1.0].*

#### `hudiy.colorScheme.darkContrastLevel`

**Type:** `number`  
**Description:**  
*Indicates the color contrast level for the dark theme, in the range [-1.0, 1.0].*

### Available color definitions

Each property stores a color value in hexadecimal format.

- `hudiy.colorScheme.primaryPaletteKeyColor`

- `hudiy.colorScheme.secondaryPaletteKeyColor`

- `hudiy.colorScheme.tertiaryPaletteKeyColor`

- `hudiy.colorScheme.neutralPaletteKeyColor`

- `hudiy.colorScheme.neutralVariantPaletteKeyColor`

- `hudiy.colorScheme.background`

- `hudiy.colorScheme.onBackground`

- `hudiy.colorScheme.surface`

- `hudiy.colorScheme.surfaceDim`

- `hudiy.colorScheme.surfaceBright`

- `hudiy.colorScheme.surfaceContainerLowest`

- `hudiy.colorScheme.surfaceContainerLow`

- `hudiy.colorScheme.surfaceContainer`

- `hudiy.colorScheme.surfaceContainerHigh`

- `hudiy.colorScheme.surfaceContainerHighest`

- `hudiy.colorScheme.onSurface`

- `hudiy.colorScheme.surfaceVariant`

- `hudiy.colorScheme.onSurfaceVariant`

- `hudiy.colorScheme.inverseSurface`

- `hudiy.colorScheme.inverseOnSurface`

- `hudiy.colorScheme.outline`

- `hudiy.colorScheme.outlineVariant`

- `hudiy.colorScheme.shadow`

- `hudiy.colorScheme.scrim`

- `hudiy.colorScheme.surfaceTint`

- `hudiy.colorScheme.primary`

- `hudiy.colorScheme.onPrimary`

- `hudiy.colorScheme.primaryContainer`

- `hudiy.colorScheme.onPrimaryContainer`

- `hudiy.colorScheme.inversePrimary`

- `hudiy.colorScheme.secondary`

- `hudiy.colorScheme.onSecondary`

- `hudiy.colorScheme.secondaryContainer`

- `hudiy.colorScheme.onSecondaryContainer`

- `hudiy.colorScheme.tertiary`

- `hudiy.colorScheme.onTertiary`

- `hudiy.colorScheme.tertiaryContainer`

- `hudiy.colorScheme.onTertiaryContainer`

- `hudiy.colorScheme.error`

- `hudiy.colorScheme.onError`

- `hudiy.colorScheme.errorContainer`

- `hudiy.colorScheme.onErrorContainer`

- `hudiy.colorScheme.primaryFixed`

- `hudiy.colorScheme.primaryFixedDim`

- `hudiy.colorScheme.onPrimaryFixed`

- `hudiy.colorScheme.onPrimaryFixedVariant`

- `hudiy.colorScheme.secondaryFixed`

- `hudiy.colorScheme.secondaryFixedDim`

- `hudiy.colorScheme.onSecondaryFixed`

- `hudiy.colorScheme.onSecondaryFixedVariant`

- `hudiy.colorScheme.tertiaryFixed`

- `hudiy.colorScheme.tertiaryFixedDim`

- `hudiy.colorScheme.onTertiaryFixed`

- `hudiy.colorScheme.onTertiaryFixedVariant`

## Applications

Functionalities of the Hudiy can be extended by custom applications. You can create your own applications in HTML/JavaScript and integrate them with Hudiy using [Web view](#web-view).

Custom applications can be used, for example:

- to control various functions of your vehicle, such as climate control or comfort module
- to present data gathered from the OBD-II interface via the [Api](#api)
- to display data from any other vehicle-specific interface
- to build an advanced camera system

... and much more.

*Note: The integration of any vehicle-specific features is the responsibility of the user.*

You can also load a link to any web page, such as YouTube Music, and use it as a player for your favorite music.

![Maps](images/screenshot15.png)
<br><br>
![YouTube](images/screenshot16.png)

### Applications configuration

The configuration of the applications is stored in $HOME/.hudiy/share/config/applications.json. It can be reloaded at runtime using the `reload_applications` action.

It contains `applications` array with objects of following structure:

- `action`  
Action that identifies the application and allows it to be displayed, e.g., from the menu, a shortcut, or via the API.

- `url`  
URL to either a local HTML file (`file://`) or a web URL (`http://` or `https://`) that will be loaded.

- `allowBackground`  
Boolean value. A value of `true` means that the loaded HTML content and the corresponding Chromium session are preserved until the application is closed via the background applications menu. A value of `false` means that the loaded HTML content and the Chromium session will be destroyed when the application goes off-screen.

  *Note: HTML content can use a significant amount of RAM. Consider preserving it in the background only if truly needed.*

- `controlAudioFocus`  
Boolean value. A value of `true` indicates that the HTML content loaded in the web view can play audio and requires control over audio focus. A value of `false` means that audio will never be played from the loaded HTML content.

- `audioStreamCategory`  
Type of audio played from the loaded HTML content. The audio type determines how audio focus will be controlled. The category can be one of the following:
  - `"NONE"`
  - `"ENTERTAINMENT"`
  - `"COMMUNICATION"`
  - `"NOTIFICATION"`

- `zoomFactor`  
Zoom factor for the web view. Accepted values are within the range from 0.25 to 5.0. The default factor is 1.0 (no zoom). This can be useful to enlarge interface elements on the displayed page.

- `fullscreen`  
Boolean value. A value of `true` displays the application in fullscreen mode (across the entire area available for the native UI). A value of `false` displays the application in the native UI area above the bottom bar.

- `enableVirtualKeyboard`  
Boolean value. A value of `true` allows the virtual keyboard to appear when a text input field is focused in the web application. A value of `false` disables the virtual keyboard for this application.

## Dashboards

Dashboards are customizable screens for arranging and displaying widgets. Each dashboard can present different types of information or controls, such as real-time data, system status, media playback, or sensor readings. Multiple dashboards can be created, modified, and switched between for different use cases.

Hudiy includes predefined widgets, but users can also create their own using HTML/JavaScript, and add them to the dashboard as web views.

Every dashboard must have a unique action name across the entire application that serves as its identifier, allowing it to be displayed—for example, from the applications menu or via shortcuts.

Dashboard count is unlimited.

### Widgets

Widgets are part of the dashboard. Hudiy includes predefined widgets such as:

- Phone status
- Now playing media
- Navigation
- Date and time

Widgets can also load a local HTML file or a web URL in a web view.

Widgets visible on the dashboard have two width options (narrow and wide) and three height options (small, medium, and large). Each widget can therefore have one of the following sizes:

- small narrow

![small narrow](images/small_narrow1.png)

![small narrow](images/small_narrow2.png)

![small narrow](images/small_narrow3.png)

- medium narrow

![medium narrow](images/medium_narrow1.png)

![medium narrow](images/medium_narrow2.png)

![medium narrow](images/medium_narrow3.png)

- large narrow

![large narrow](images/large_narrow1.png)

- small wide

![small wide](images/small_wide1.png)

- medium wide

![medium wide](images/medium_wide1.png)

- large wide

![large wide](images/large_wide1.png)

### Dashboards configuration

The configuration of the dashboards is stored in $HOME/.hudiy/share/config/dashboards.json. It can be reloaded at runtime using the `reload_dashboards` action.

It contains `dashboards` array with objects of following structure:

- `isDefault`  
Boolean value that determines whether the dashboard is the default one. If no default dashboard is defined, the application assumes the first one is the default. The default dashboard will be used as the main screen.

- `iconFontFamily`  
Font family used for the item icon.

- `iconName`  
Identifier of the icon within the font.

- `action`  
Action that identifies the dashboard and allows it to be displayed, e.g., from the menu, a shortcut, or via the API.

- `widgets`  
Array of objects that define the widgets displayed on the dashboard. The widgets are arranged from top to bottom starting from top-left corner. Objects in the array have the following structure:

  - `type`  
  Type of the widget. It can be one of the following:
    - `"PLACEHOLDER"` - An empty space that can be useful for custom arrangement of widgets. It cannot receive input focus.
    - `"WEB"` - Web view that loads the given URL and can receive input focus.
    - `"WEB_STATIC"` - Web view that loads the given URL and can't receive input focus.
    - `"DATE_TIME"` - Built-in widget that displays the date and time. Supported sizes: `SMALL_NARROW`.
    - `"NOW_PLAYING"` - Built-in widget that displays the metadata of the currently playing media. Supported sizes: `MEDIUM_NARROW`, `LARGE_NARROW`, `SMALL_WIDE`, `MEDIUM_WIDE`, `LARGE_WIDE`.
    - `"PHONE"` - Built-in widget that displays the name of the connected phone and provides quick access to the dial pad, contact list, and call history. Supported sizes: `SMALL_NARROW`, `SMALL_WIDE`.
    - `"NAVIGATION"` - Built-in widget that displays details of the current navigation maneuver from Android Auto or Autobox. Supported sizes: all.
    - `"ANALOG_CLOCK"` - Built-in widget that displays analog clock. Supported sizes: `SMALL_NARROW`, `MEDIUM_NARROW`, `LARGE_NARROW`, `MEDIUM_WIDE`, `LARGE_WIDE`.

  - `size`  
  One of the following widget's size:
    - `"SMALL_NARROW"`
    - `"MEDIUM_NARROW"`
    - `"LARGE_NARROW"`
    - `"SMALL_WIDE"`
    - `"MEDIUM_WIDE"`
    - `"LARGE_WIDE"`

  - `url`  
  URL to load for `WEB` or `WEB_STATIC` widgets. It can be either a local HTML file (`file://`) or a web URL (`http://` or `https://`).

  - `controlAudioFocus`  
  Boolean value. Applicable to `WEB` and `WEB_STATIC` widgets. A value of `true` indicates that the HTML content loaded in the web view can play audio and requires control over audio focus. A value of `false` means that audio will never be played from the loaded HTML content.

  - `audioStreamCategory`  
  Applicable to `WEB` and `WEB_STATIC` widgets. Type of audio played from the loaded HTML content. The audio type determines how audio focus will be controlled. The category can be one of the following:
    - `"NONE"`
    - `"ENTERTAINMENT"`
    - `"COMMUNICATION"`
    - `"NOTIFICATION"`

## Overlays

Overlays are interface elements that appear on top of all other content. They can, for example, provide data display and quick-access controls.

Custom overlays can be created in HTML/JavaScript and displayed in web views.

Each overlay can have a custom width, height, and screen position (x, y). It can be repositioned using drag-and-drop gestures, the Left, Right, Up, and Down key strokes. To prevent interference with HTML content, drag-and-drop for custom overlays is activated after a long press.

The overlay size (width, height) and position (x, y) can be set by providing an absolute value in pixels or a relative value.

For relative sizing and positioning, you can use the following string values:

- `vw` (Viewport Width): This represents a percentage of the Hudiy window's total width. `1vw` is equal to 1% of the Hudiy window's width. For example, `"50vw"` means the element will take up exactly half of the Hudiy window's width.

  - Example: `"23vw"`

- `vh` (Viewport Height): This represents a percentage of the Hudiy window's total height. `1vh` is equal to 1% of the Hudiy window's height. For example, `"100vh"` means the element will take up the full height of the Hudiy window.

  - Example: `"32vh"`

For absolute positioning, you can use:

- `pixels (px)`:  
This represents an exact, fixed size or position within the Hudiy window. You can provide a plain numeric value or include the `"px"` unit. For example, `100` or `"100px"`.

Hudiy includes two built-in overlays: volume controls and navigation.

Overlays can be also used to create split-screen layouts, where, for example, the native UI is shown on one side (e.g., the left) and the overlay is shown on the other side (e.g., the right), displaying additional information or controls.

Overlays have four visibility modes:

- NONE  
*The overlay is hidden.*

- PROJECTION_ONLY  
*The overlay is displayed only when a projection (Android Auto or CarPlay) is active.*

- NATIVE_UI_ONLY  
*The overlay is displayed only on the native UI.*

- ALWAYS  
*The overlay is displayed on both the native UI and projection.*

Toggling input focus between overlays, projection, and native UI is triggered by the `t` key or the `KEY_TYPE_TOGGLE_INPUT_FOCUS` key event from the API.

![Main screen](images/screenshot14.png)
<br><br>
![Main screen](images/screenshot17.png)
<br><br>
![Main screen](images/screenshot18.png)
<br><br>
![Main screen](images/screenshot25.png)
<br><br>
![Main screen](images/screenshot32.png)

### Overlays Configuration

The configuration of the overlays is stored in $HOME/.hudiy/share/config/overlays.json. It can be reloaded at runtime using the `reload_overlays` action.

It contains `overlays` array with objects of following structure:

- `identifier`  
Identifier of the overlay. Each overlay must have a unique identifier. It is used to control the visibility.

- `width`  
Width of the overlay. Values can be either absolute (e. g. `100` or `"100px"`) or relative (e. g. `"20vw"` or `"20vh"`).

- `height`  
Height of the overlay. Values can be either absolute (e. g. `100` or `"100px"`) or relative (e. g. `"20vw"` or `"20vh"`).

- `x`  
X position of the overlay within the application window. Values can be either absolute (e. g. `100` or `"100px"`) or relative (e. g. `"20vw"` or `"20vh"`). Position of the overlay can also be changed using drag-and-drop gestures or the Left, Right, Up, and Down keystrokes.

- `y`  
Y position of the overlay within the application window. Values can be either absolute (e. g. `100` or `"100px"`) or relative (e. g. `"20vw"` or `"20vh"`). Position of the overlay can also be changed using drag-and-drop gestures or the Left, Right, Up, and Down keystrokes.

- `visibility`  
One of the following visibilities:
  - `"NONE"`
  - `"ALWAYS"`
  - `"NATIVE_UI_ONLY"`
  - `"PROJECTION_ONLY"`

- `url`  
URL to either a local HTML file (`file://`) or a web URL (`http://` or `https://`) that will be loaded.

- `controlAudioFocus`  
Boolean value. A value of `true` indicates that the HTML content loaded in the web view can play audio and requires control over audio focus. A value of `false` means that audio will never be played from the loaded HTML content.

- `audioStreamCategory`  
Type of audio played from the loaded HTML content. The audio type determines how audio focus will be controlled. The category can be one of the following:
  - `"NONE"`
  - `"ENTERTAINMENT"`
  - `"COMMUNICATION"`
  - `"NOTIFICATION"`

- `visibleOnActions`  
Array of actions on which the overlay will be displayed, based on its visibility settings. You can configure an overlay to appear, for example, only on the storage music player or on a specific dashboard. If left empty, the overlay will be displayed on all screens according to its visibility configuration.

- `staticPosition`  
Boolean value. A value of `true` disables Drag & Drop and keystrokes (Left, Right, Up, Down) for positioning the overlay on the screen. A value of `false` enables them.

- `enableVirtualKeyboard`  
Boolean value. A value of `true` allows the virtual keyboard to appear on the overlay when a text input field is focused. Requires `staticPosition` to be set to `true`.

#### Built-in overlays configuration

- `navigationOverlayPosition`  
Object with `x` and `y` coordinates of the navigation overlay position.

- `volumeOverlayPosition`  
Object with `x` and `y` coordinates of the volume overlay position.

- `navigationOverlayVisibility`  
Navigation overlay visibility.

- `navigationOverlayOpacity`  
Navigation overlay opacity [%].

- `volumeOverlayVisibility`  
Volume overlay visibility.

#### Positioning configuration

- `xStep`  
The value added to or subtracted from the X-coordinate when moving the overlay via keystrokes.

- `yStep`  
The value added to or subtracted from the Y-coordinate when moving the overlay via keystrokes.

## Bluetooth

Hudiy supports Bluetooth with A2DP and AVRCP for media playback and HFP for hands-free calling. The application can also access contacts and call history on a connected phone.

Bluetooth audio, including A2DP for high-quality media playback and HFP for hands-free communication, is managed by PipeWire. PipeWire handles audio routing, synchronization, and system audio integration.

You can pair and unpair Bluetooth devices directly in Hudiy. It is recommended to disable other Bluetooth agents to avoid potential conflicts.

### Phone notifications

Hudiy supports receiving phone app notifications and displaying them on the interface.

iPhone notifications are handled via the Notification Service, which requires Bluetooth Low Energy support. The vast majority of modern Bluetooth chips support the Low Energy standard by default. **To use Notification Service on an iPhone, Bluetooth pairing with Hudiy should be initiated from the phone side. Permission to access notifications is also required.**

Android notifications are handled via the [companion app](#companion-app).

![Main screen](images/screenshot30.png)

![Main screen](images/screenshot31.png)

![Main screen](images/screenshot57.png)

![Main screen](images/screenshot58.png)

### Time synchronization

Hudiy supports time synchronization via Bluetooth if the hardware is not equipped with a Real-Time Clock (RTC).

Time synchronization with iPhone is handled via the Time Service, which requires Bluetooth Low Energy support. The vast majority of modern Bluetooth chips support the Low Energy standard by default. **To use Time Service on an iPhone, Bluetooth pairing with Hudiy should be initiated from the phone side**

Time synchronization with Android is handled via the [companion app](#companion-app).

Time synchronization with an iPhone can be enabled in [Main Configuration – Bluetooth](main_configuration.md#bluetooth).

## Audio

Hudiy exposes configuration options for two types of sinks: the volume sink and the playback sink. Separate sinks can be configured for audio playback and volume control.

This separation allows greater flexibility — for example, users can route audio through a virtual sink provided by a PipeWire plugin (such as the equalizer or other audio effects), while controlling volume on a different sink directly associated with a physical audio device.

The initial audio setup is configured in `$HOME/.hudiy/share/hudiy_startup.sh`. You can modify it to route audio to/from the desired hardware (audio inputs and outputs) and load/unload audio modules as needed. By default, WirePlumber automatically selects input and output audio devices.

Based on the PipeWire configuration, Hudiy can detect the following speaker setups:

- Stereo  
*FRONT_LEFT, FRONT_RIGHT*

- 2.1  
*FRONT_LEFT, FRONT_RIGHT, SUBWOOFER*

- 4.0  
*FRONT_LEFT, FRONT_RIGHT, REAR_LEFT, REAR_RIGHT*

- 4.1  
*FRONT_LEFT, FRONT_RIGHT, REAR_LEFT, REAR_RIGHT, SUBWOOFER*

Depending on the detected setup, it is possible to control balance, fade, and subwoofer balance in the audio settings.

![Main screen](images/screenshot27.png)

For more details about audio configuration see [Main Configuration](main_configuration.md)

### Audio focus

Hudiy implements an audio focus mechanism to consistently manage all playing audio streams (Storage Music, Web, Android Auto, Autobox, FM Radio, voice calls, navigation, etc.). When you play music from one source (e.g., Storage Music Player) and then start playback from another source (e.g., Android Auto), Hudiy automatically pauses the previous source and grants audio focus to the new one.

Another feature of Audio Focus is the automatic ducking (lowering) and restoring of the audio stream volume when, for example, navigation prompts or notification sounds are played.

Hudiy also handles audio focus for voice calls and voice assistants. If a voice call starts or a voice assistant is activated during audio playback, Hudiy automatically pauses the music and resumes it after the voice session ends.

Using the API, you can integrate your applications with the audio focus mechanism in Hudiy. For HTML/JavaScript, audio focus is automatically integrated via the Media Session API.

The audio focus mechanism distinguishes 3 basic audio stream categories:

- `ENTERTAINMENT` - for streams like music players (indefinite)
- `COMMUNICATION` - for streams like voice calls/voice assistants (transient)
- `NOTIFICATION` - for streams like navigation/notifications (ducking)

### Equalizer

The equalizer is implemented as a PipeWire plugin.

The equalizer features 15 adjustable frequency bands, allowing precise control over the audio spectrum. Each band's gain can be individually configured to shape the overall sound. This allows for custom tuning or the use of predefined equalizer presets.

Equalizer presets are defined in the configuration file. Unlimited equalizer presets can be defined.

Additionally, the equalizer features Bass and Treble boost controls using adjustable low-shelf and high-shelf filters, enabling fine-tuning of both the target frequency [Hz] and the gain [dB]. These controls can be used to recreate the Loudness effect.

![Main screen](images/screenshot20.png)
<br><br>
![Main screen](images/screenshot21.png)
<br><br>
![Main screen](images/screenshot51.png)
<br><br>
![Main screen](images/screenshot52.png)

### Players

Hudiy supports playback from multiple audio sources, including:

- Audio files
- FM Radio
- DAB Radio
- AUX
- A2DP (Bluetooth)
- CarPlay
- Android Auto
- Web
- Audio CD

For each audio source, Hudiy attempts to retrieve metadata such as artist, album, title, duration and cover art. The metadata of the currently playing track is also transmitted via the API, allowing for integration with external components.

If cover art is not available from the source metadata, Hudiy can request it from a client connected via the API, using the artist, album, and title as search parameters.

### Audio files

Hudiy supports many popular audio formats such as MP3, FLAC, WAV, AAC, OGG, M4A and WMA, as well as M3U and PLS playlist formats. The player features a built-in file browser, allowing you to select files and folders for playback.

![Main screen](images/screenshot53.png)

### FM Radio

FM radio reception is handled by an RTL-SDR dongle. Hudiy can also decode RDS data, including Programme Service and Radio Text.

See [Main Configuration – FM Radio](main_configuration.md#fmradio) for configuration details.

![Main screen](images/screenshot22.png)

### DAB Radio

DAB radio reception is handled by an RTL-SDR dongle. Hudiy performs full ensemble (multiplex) discovery and exposes a list of available stations (services) in the selected ensemble. It also decodes station logos and other metadata.

See [Main Configuration – DAB Radio](main_configuration.md#dabradio) for configuration details.

![Main screen](images/screenshot61.png)

### AUX

Hudiy supports playback from the sound card's line-in/AUX port if available. Playback is integrated with the audio focus mechanism. Additionally, metadata can be transmitted via the API to be displayed on the AUX player. Hudiy also emits events such as play, pause, next and previous through the API, which can be integrated with the audio source device.

Some sound cards feature separate microphone and line-in inputs, but expose only one source. In this case, switching between line-in and the microphone is handled via ports. The list of available ports for a given source can be viewed using the `pactl list sources` command. Hudiy will automatically switch to the specified port depending on the playback status.

See [Main Configuration – AUX](main_configuration.md#aux) for configuration details.

![Main screen](images/screenshot54.png)

### A2DP (Bluetooth)

A2DP audio for high-quality media playback is managed by PipeWire, which handles audio routing, synchronization, and system audio integration.

Playback control (play, pause, next, previous) is handled via the AVRCP protocol.

Starting from **Raspberry Pi OS/Debian Trixie**, the Bluetooth stack includes experimental support for fetching track cover art.
To enable this functionality, experimental features must be activated in the BlueZ system configuration.

The Bluetooth configuration is stored in the **/etc/bluetooth/main.conf** file. Enabling experimental Bluetooth stack features is done by setting the **Experimental = true** parameter in the **[General]** section of this file. It might be necessary to redo the pairing after enabling experimental features in BlueZ to make the cover art work.

Additionally, Android phones must have the AVRCP protocol version set to 1.6. The AVRCP version can be selected in the Developer settings (a reconnect may be required after change).

*Note: Not all media players support sending cover art or proper metadata at all.*

![Main screen](images/screenshot55.png)

### CarPlay

Metadata of the currently playing track in CarPlay is also displayed on the Hudiy interface and playback can be controlled directly from the Hudiy UI.

![Main screen](images/screenshot56.png)

### Android Auto

Metadata of the currently playing track in Android Auto is also displayed on the Hudiy interface and playback can be controlled directly from the Hudiy UI.

![Main screen](images/screenshot19.png)

### Web

Web playback is handled via a [Web View](#web-view). This allows you to display players such as YouTube or YouTube Music and Hudiy will automatically integrate with them. Integration is handled via the [Media Session API](https://developer.mozilla.org/en-US/docs/Web/API/MediaSession) to control audio focus and playback, and to obtain media metadata.

![YouTube Music](images/screenshot12.png)

### Audio CD

Hudiy supports Audio CD playback and CD-Text. Optical drives (such as USB optical drives) are detected automatically.

![Main screen](images/screenshot62.png)

## Android Auto projection

Hudiy supports emulation of an Android Auto-capable head unit. Android Auto can be connected via both USB and Wi-Fi.

For wireless connections, Hudiy can create a Wi-Fi hotspot that the phone connects to in order to stream projection data.

Alternatively, it is also possible to use an existing external Wi-Fi network instead of the built-in hotspot. See [Main Configuration - Hotspot](main_configuration.md#hotspot) for more details.

The width, height, and position (x, y) of the render surface can be configured in the [Main Configuration - Android Auto](main_configuration.md#androidauto).

Hudiy can retrieve media metadata and navigation information from Android Auto, and exposes this data through the API.

![Main screen](images/screenshot11.png)

### Android Auto multi-touch

To use multi-touch in Android Auto on Raspberry Pi OS Desktop, mouse emulation in labwc must be disabled. This can be done in the Raspberry Pi OS Control Centre (Screen section) or directly in the `$HOME/.config/labwc/rc.xml` file.

### Android Auto cluster projection

Hudiy supports cluster and auxiliary display projection. Cluster and auxiliary projections are separate render surfaces (independent from the main projection surface) with their own positioning (width, height, x, y) and video parameters (resolution, margins, fps and DPI). They can be used e.g. to build a custom instrument cluster view, a passenger map display, or a navigation widget for the dashboard.

See [Main Configuration - Android Auto](main_configuration.md#androidauto), [Cluster example](examples/cluster/README.md) and [Map widget example](examples/map_widget/README.md) for more details.

![Main screen](images/screenshot63.png)

![Main screen](images/screenshot64.png)

![Main screen](images/screenshot65.png)

![Main screen](images/screenshot70.png)

![Main screen](images/screenshot72.png)

![Main screen](images/screenshot76.png)

## CarPlay projection

CarPlay projection is served via a CarlinKit CPC200-CCPA or CPC200-Autokit dongle. Both models support USB and Wi-Fi connections.

The width, height, and position (x, y) of the render surface can be configured in the [Main Configuration - Autobox](main_configuration.md#autobox).

Hudiy can retrieve media metadata and navigation information from CarlinKit CPC200-CCPA/CPC200-Autokit and exposes this data through the API.

![Main screen](images/screenshot23.png)

![Main screen](images/screenshot24.png)

### CarPlay multi-touch

To use multi-touch in CarPlay on Raspberry Pi OS Desktop, mouse emulation in labwc must be disabled. This can be done in the Raspberry Pi OS Control Centre (Screen section) or directly in the `$HOME/.config/labwc/rc.xml` file.

### CarPlay cluster projection

Hudiy supports CarPlay cluster display projection. Cluster projection is a separate render surface (independent from the main projection surface) with its own positioning (width, height, x, y) and video parameters (physical screen size, video resolution, and fps). It can be used e.g. to build a custom instrument cluster view or a navigation widget for the dashboard.

*Note: Tested on dongle firmware version 2025.10.15.1127.*

See [Main Configuration - Autobox](main_configuration.md#autobox), [Cluster example](examples/cluster/README.md) and [Map widget example](examples/map_widget/README.md) for more details.

![Main screen](images/screenshot66.png)

![Main screen](images/screenshot67.png)

![Main screen](images/screenshot68.png)

![Main screen](images/screenshot69.png)

![Main screen](images/screenshot71.png)

## Reverse camera

Hudiy displays the camera feed on the screen using GStreamer. The camera feed takes precedence and, when active, is shown above all other visible elements.

The width, height, and position (x, y) of the render surface can be configured in the [Main Configuration - Reverse Camera](main_configuration.md#reversecamera), along with the GStreamer pipeline used to retrieve the stream from the camera.

The visibility of the camera feed surface can be controlled through corresponding actions or the API.

Camera feeds can alternatively be displayed using web views and the [MediaDevices](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices) API.

## Updating

Hudiy includes an embedded updater accessible via the command line.
The updater application is located at `$HOME/.hudiy/share/updater`

The updater performs an incremental update (version by version).

The current version can be found in Settings (Menu -> Hudiy -> Settings -> About).

To distinguish between Hudiy versions for different Raspberry Pi OS/Debian releases, we introduced the following versioning scheme:  

- 1.x - Hudiy for Bookworm
- 2.x - Hudiy for Trixie
- 3.x - Hudiy for the next Raspberry Pi OS/Debian release in the future

## Multiple screens

Hudiy provides advanced multi-display support.

It allows independent configuration of position and size for the UI, Android Auto / CarPlay projections, and all overlays — offering complete control over screen layout.

For more information on setting the size and position of these components, see [Main configuration](main_configuration.md) and [Cluster example](examples/cluster/README.md).

## Companion app

Hudiy comes with a companion app available for Android devices that connects to the system via Bluetooth.

It allows you to display notifications from selected apps directly on the Hudiy screen.
It also provides time synchronization, which is especially useful on systems without a real-time clock (RTC).

The companion app does not collect, store, or transmit any personal data.

You can install the companion app from the [Google Play Store](https://play.google.com/store/apps/details?id=eu.hudiy.companion).

### Permissions

- **QUERY_ALL_PACKAGES**  
Permission is required to retrieve the list of installed applications in order to allow the user to select which ones can display notifications on the Hudiy screen.

- **BLUETOOTH**  
Permission is required to manage the list of paired devices that can connect with the companion app and to establish a Bluetooth connection with the device itself.

- **FOREGROUND_SERVICE**  
Permission is required to monitor Bluetooth device connections and automatically connect to approved devices.
<br><br>

![Companion app](images/companion_app.png)

## Splash

After the system loads, the splash application is responsible for starting Hudiy. By default, the splash application displays the "Hudiy" text during loading. Using splash application arguments, you can provide a path to an image (e.g., JPG/PNG/GIF) that will be displayed instead of the “Hudiy” text. The image will be shown in the center of the splash window while preserving its original dimensions (width and height).

List of available arguments:  

- `--delay`  
  Sets the time in milliseconds for which the splash application will remain active after Hudiy starts.

- `--logo`  
  Absolute path to an image file that will be displayed instead of the “Hudiy” text.

The Hudiy launch script is located at `$HOME/.hudiy/share/hudiy_run.sh`. Depending on the window compositor, the script is triggered from `$HOME/.config/labwc/autostart` or `$HOME/.config/autostart/hudiy.desktop`.

During the startup of the Operating System, the splash screen is handled by [Plymouth](https://www.freedesktop.org/wiki/Software/Plymouth/).

## Web Viewer

Web Viewer is a standalone application that displays the provided URL using the Chromium engine. It is located at `$HOME/.hudiy/share/web_viewer`.

The provided URL can be displayed in the following three modes:

### Window

In this mode, a standard window with the specified dimensions is created. The entire window area is used to display the provided URL.

### Frameless window

In this mode, a frameless window with the specified dimensions is created. The entire window area is used to display the provided URL.

### Offscreen

A special mode used to stream the display of the provided URL. The image is streamed to a device (e.g., Raspberry Pi Pico 2) via USB CDC in a compressed JPEG format. To save bandwidth and improve the smoothness of the stream, Web Viewer calculates a bounding box within which the image has changed.

If a communication error occurs (e.g., cable disconnection or device reset), Web Viewer terminates with an error. This can be used for an automatic restart (e.g., in a systemd **user** service).

A usage example in the form of a simple Driver Information System (DIS) can be found in the [External Display](examples/external_display/README.md) directory.

The communication protocol for offscreen mode is described below:

#### Message format

|               | Field 1                                  | Field 2                                  | Field 3                                  |
|---------------|------------------------------------------|------------------------------------------|------------------------------------------|
|**Description**| Size of the message payload              | Message ID                               | Payload data                             |
|**Size**       | 32-bit unsigned integer (little endian)  | 8-bit unsigned integer                   | `n` bytes                                |

#### Messages

- `FRAME_TILE` - This message transmits incremental screen updates from the Web Viewer to the target device.

| ID: 1 | Field 1 | Field 2 | Field 3 |
| :--- | :--- | :--- | :--- |
| **Name** | X Offset | Y Offset | JPEG data |
| **Description** | Horizontal coordinate (X) of the bounding box's top-left corner. | Vertical coordinate (Y) of the bounding box's top-left corner. | Compressed JPEG image data of the updated screen region. |
| **Size** | 16-bit unsigned integer (little endian) | 16-bit unsigned integer (little endian) | `n` bytes (total payload size - 4 bytes) |

### Command-Line arguments

- `--url`  
  The URL to load. Supports `http://`, `https://` or `file://` protocols.

- `--width`  
  Width of the rendering surface (in pixels).

- `--height`  
  Height of the rendering surface (in pixels).

- `--orientation`  
  Rendering surface orientation. Supported values: `0`, `90`, `180`, `270` degrees.

- `--web_data_path`  
  Absolute path used for storing Chromium engine cache and local storage data.

- `--rendering_mode`  
  Display mode:
  - `0` - Window
  - `1` - Frameless window
  - `2` - Offscreen

- `--device_descriptor`  
  Descriptor of the serial port (required for offscreen rendering mode), e.g., `/dev/ttyACM0`.

- `--baudrate`  
  Serial port communication speed. Not applicable for USB CDC.

- `--refresh_rate`  
  Screen refresh rate (FPS). Applicable only for offscreen mode.

- `--quality`  
  Image (JPEG) compression quality for offscreen mode (`1`-`100`%).

- `--frame_queue_size`  
  Maximum size of the buffer queue for rendered frames (a smaller queue size results in lower latency but may affect smoothness).

- `--threads`  
  Number of threads allocated for bounding box calculations.

## OBD-II

OBD-II is supported via an ELM327 device. Both Bluetooth and USB ELM327 devices are supported.

Hudiy handles the connection to the device and its initialization. You can communicate directly with the ELM327 through Hudiy via the API. This allows you to create your own widgets, overlays and applications to display OBD-II data in any desired way.

Examples of displaying OBD-II data can be found in the examples directory:

- [OBD-II Charts](examples/obd_charts/README.md)
- [DTC](examples/dtc/README.md)
- [OBD-II Query](examples/api/python/ObdQuery.py)

See [Main Configuration – OBD](main_configuration.md#obd) for configuration details.
