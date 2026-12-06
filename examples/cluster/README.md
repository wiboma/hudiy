# Description

This example includes 3 instrument cluster mockups with a transparent area in the center for displaying map projections from Android Auto and Autobox (CarPlay) - instrument cluster projection. The mockups are built in HTML/JavaScript and displayed using Hudiy's Overlays feature. Because Hudiy treats the Native UI, projections, and overlays as separate layers and allows you to position them freely, you can combine all these features to create any custom views.

![Main screen](../../images/screenshot63.png)

![Main screen](../../images/screenshot64.png)

![Main screen](../../images/screenshot65.png)

## Configuration

The example configuration is prepared for two screens (1280x480 and 1024x600) arranged side by side (the 1280x480 screen on the left and the 1024x600 screen on the right). The screens can be arranged in any way; just make sure to adjust the Hudiy configuration accordingly.

The core concept of the configuration is to stretch the Hudiy window across two screens so that it forms a single plane whose width is the sum of the screen widths (1280px + 1024px) and whose height is the maximum of both screen heights (600px).

In this configuration, the 1280x480 screen will serve as the instrument cluster display, and the 1024x600 screen will serve as the head unit display.

Below is a screenshot from the Control Centre on Raspberry Pi OS Trixie:

![Main screen](images/screenshot1.png)

Final result:

![Main screen](images/screenshot2.png)

![Main screen](images/screenshot3.png)

## labwc

Compositors such as labwc (the default compositor for Raspberry Pi OS) require additional application window configuration to stretch it across two screens simultaneously.

To stretch the window across two screens, you can use the windowRules mechanism in labwc. The labwc configuration is located in the $HOME/.config/labwc/rc.xml file. Below is the configuration for the Hudiy and splash windows for the previously mentioned screen setup:

```xml
<?xml version="1.0"?>
<openbox_config xmlns="http://openbox.org/3.4/rc">
  <touch deviceName="WaveShare WS170120 (USB 1-1.3)" mapToOutput="HDMI-A-2" mouseEmulation="no"/>

  <windowRules>
    <windowRule identifier="hudiy" matchOnce="false" serverDecoration="no" fixedPosition="yes">
      <action name="MoveTo" x="0" y="0"/>
      <action name="ResizeTo" width="2304" height="600"/>
    </windowRule>

    <windowRule identifier="splash" matchOnce="false" serverDecoration="no" fixedPosition="yes">
      <action name="MoveTo" x="0" y="0"/>
      <action name="ResizeTo" width="2304" height="600"/>
    </windowRule>
  </windowRules>
</openbox_config>

```

The `width` is the aforementioned sum of the screen widths (1280px + 1024px = 2304px), and the `height` is the maximum height of the two screens (600px, since 480px is less than 600px).

*Note: The rc.xml file also contains the touch configuration, which must be adjusted to match your setup.*

## Hudiy

Once the compositor is configured, it is time to configure Hudiy. At this stage, you need to set the size and position for the following elements:

- The Hudiy window (`main_configuration.json`)
- The Native UI (`main_configuration.json`)
- The Android Auto projection and instrument cluster (`main_configuration.json`)
- The Autobox (CarPlay) projection and instrument cluster (`main_configuration.json`)
- The overlays containing the instrument cluster mockups (`overlays.json`)

The `x` and `y` coordinates are used to position a given element. The entire Hudiy window can be treated as a coordinate system with the (0, 0) origin located at the top-left corner of the window.

For the screen setup in this example, the coordinate range for the instrument cluster display is `x: (0, 1279)`, `y: (0, 479)`, and for the head unit display, it is `x: (1280, 2303)`, `y: (0, 599)`.

**1. Setting the Hudiy window dimensions:**

The `windowWidth` is the aforementioned sum of the screen widths (1280px + 1024px = 2304px), and the `windowHeight` is the maximum height of the two screens (600px, since 480px is less than 600px).

```json
"application" : {
    ...
    "windowWidth" : 2304,
    "windowHeight" : 600,
    ...
}
```

**2. Setting native UI dimensions and position:**

In this example, the Native UI is positioned on the 1024x600 screen, covering its entire area.

```json
"application" : {
    ...
    "width" : 1024,
    "height" : 600,
    "x" : 1280,
    "y" : 0,
    ...
}
```

**3. Setting Android Auto dimensions and position:**

In this example, Android Auto is positioned on the 1024x600 screen, covering its entire area.

To display Android Auto in fullscreen at a 1024x600 resolution, you must also configure the appropriate video resolution and margins.

To adjust the size of the Android Auto UI, it is also worth setting the DPI. The DPI setting is a matter of personal preference, depending on your preferred UI size.

The 1024x600 resolution fits within the 720p (1280x720) video resolution tier with margins calculated as follows:

widthMargin = 1280 - 1024 = 256

heightMargin = 720 - 600 = 120

This works the same way for other resolutions that differ from the standard video resolutions supported by Android Auto (480p, 720p, 1080p, 2K, 4K).

```json
"androidAuto" : {
    ...
    "resolution" : "720p",
    "dpi" : 140,
    "widthMargin" : 256,
    "heightMargin" : 120,
    "width" : 1024,
    "height" : 600,
    "x" : 1280,
    "y" : 0,
    ...
}
```

*Note: For Raspberry Pi 5, it is also recommended to set `useDrm` to true to ensure the best video rendering performance on this platform.*

**4. Setting Autobox (CarPlay) dimensions and position:**

To adjust the CarPlay UI size, use `screenWidth` and `screenHeight` with values in millimeters. These dimensions do not have to match the physical dimensions of the screen if you prefer a different UI size than what the actual screen dimensions provide. However, you must maintain the original aspect ratio.

Higher values result in a smaller UI, and lower values result in a larger UI. You can calculate them from the desired PPI as follows (25.4 is inch -> mm):

screenWidth = (width / PPI) * 25.4

screenHeight = (height / PPI) * 25.4

For 1024x600 at 115 PPI:

screenWidth = (1024 / 115) * 25.4 ≈ 226

screenHeight = (600 / 115) * 25.4 ≈ 133

```json
"autobox" : {
    ...
    "width" : 1024,
    "height" : 600,
    "videoWidth" : 0,
    "videoHeight" : 0,
    "screenWidth" : 226,
    "screenHeight" : 133,
    "x" : 1280,
    "y" : 0,
    ...
}
```

**5. Setting Android Auto cluster dimensions and position:**

In this example, the Android Auto cluster projection is centered on the 1280x480 instrument cluster screen (`x = (1280 - 800) / 2 = 240`, `y = 0`) with an 800x480 resolution (800x480 fits in `480p` with no margins).

Because part of the cluster projection area is covered by the gauges and bars from the overlay, `contentInsets` is used to define margins (in pixels) from each edge of the cluster display (so-called insets area). Android Auto keeps UI elements inside the insets area, while still drawing the map on the full 800x480 surface.

```json
"androidAuto" : {
    ...
    "cluster" : {
        "enabled" : true,
        "width" : 800,
        "height" : 480,
        "x" : 240,
        "y" : 0,
        "resolution" : "480p",
        "fps" : "30",
        "dpi" : 110,
        "widthMargin" : 0,
        "heightMargin" : 0,
        "roundedCorners" : false,
        "inputPassthrough" : false,
        "contentInsets" : {
            "top" : 44,
            "bottom" : 48,
            "left" : 200,
            "right" : 200
        }
    },
    ...
}
```

![Main screen](images/screenshot5.png)

**6. Setting Autobox (CarPlay) cluster dimensions and position:**

In this example, the CarPlay cluster projection is centered on the 1280x480 instrument cluster screen (`x = (1280 - 800) / 2 = 240`, `y = 0`) with an 800x480 resolution. `screenWidth` and `screenHeight` work the same way as for the main projection (`200` and `120` correspond to ~102 PPI for 800x480).

Because part of the cluster projection area is covered by the gauges and bars from the overlay, `safeArea` is used to define a safe rectangle (`x`, `y`, `width`, `height`, relative to the top-left corner of the cluster display) where CarPlay keeps UI elements. Setting `drawOutside` to `true` allows the map to still be drawn on the full 800x480 surface underneath.

*Note: When `screenWidth` and `screenHeight` are set, `safeArea` should also be configured.*

```json
"autobox" : {
    ...
    "cluster" : {
        "enabled" : true,
        "width" : 800,
        "height" : 480,
        "screenWidth" : 200,
        "screenHeight" : 120,
        "x" : 240,
        "y" : 0,
        "fps" : "30",
        "roundedCorners" : false,
        "inputPassthrough" : false,
        "safeArea" : {
            "width" : 400,
            "height" : 388,
            "x" : 200,
            "y" : 44,
            "drawOutside" : true
        }
    }
    ...
}
```

![Main screen](images/screenshot4.png)

**7. Configuring overlays:**

This example includes 3 instrument cluster mockups (`cluster.html`, `cluster2.html`, and `cluster3.html`). All mockups are prepared for a 1280x480 resolution and match the cluster projection dimensions and `contentInsets`/`safeArea` configured above. To add them as overlays, configure `$HOME/.hudiy/share/config/overlays.json` as follows:

```json
{
    "overlays" : [
        {
            "identifier" : "cluster",
            "action" : "",
            "width" : 1280,
            "height" : 480,
            "x" : 0,
            "y" : 0,
            "visibility" : "ALWAYS",
            "url" : "file:///home/pi/hudiy/examples/cluster/cluster.html",
            "controlAudioFocus" : false,
            "audioStreamCategory" : "NONE",
            "visibleOnActions" : [

            ],
            "staticPosition" : true
        },
        {
            "identifier" : "cluster2",
            "action" : "",
            "width" : 1280,
            "height" : 480,
            "x" : 0,
            "y" : 0,
            "visibility" : "NONE",
            "url" : "file:///home/pi/hudiy/examples/cluster/cluster2.html",
            "controlAudioFocus" : false,
            "audioStreamCategory" : "NONE",
            "visibleOnActions" : [

            ],
            "staticPosition" : true
        },
        {
            "identifier" : "cluster3",
            "action" : "",
            "width" : 1280,
            "height" : 480,
            "x" : 0,
            "y" : 0,
            "visibility" : "NONE",
            "url" : "file:///home/pi/hudiy/examples/cluster/cluster3.html",
            "controlAudioFocus" : false,
            "audioStreamCategory" : "NONE",
            "visibleOnActions" : [

            ],
            "staticPosition" : true
        }
    ]
}
```

*Note: Make sure to set the correct paths to the HTML files. If you plan to use the Hudiy API, keep the Same-Origin Policy in mind and serve the HTML files via an HTTP server.*
