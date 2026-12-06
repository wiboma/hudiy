# Hudiy Configuration

## Table of Contents

- [Introduction](#introduction)
- [application](#application)
- [appearance](#appearance)
- [theme](#theme)
- [sound](#sound)
- [androidAuto](#androidauto)
- [hotspot](#hotspot)
- [equalizer](#equalizer)
- [notifications](#notifications)
- [fmRadio](#fmradio)
- [autobox](#autobox)
- [obd](#obd)
- [api](#api)
- [reverseCamera](#reversecamera)
- [bluetooth](#bluetooth)
- [aux](#aux)
- [dabRadio](#dabradio)

## Introduction

This document describes the configuration of the Hudiy application.

The main configuration file is stored at `$HOME/.hudiy/share/config/main_configuration.json`.

The configuration is stored in JSON format.

The configuration can be reloaded at runtime using the `reload_main_configuration` action. Some parameters require restarting Hudiy to take effect.

## application

- `handednessOfTraffic`:  
    The side of the road on which the vehicle drives. This setting determines the default layout of the native UI, Android Auto, and CarPlay.

    Possible values:
    - "LEFT"
    - "RIGHT"

- `defaultAction`:  
    The default action for the initial screen dispatched when dashboards icon on bottom bar or home `h` key was pressed. If empty, the action of the default dashboard will be used.

- `showDashboardsIcon`:  
    Show/hide dashboards icon on bottom bar.

    Possible values:
    - true – the icon is visible
    - false – the icon is invisible

- `showMenuIcon`:  
    Show/hide main menu icon on bottom bar.

    Possible values:
    - true – the icon is visible
    - false – the icon is invisible

- `touchscreen`:  
    Indicates whether the system is equipped with a touchscreen.

    Possible values:
    - true – the system is equipped with a touchscreen  
    - false – the system is not equipped with a touchscreen

- `showCursor`:  
    Enables or disables rendering of the mouse cursor in the Hudiy application.

    Possible values:
    - true – enables cursor rendering  
    - false – disables cursor rendering

- `width`:  
    The width of the surface inside the application window that will be used to render the native UI.  
    This parameter is useful for split-screen configurations.

- `height`:  
    The height of the surface inside the application window that will be used to render the native UI.  
    This parameter is useful for split-screen configurations.

- `x`:  
    The x-coordinate (top-left corner, in pixels) of the UI inside the application window.

- `y`:  
    The y-coordinate (top-left corner, in pixels) of the UI inside the application window.

- `splitWithProjections`:  
    Determines the behavior of `KEY_TYPE_TOGGLE_INPUT_FOCUS`.

    Possible values:
    - true – Android Auto/CarPlay projection is configured to display next to the native UI  
    - false – Android Auto/CarPlay projection is configured to display on top of the native UI

- `windowWidth`:  
    The width of the application window. If set to 0, the maximum screen width will be used.

- `windowHeight`:  
    The height of the application window. If set to 0, the maximum screen height will be used.

- `handleKeyboardEvents`:  
    Enable or disable keyboard event handling. Key events injected via the API are not affected by this setting.

    Possible values:
    - true – Listen to keyboard events
    - false – Do not listen to keyboard events (it is still possible to inject key events via the API)

- `translationFile`:  
    Absolute path to the *.qm translation file generated from hudiy.ts.

- `framelessWindow`:  
    Requests the compositor to draw the window frame when explicit window dimensions are set (i.e., when Hudiy is not in fullscreen mode).

    *Note: The compositor may ignore this request; the frame may be always drawn or never drawn, depending on the compositor (e.g., in labwc).*

    Possible values:
    - true – request a frameless window
    - false – request to draw a frame

- `activeBoundaries`:  
    Enable or disable active boundaries of input scopes (scrolling on the outermost controls jumps to the next/previous input scope).

    *Enabling this option reduces the need to use the D-pad for controlling Hudiy UI (left, right, up, down).*

    Possible values:
    - true – active boundaries are enabled
    - false – active boundaries are disabled

- `rotation`:  
    Specifies the rotation of the application window.

   Possible values:
   - "NORMAL" - 0 degrees (no rotation)
   - "RIGHT" - 90 degrees
   - "INVERTED" - 180 degrees
   - "LEFT" - 270 degrees

- `useWebCache`:  
    Enables or disables caching HTML/JS content loaded by the WebView (widgets, overlays, applications). It can be useful to disable the cache during development of an extension.

    Possible values:
    - true – web cache is enabled
    - false – web cache is disabled

- `webUserAgent`:  
    Custom User-Agent string used by the WebView (widgets, overlays, applications). When empty, the default User-Agent is used. This can be useful when websites accept only specific User-Agent values.

    Example:
    - `"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"`

## appearance

- `timeFormat`:  
    The format of the time displayed on the native UI.

    Possible values:
    - "12h"
    - "24h"

- `showClock`:  
    Shows or hides the clock on the bottom bar.

    Possible values:
    - true – show the clock on the bottom bar  
    - false – hide the clock on the bottom bar

- `fonts`:  
    A list of absolute paths to font files that will be loaded by the Hudiy application.  
    The loaded fonts can later be used for rendering custom icons defined for menus, shortcuts, and other elements.

- `bottomBarHeight`:  
    Height of the bottom bar [%].

- `r`:  
    Red color channel multiplier [%]. A value of 100 applies no change.

- `g`:  
    Green color channel multiplier [%]. A value of 100 applies no change.

- `b`:  
    Blue color channel multiplier [%]. A value of 100 applies no change.

- `gamma`:  
    Gamma correction level [%]. A value of 100 applies no change.

- `contrast`:  
    Contrast level [%]. A value of 100 applies no change.

- `saturation`:  
    Color saturation level [%]. A value of 100 applies no change, 0 is grayscale.

- `sharpness`:  
    Image sharpening strength [%]. A value of 0 disables sharpening.

- `sharpnessRadius`:  
    Sampling radius (in pixels) used by the sharpening filter when `sharpness` is non-zero.

- `textRenderingType`:  
    Text rendering method used for the native UI.

    Possible values:
    - "NATIVE" - uses distance-field text rendering  
    - "FREE_TYPE" - uses FreeType glyph rendering

## theme

- `darkThemeEnabled`:  
    Enables or disables the dark theme.

    Possible values:
    - true – the dark theme is enabled  
    - false – the dark theme is disabled and the light theme is used

- `availableColors`:  
    A list of predefined source colors that can later be selected in the settings.

    Possible values:
    - Array of hex color codes (RGB)

### dark/light

- `contrastLevel`:  
    Color contrast level for the theme.

    Possible values:
    - A range between -1.0 and 1.0

- `sourceColor`:  
    The source color for the theme.

    Possible values:
    - Hex color code (RGB)

- `backgroundsMap`:  
    An object (key-value pairs) that defines background images for each menu action in the theme.

    Example values:
    ```json
    {
        "storage_music_player": "/home/hudiy/Pictures/backgrounds/light/background_for_storage_music_player.jpg",
        "fm_radio_player": "/home/hudiy/Pictures/backgrounds/light/fm_radio_player_background.jpg"
    }
    ```

- `defaultBackground`:  
    The absolute path to the default background image file for the theme.  
    Backgrounds defined in `backgroundsMap` take precedence.

- `backgroundOpacity`:  
    The opacity level of background images in the theme.

- `opacity`:  
    Opacity for widgets background and bottom bar in the theme.

    *Note: Applies only to built-in widgets. HTML/JavaScript widgets handle background in their code.*

- `colorOverwrite`:  
    An object (key-value pairs) for overriding color values in the theme.

    Example values:
    ```json
    {
        "surface": "#000000",
        "onSurface": "#ffffff"
    }
    ```

    Color names:
    - primaryPaletteKeyColor
    - secondaryPaletteKeyColor
    - tertiaryPaletteKeyColor
    - neutralPaletteKeyColor
    - neutralVariantPaletteKeyColor
    - background
    - onBackground
    - surface
    - surfaceDim
    - surfaceBright
    - surfaceContainerLowest
    - surfaceContainerLow
    - surfaceContainer
    - surfaceContainerHigh
    - surfaceContainerHighest
    - onSurface
    - surfaceVariant
    - onSurfaceVariant
    - inverseSurface
    - inverseOnSurface
    - outline
    - outlineVariant
    - shadow
    - scrim
    - surfaceTint
    - primary
    - onPrimary
    - primaryContainer
    - onPrimaryContainer
    - inversePrimary
    - secondary
    - onSecondary
    - secondaryContainer
    - onSecondaryContainer
    - tertiary
    - onTertiary
    - tertiaryContainer
    - onTertiaryContainer
    - error
    - onError
    - errorContainer
    - onErrorContainer
    - primaryFixed
    - primaryFixedDim
    - onPrimaryFixed
    - onPrimaryFixedVariant
    - secondaryFixed
    - secondaryFixedDim
    - onSecondaryFixed
    - onSecondaryFixedVariant
    - tertiaryFixed
    - tertiaryFixedDim
    - onTertiaryFixed
    - onTertiaryFixedVariant

## sound

- `startupSoundFile`:  
    The absolute path to the **.wav** file that will be played immediately after the application starts.

- `notificationSoundFile`:  
    The absolute path to the **.wav** file that will be played for notifications with sound enabled (e.g., Bluetooth connection).

- `volumeSinkName`:  
    The name of the sink from `pactl list sinks` that the Hudiy app will use to control volume.  
    If any virtual sinks are defined in the system (e.g., for applying equalization), it is recommended to specify the sink associated with the actual audio device here. Use system-default audio sink if not provided.

- `playbackSinkName`:  
    The name of the sink from `pactl list sinks` where all audio from the Hudiy app will be routed. Use system-default audio sink if not provided.

    *Note: A2DP playback is handled directly by PipeWire and will be routed to the default sink.*

- `sourceName`:  
    The name of the source from `pactl list sources` that the Hudiy app will use to capture audio and control input volume. Use system-default audio source if not provided.

    *Note: HFP is handled directly by PipeWire and will use the default source.*

- `sourceMaxVolume`:  
    The maximum percentage value of the volume that can be set for the source.

- `sinkMaxVolume`:  
    The maximum percentage value of the volume that can be set for the sink.

- `outputVolumeStep`:  
    The value that will be added to or subtracted from the current output volume level when output volume actions are triggered.

- `inputVolumeStep`:  
    The value that will be added to or subtracted from the current input volume level when input volume actions are triggered.

- `subwooferBalanceStep`:  
    The value that will be added to or subtracted from the current subwoofer (LFE) balance level.

    *Note: Subwoofer balance can be controlled in the Hudiy app only if PipeWire reports the availability of LFE.*

- `balanceStep`:  
    The value that will be added to or subtracted from the current balance level.

    *Note: Balance can be controlled in the Hudiy app only if PipeWire reports the availability of stereo (FRONT LEFT, FRONT RIGHT), 4.0 (FRONT LEFT, FRONT RIGHT, REAR LEFT, REAR RIGHT), or 4.1 (FRONT LEFT, FRONT RIGHT, REAR LEFT, REAR RIGHT, LFE) speaker setups.*

- `fadeStep`:  
    The value that will be added to or subtracted from the current fader level.

    *Note: Fade can be controlled in the Hudiy app only when PipeWire reports the availability of a 4.0 (FRONT LEFT, FRONT RIGHT, REAR LEFT, REAR RIGHT) or 4.1 (FRONT LEFT, FRONT RIGHT, REAR LEFT, REAR RIGHT, LFE) speaker setup.*

- `subwooferBalance`:  
    The last stored value of subwoofer (LFE) balance. It will be restored during Hudiy startup.

- `subwooferBalanceAsVolume`:  
    Controls the behavior of the Subwoofer Balance slider.

    Possible values:
    - true – the slider controls the volume of the LFE channel. 
    - false – the slider controls the balance between the LFE and non-LFE channels.

- `fade`:  
    The last stored value of fade. It will be restored during Hudiy startup.

- `balance`:  
    The last stored value of balance. It will be restored during Hudiy startup.

- `storageMusicAutoplay`:  
    Enables or disables automatic playback of the storage music player after Hudiy startup  
    (only if the last audio source was the storage music player and the last played media file is still available).

    Possible values:
    - true – start playback of the storage music player after Hudiy startup (only if the last audio source was the storage music player and the last played media file is available)  
    - false – do not start playback of the storage music player after Hudiy startup

- `fmRadioAutoplay`:  
    Enables or disables automatic playback of FM radio after Hudiy startup  
    (only if the last audio source was FM radio).

    Possible values:
    - true – start playback of FM radio after Hudiy startup (only if the last audio source was FM radio)  
    - false – do not start playback of FM radio after Hudiy startup

- `dabRadioAutoplay`:  
    Enables or disables automatic playback of DAB radio after Hudiy startup  
    (only if the last audio source was DAB radio).

    Possible values:
    - true – start playback of DAB radio after Hudiy startup (only if the last audio source was DAB radio)  
    - false – do not start playback of DAB radio after Hudiy startup

- `cdAudioAutoplay`:  
    Enables or disables automatic playback of Audio CD radio after Hudiy startup  
    (only if the last audio source was Audio CD radio).

    Possible values:
    - true – start playback of Audio CD radio after Hudiy startup (only if the last audio source was Audio CD radio)  
    - false – do not start playback of Audio CD radio after Hudiy startup

- `ringtoneFile`:  
    The absolute path to the **.wav** file that will be played during an incoming call.

- `defaultMediaPath`:  
    Default path for the file explorer in Storage Music Player. If the path does not exist, **$HOME** will be used instead.

## androidAuto

- `speechAudio`:  
    Plays audio received from the speech (navigation, assistant) endpoint.

    Possible values:
    - true – play audio received from the speech endpoint  
    - false – let the phone decide how to route audio from the speech endpoint (e.g., via A2DP, Jack)

- `mediaAudio`:  
    Plays audio received from the media endpoint.

    Possible values:
    - true – play audio received from the media endpoint  
    - false – let the phone decide how to route audio from the media endpoint (e.g., via A2DP, Jack)

- `resolution`:  
    Resolution of the video stream used for projection.

    Possible values:
    - "480p"
    - "720p"
    - "1080p"
    - "2k" - **Experimental. Available only when `useDrm` is set to true.**
    - "4k" - **Experimental. Available only when `useDrm` is set to true.**

- `bluetoothAddress`:  
    The address of the Bluetooth adapter that will be sent to the Bluetooth endpoint as the head unit's address.  
    If empty, the address of the primary local Bluetooth adapter will be used.

    Example value:
    - 00:01:02:03:04:05

- `autostart`:  
    Automatically triggers a USB or wireless connection to Android Auto.

- `dpi`:  
    Scale of the Android Auto interface. A higher value increases the size of the Android Auto interface.

- `widthMargin`:  
    Horizontal margins of the video stream used for projection that will be subtracted from the total resolution.  
    Left margin = `widthMargin / 2`, right margin = `widthMargin / 2`.

    Useful for setting a custom projection resolution, e.g., 1024×600, 1280×480, or 1920×720.

- `heightMargin`:  
    Vertical margins of the video stream used for projection that will be subtracted from the total resolution.  
    Top margin = `heightMargin / 2`, bottom margin = `heightMargin / 2`.

    Useful for setting a custom projection resolution or the size of the rendering surface, e.g., 1024×600, 1280×480, or 1920×720.

- `width`:  
    Width of the rendering surface for the projection.

- `height`:  
    Height of the rendering surface for the projection.

- `x`:  
    The x-coordinate (top-left corner, in pixels) of the rendering surface inside the application window.

- `y`:  
    The y-coordinate (top-left corner, in pixels) of the rendering surface inside the application window.

- `wirelessPort`:  
    TCP port used for wireless Android Auto connections. Default is 5000.

- `fps`:  
    FPS (frames-per-second) of the video stream used for projection.

    Possible values:
    - "30"
    - "60"

- `useDrm`:  
    Enable/disable the use of the Android Auto codec that supports rendering via DRM (Direct Rendering Manager).

    *Note: Not available on Raspberry Pi Zero 2W, 3A+, 3B and 3B+.*


    Possible values:
    - true – force to use the codec compatible with DRM
    - false – use the codec preferred by the phone.

- `dayNightMode`:  
    Determines day/night mode control.

    Possible values:
    - "common" - Sync with dark theme settings of Native UI
    - "day" - Force day mode  
    - "night" - Force night mode

- `gpsDataSource`:  
    Select GPS data source. Android Auto uses the phone's GPS alongside external data.

    Possible values:
    - "NONE" - Does not forward GPS data.
    - "GPSD" - Forwards GPSD data (if available).

- `useFlatVideoBuffering`:  
    Limit non-DRM video decoder buffering to decrease video latency. This only applies when `useDrm` is false. The DRM video decoder has zero buffering and minimal latency by default.

    *Note: **This is an experimental setting available only on the Raspberry Pi platform and direct renderer.** Decoders on other platforms have zero buffering and minimal latency by default.*

    Possible values:
    - true – Use flat video buffering.
    - false – Use standard video buffering and allow the decoder to control buffer depth.

### cluster/auxiliary

- `enabled`:  
    Enables or disables the display.

    Possible values:
    - true – display is enabled  
    - false – display is disabled

- `width`:  
    Width of the rendering surface for the display.

- `height`:  
    Height of the rendering surface for the display.

- `x`:  
    The x-coordinate (top-left corner, in pixels) of the rendering surface inside the application window.

- `y`:  
    The y-coordinate (top-left corner, in pixels) of the rendering surface inside the application window.

- `resolution`:  
    Resolution of the video stream used for projection.

    Possible values:
    - "480p"
    - "720p"
    - "1080p"
    - "2k" - **Experimental. Available only when `useDrm` is set to true.**
    - "4k" - **Experimental. Available only when `useDrm` is set to true.**

- `fps`:  
    FPS (frames-per-second) of the video stream used for projection.

    Possible values:
    - "30"
    - "60"

- `dpi`:  
    Scale of the interface. A higher value increases the size of the interface.

- `widthMargin`:  
    Horizontal margins of the video stream used for projection that will be subtracted from the total resolution.  
    Left margin = `widthMargin / 2`, right margin = `widthMargin / 2`.

- `heightMargin`:  
    Vertical margins of the video stream used for projection that will be subtracted from the total resolution.  
    Top margin = `heightMargin / 2`, bottom margin = `heightMargin / 2`.

- `roundedCorners`:  
    Enables or disables rounded corners of the rendering surface.

    *Note: Available only when using the `direct` or `static_composition` renderer.*

    Possible values:
    - true – rounded corners are enabled  
    - false – rounded corners are disabled

- `inputPassthrough`:  
    Enables or disables passing touch and mouse events through the rendering surface to the elements underneath.

    Possible values:
    - true – input events pass through  
    - false – input events are blocked by the rendering surface

- `contentInsets`:  
    Margins (in pixels) inside the display for UI elements while the map is still drawn underneath.

    - `top`:  
        Top margin [px].

    - `bottom`:  
        Bottom margin [px].

    - `left`:  
        Left margin [px].

    - `right`:  
        Right margin [px].

## hotspot

- `enabled`:  
    Enables or disables the hotspot.  
    The hotspot will be automatically disabled when the Hudiy application exits.

    Possible values:
    - true – the hotspot is enabled  
    - false – the hotspot is disabled

- `hardwareAddress`:  
    The hardware address of the wireless adapter that will be used to serve the hotspot. If left blank, the system default wireless adapter will be used.

    If the hotspot is disabled, this address will be forwarded to Android Auto as the BSSID of the external wireless network.

    Example value:
    - 00:01:02:03:04:05

- `ipAddress`:  
    The gateway IP address.

    Example value:
    - 192.168.12.1

- `passphrase`:  
    The passphrase for the hotspot if enabled, or the passphrase of the external wireless network if the hotspot is disabled.

- `ssid`:  
    The SSID of the hotspot if enabled, or the SSID of the external wireless network used for wireless Android Auto if the hotspot is disabled.

- `bandwidth`:  
    The bandwidth of the hotspot if enabled, or the bandwidth of the external wireless network if the hotspot is disabled.

    Possible values:
    - "A" – 5GHz network  
    - "BG" – 2.4GHz network

- `channelConfigurationType`:  
    Type of WiFi hotspot channel configuration. **Available from Raspberry Pi OS/Debian Trixie onwards.**

    Possible values:
    - "MANUAL" – Manually configure the WiFi hotspot channel
    - "AUTO" – Use the OS default configuration (`channelBandwidth` and `channel` parameters are ignored)

- `channelBandwidth`:  
    WiFi hotspot channel width. **Available from Raspberry Pi OS/Debian Trixie onwards.**

    Possible values:
    - "20MHz"
    - "40MHz"
    - "80MHz"

- `channel`:  
    WiFi hotspot channel number. **Available from Raspberry Pi OS Trixie/Debian Trixie onwards.**

## equalizer

- `enabled`:  
    Enables or disables the equalizer.

    Possible values:
    - true – the equalizer is enabled  
    - false – the equalizer is disabled

- `bassBoostFrequency`:  
    Sets the target frequency for the low-shelf filter. This determines the point below which the audio spectrum is affected.

- `bassBoostGain`:  
    Specifies the amount of amplification applied to the bass frequencies.

- `trebleBoostFrequency`:  
    Sets the target frequency for the high-shelf filter. This determines the point above which the audio spectrum is affected.

- `trebleBoostGain`:  
    Specifies the amount of amplification applied to the treble frequencies.

- `step`:  
    The value that will be added to or subtracted from the current level of a particular band.

- `minValue`:  
    The minimum value allowed for the bands.

- `maxValue`:  
    The maximum value allowed for the bands.

- `band25`:  
    Current value for the 25 Hz band.

- `band40`:  
    Current value for the 40 Hz band.

- `band63`:  
    Current value for the 63 Hz band.

- `band100`:  
    Current value for the 100 Hz band.

- `band160`:  
    Current value for the 160 Hz band.

- `band250`:  
    Current value for the 250 Hz band.

- `band400`:  
    Current value for the 400 Hz band.

- `band630`:  
    Current value for the 630 Hz band.

- `band1000`:  
    Current value for the 1000 Hz band.

- `band1600`:  
    Current value for the 1600 Hz band.

- `band2500`:  
    Current value for the 2500 Hz band.

- `band4000`:  
    Current value for the 4000 Hz band.

- `band6300`:  
    Current value for the 6300 Hz band.

- `band10000`:  
    Current value for the 10000 Hz band.

- `band16000`:  
    Current value for the 16000 Hz band.

### Presets

Each preset includes a name and values for each frequency band:

- `name`:  
- `band25`:  
- `band40`:  
- ...  
- `band16000`:  

## notifications

- `outputVolumeToast`:  
    Enables or disables the display of output volume toast notifications.

    Possible values:
    - true – output volume toasts will be displayed  
    - false – output volume toasts will not be displayed

- `inputVolumeToast`:  
    Enables or disables the display of input volume toast notifications.

    Possible values:
    - true – input volume toasts will be displayed  
    - false – input volume toasts will not be displayed

- `nowPlaying`:  
    Enables or disables the display of "now playing" notifications.

    Possible values:
    - true – "now playing" notifications will be displayed  
    - false – "now playing" notifications will not be displayed

- `notificationDuration`:  
    Duration (in seconds) for which notifications are displayed.

- `toastDuration`:  
    Duration (in seconds) for which toasts are displayed.

- `phoneNotifications`:  
    Enables or disables the display of phone notifications.

    Possible values:
    - true – phone notifications will be displayed  
    - false – phone notifications will not be displayed

    ***Note:*** *Notifications will still be received from the phone and will be visible in the phone notifications menu.*

- `iOSIgnoredAppIds`:  
    A list of iOS application identifiers (Bundle IDs, e. g. `com.apple.mobilephone`) whose notifications will be ignored.

## fmRadio

- `bandwidth`:  
    FM broadcast band.

    Possible values:
    - "EU"  
        - Start: 87.5 MHz  
        - End: 108.0 MHz  
        - Step: 50 kHz

    - "JP"  
        - Start: 76.0 MHz  
        - End: 95.0 MHz  
        - Step: 100 kHz

    - "US"  
        - Start: 87.9 MHz  
        - End: 107.9 MHz  
        - Step: 200 kHz

    - "ITU1"  
        - Start: 87.5 MHz  
        - End: 108.0 MHz  
        - Step: 50 kHz

    - "ITU2"  
        - Start: 87.5 MHz  
        - End: 107.9 MHz  
        - Step: 50 kHz

- `squelchLevel`:  
    The threshold that determines when the receiver outputs audio.

- `squelchLimit`:  
    The sensitivity of frequency scanning.

- `rdsEnabled`:  
    Enables or disables receiving and decoding of the RDS signal.

    Possible values:
    - true – RDS reception and decoding is enabled  
    - false – RDS reception and decoding is disabled

- `autoGain`:  
    Allows the device to automatically select the gain level.

    Possible values:
    - true – the device will automatically select the gain level; the `gain` value is ignored  
    - false – the device will use the gain value specified by the `gain` parameter

- `gain`:  
    The gain level of the device.

- `stereoThreshold`:  
    The minimum signal strength (RMS) threshold required for stereo mode. A value of 0 forces mono mode.

- `showSignalQuality`:  
    Shows or hides the signal quality icon on the FM radio player.

    Possible values:
    - true – signal quality icon is shown  
    - false – signal quality icon is hidden

- `presets`:  
    An array of objects with favorite radio stations.
    - `name`:  
        Name of the preset visible in favorites menu.

    - `frequency`:  
        Frequency of the radio station [Hz].

## autobox

- `dpi`:  
    Specifies the DPI of the screen on which the projection will be displayed.

- `width`:  
    Width of the rendering surface for the projection.

- `height`:  
    Height of the rendering surface for the projection.

- `videoWidth`:  
    Sets the width of the video resolution requested from the autobox dongle. A value of 0 will request the rendering surface dimensions. The user is responsible for requesting a resolution that matches the aspect ratio, as Hudiy does not perform any scaling.

- `videoHeight`:  
    Sets the height of the video resolution requested from the autobox dongle. A value of 0 will request the rendering surface dimensions. The user is responsible for requesting a resolution that matches the aspect ratio, as Hudiy does not perform any scaling.

- `screenWidth`:  
    Screen width [mm] reported to the dongle. Used to control UI size and layout rather than matching the physical screen dimensions (a higher value results in a smaller UI). The user is responsible for requesting dimensions that match the screen resolution. 0 uses the dongle default.

    Example: `screenWidth = (width / PPI) * 25.4` (25.4 is inch -> mm; for 800x480 at 130 PPI: 155 mm).

- `screenHeight`:  
    Screen height [mm] reported to the dongle. Used together with `screenWidth` to control UI size and layout. 0 uses the dongle default.

    Example: `screenHeight = (height / PPI) * 25.4` (25.4 is inch -> mm; for 800x480 at 130 PPI: 93 mm).

- `x`:  
    The x-coordinate (top-left corner, in pixels) of the rendering surface inside the application window.

- `y`:  
    The y-coordinate (top-left corner, in pixels) of the rendering surface inside the application window.

- `oemName`:  
    Label of the back button in the CarPlay menu.  
    The icon of the button can be changed by replacing the file at `$HOME/.hudiy/share/autobox/logo.png`.

- `autoWirelessConnection`:  
    Automatically triggers a wireless connection to CarPlay.

- `allowedDevices`:  
    An array of objects containing vendorId/productId pairs that specify which USB devices will be detected as autobox dongles.

    Example values:
    ```json
    "allowedDevices": [
        {
            "vendorId" : 4884,
            "productId" : 5408
        },
        {
            "vendorId" : 4884,
            "productId" : 5409
        }
    ]
    ```

- `bandwidth`:  
    Bandwidth of the wireless hotspot on the autobox device.

    Possible values:
    - "AUTO"  
    - "2.4GHz"  
    - "5GHz"

- `fps`:  
    FPS (frames-per-second) of the video stream used for projection.

    Possible values:
    - "30"
    - "60"

- `enumerateUsb`:  
    Enable or disable searching for an autobox device among connected USB devices.

    Possible values:
    - true - Scan already connected USB devices
    - false - React only to hotplug events. If the dongle is connected but not configured, it may periodically perform an autonomous reset and trigger a hotplug event.

- `captureAudioOutput`:  
    Enable or disable capturing the audio (music, navigation guidance, voice assistant) from the phone.

    Possible values:
    - true – capture audio
    - false – let the phone decide how to route the audio (e.g., via A2DP, Jack)

- `dayNightMode`:  
    Determines day/night mode control.

    Possible values:
    - "common" - Sync with dark theme settings of Native UI
    - "day" - Request day mode  
    - "night" - Request night mode

- `navigationUnits`:  
    Units for navigation maneuvers reported by the dongle.

    Possible values:
    - "metric" - Metric units (m, km)
    - "imperial" - Imperial units (ft, mi)

- `maneuverMininalDisplayTimeMs`:  
    Minimum validity time of a reported maneuver. All maneuvers reported faster than this interval will be queued.

- `mediaDelay`:  
    Audio stream delay [ms] set on the dongle. A lower value reduces latency (audio buffer) but may cause audio glitches. A higher value increases latency (audio buffer) but stabilizes audio playback.

- `upsampling`:  
    Enables or disables 48 kHz audio output on the dongle instead of 44.1 kHz.

    Possible values:
    - true – 48 kHz audio output  
    - false – 44.1 kHz audio output

### cluster

- `enabled`:  
    Enables or disables the cluster display.

    Possible values:
    - true – cluster display is enabled  
    - false – cluster display is disabled

- `width`:  
    Width of the rendering surface for the cluster projection.

- `height`:  
    Height of the rendering surface for the cluster projection.

- `screenWidth`:  
    Screen width [mm] reported to the dongle. Used to control UI size and layout rather than matching the physical screen dimensions (a higher value results in a smaller UI). The user is responsible for requesting dimensions that match the screen resolution. 0 uses the dongle default.

    Example: `screenWidth = (width / PPI) * 25.4` (25.4 is inch -> mm).

    *Note: When `screenWidth` is set, `safeArea` should also be configured.*

- `screenHeight`:  
    Screen height [mm] reported to the dongle. Used together with `screenWidth` to control UI size and layout. 0 uses the dongle default.

    Example: `screenHeight = (height / PPI) * 25.4` (25.4 is inch -> mm).

    *Note: When `screenHeight` is set, `safeArea` should also be configured.*

- `x`:  
    The x-coordinate (top-left corner, in pixels) of the rendering surface inside the application window.

- `y`:  
    The y-coordinate (top-left corner, in pixels) of the rendering surface inside the application window.

- `fps`:  
    FPS (frames-per-second) of the video stream used for projection.

    Possible values:
    - "30"
    - "60"

- `roundedCorners`:  
    Enables or disables rounded corners of the rendering surface.

    *Note: Available only when using the `direct` or `static_composition` renderer.*

    Possible values:
    - true – rounded corners are enabled  
    - false – rounded corners are disabled

- `inputPassthrough`:  
    Enables or disables passing touch and mouse events through the rendering surface to the elements underneath.

    Possible values:
    - true – input events pass through  
    - false – input events are blocked by the rendering surface

- `safeArea`:  
    Safe area rectangle (in pixels, relative to the top-left corner of the cluster display) for UI elements.

    *Note: When `screenWidth` and `screenHeight` are set, `safeArea` should also be configured, otherwise navigation cards may not be positioned properly.*

    - `width`:  
        Width of the safe area [px]. A value of 0 uses `cluster.width`.

    - `height`:  
        Height of the safe area [px]. A value of 0 uses `cluster.height`.

    - `x`:  
        The x-coordinate (top-left corner, in pixels) of the safe area inside the cluster display.

    - `y`:  
        The y-coordinate (top-left corner, in pixels) of the safe area inside the cluster display.

    - `drawOutside`:  
        Allows drawing the map outside the safe area.

        Possible values:
        - true – map is drawn outside the safe area  
        - false – rendering is restricted to the safe area

## obd

- `deviceType`:  
    Type of the ELM327 device.

    Possible values:
    - "NONE"
    - "SERIAL"
    - "RFCOMM"

- `serialDescriptor`:  
    Descriptor of the ELM327 device when using the SERIAL type.

    Example value:  
    `/dev/ttyUSB0`

- `baudrate`:  
    Baud rate of the ELM327 serial device.

- `rfcommAddress`:  
    MAC address of the ELM327 device when using the RFCOMM type.

    *Note: Most Bluetooth ELM327 devices must be paired first.*

- `rfcommChannel`:  
    RFCOMM channel of the ELM327 device.

- `maxInvalidResponseCount`:  
    Number of invalid responses from the ELM327 device after which the connection will be reset.

- `startupSequence`:  
    Commands that will be sent to the ELM327 device after the connection is established.

## api

- `tcpEndpointPort`:  
    The listening port of the TCP server for the API endpoint.

- `webSocketEndpointPort`:  
    The listening port of the WebSocket server for the API endpoint.

## reverseCamera

- `width`:  
    Width of the rendering surface for the projection.

- `height`:  
    Height of the rendering surface for the projection.

- `x`:  
    The x-coordinate (top-left corner, in pixels) of the rendering surface inside the application window.

- `y`:  
    The y-coordinate (top-left corner, in pixels) of the rendering surface inside the application window.

- `pipeline`:  
    GStreamer pipeline that will be used to obtain the reverse camera stream.

    *Note: The pipeline must always output to a `qml6glsink` named `video-sink`:*  
    `qml6glsink name=video-sink`

## bluetooth

- `adapterHardwareAddress`:  
    The hardware address of the Bluetooth adapter that will be used by Agent (for pairing).

    If left blank, the system default Bluetooth adapter will be used.

    Example value:
    - 00:01:02:03:04:05

- `registerDummyHfpProfile`:  
    Enables or disables registering a dummy HFP Bluetooth profile by Hudiy. This allows you to route audio from the phone to a separate Bluetooth device (e.g., a factory head unit) without losing Android Auto functionality on Hudiy.

    Note: Please ensure that HFP Bluetooth profile registration is disabled in the OS (e.g., via PipeWire) to prevent collisions with the dummy profile.

- `registerDummyA2DPProfile`:  
    Enables or disables registering a dummy A2DP Bluetooth profile by Hudiy. This allows you to route audio from the phone to a separate Bluetooth device (e.g., a factory head unit) without losing Android Auto functionality on Hudiy.

    Note: Please ensure that A2DP Bluetooth profile registration is disabled in the OS (e.g., via PipeWire) to prevent collisions with the dummy profile.

- `useIOSTimeSynchronizer`:  
    Enable or disable time synchronization with an iPhone over the Time Service.

## aux

- `auxSourceName`:  
    The source name (e. g. from `pactl list sources` command) from which Hudiy will play audio.

- `auxCardPortName`:  
    Some sound cards feature separate microphone and line-in inputs, but expose only one source. In this case, switching between line-in and the microphone is handled via ports. The list of available ports for a given source can be viewed using the `pactl list sources` command. Hudiy will automatically switch to the specified port when playback from AUX **is active**.

- `microphoneCardPortName`:  
    Some sound cards feature separate microphone and line-in inputs, but expose only one source. In this case, switching between line-in and the microphone is handled via ports. The list of available ports for a given source can be viewed using the `pactl list sources` command. Hudiy will automatically switch to the specified port when playback from AUX **is not active**.

## dabRadio

- `playbackControlMode`:  
    Specifies whether playback controls (next/previous) navigate through all available stations or saved presets.

    Possible values:  

    - "STATIONS" - next and previous actions cycle through all available stations in the current ensemble.
    - "PRESETS" - next and previous actions cycle through favorite stations (presets).

- `followService`:  
    Enables or disables automatic tuning to the same station on alternative frequencies when the signal is lost.

    Possible values:

    - true - following is enabled.
    - false - following is disabled.

- `autoGain`:  
    Allows the device to automatically select the gain level.

    Possible values:  
    - true – the device will automatically select the gain level; the `gain` value is ignored  
    - false – the device will use the gain value specified by the `gain` parameter

- `gain`:  
    The gain level of the device.

- `presets`:  
    An array of objects with favorite radio stations.

    - `name`:  
        Name of the preset visible in favorites menu.

    - `frequency`:  
        Frequency of the ensemble [Hz].

    - `serviceId`:  
        Service ID of the radio station in an ensemble.

- `ensembles`:  
    An array of objects with favorite radio stations.

    - `name`:  
        Name of the ensemble visible in the menu.

    - `frequency`:  
        Frequency of the ensemble [Hz].
