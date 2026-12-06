# Description

This example shows another use case for the instrument cluster/auxiliary displays in Android Auto and Autobox (CarPlay), where they are used as dashboard widgets. Using the Hudiy API, you can control the position and visibility of the cluster/auxiliary render surface. The width, height, and video parameters of the instrument cluster/auxiliary display cannot be changed at runtime.

For simplicity, in this example the render surface is positioned over the `LARGE_NARROW` `NAVIGATION` widget on the dashboards, so clicking it opens the main projection. The size of the render surface is reduced slightly so that the highlight border remains visible.

Running the example requires standard API dependencies to be installed:

```bash
sudo apt install -y python3-protobuf python3-websocket
```

![Main screen](../../images/screenshot69.png)

![Main screen](../../images/screenshot71.png)

![Main screen](../../images/screenshot70.png)

![Main screen](../../images/screenshot72.png)

![Main screen](../../images/screenshot76.png)

## API

The API allows you to track the projection status as well as the currently displayed menu, application, or dashboard. This makes it possible to determine when the instrument cluster/auxiliary display render surface should be shown and at what coordinates.

Example scripts for Autobox (CarPlay) and Android Auto are located in [AutoboxClusterWidget.py](AutoboxClusterWidget.py) and [AndroidAutoClusterWidget.py](AndroidAutoClusterWidget.py).

## Configuration

This example is prepared for a 1280x720 screen resolution and includes two dashboards with different widget layouts on which the render surface will be displayed. The coordinates and size of the instrument cluster/auxiliary render surface can be measured on the `NAVIGATION` widget (with the highlight border active) using a screenshot (e.g. taken with `grim`) and an image editor such as GIMP.

**1. Android Auto**

Setting `inputPassthrough` to true passes touch events through to the elements underneath the render surface, and `roundedCorners` rounds the corners to match the style of the other dashboard widgets.

The 402x576 render surface size fits within the 720p (1280x720) video resolution tier with margins calculated as follows:

widthMargin = 1280 - 402 = 878

heightMargin = 720 - 576 = 144

To adjust the size of the Android Auto UI for the instrument cluster, it is also worth setting the DPI. The DPI setting is a matter of personal preference, depending on your preferred UI size.

```json
"androidAuto" : {
    ...
    "cluster" : {
        "enabled" : true,
        "width" : 402,
        "height" : 576,
        "x" : 861,
        "y" : 17,
        "resolution" : "720p",
        "fps" : "30",
        "dpi" : 140,
        "widthMargin" : 878,
        "heightMargin" : 144,
        "roundedCorners" : true,
        "inputPassthrough" : true,
        "contentInsets" : {
            "top" : 0,
            "bottom" : 0,
            "left" : 0,
            "right" : 0
        }
    }
    ...
}
```

*Note: For Raspberry Pi 5, it is also recommended to set `useDrm` to true to ensure the best video rendering performance on this platform.*

**2. Autobox (CarPlay)**

Setting `inputPassthrough` to true passes touch events through to the elements underneath the render surface, and `roundedCorners` rounds the corners to match the style of the other dashboard widgets.

```json
"autobox" : {
    ...
    "cluster" : {
        "enabled" : true,
        "width" : 402,
        "height" : 576,
        "screenWidth" : 0,
        "screenHeight" : 0,
        "x" : 861,
        "y" : 17,
        "fps" : "30",
        "roundedCorners" : true,
        "inputPassthrough" : true,
        "safeArea" : {
            "width" : 0,
            "height" : 0,
            "x" : 0,
            "y" : 0,
            "drawOutside" : false
        }
    }
    ...
}
```

**3. Dashboards**

obd_charts_navi dashboard uses widgets from the [OBD Charts](../obd_charts/README.md) example.

```json
...
"dashboards": [
    {
        "isDefault": true,
        "action": "hudiy_dashboard",
        "widgets": [
            {
                "type": "phone",
                "size": "small_narrow"
            },
            {
                "type": "analog_clock",
                "size": "medium_narrow"
            },
            {
                "type": "now_playing",
                "size": "large_narrow"
            },
            {
                "type": "navigation",
                "size": "large_narrow"
            }
        ]
    },
    {
        "isDefault": false,
        "action": "obd_charts_navi",
        "widgets": [
            {
                "type": "navigation",
                "size": "large_narrow"
            },
            {
                "type": "web",
                "size": "small_wide",
                "url": "http://127.0.0.1:44411/charts/engine_temp"
            },
            {
                "type": "web",
                "size": "small_wide",
                "url": "http://127.0.0.1:44411/charts/speed"
            },
            {
                "type": "web",
                "size": "small_wide",
                "url": "http://127.0.0.1:44411/charts/intake_temp"
            }
        ]
    }
]
...
```

## Autostart

The scripts can be configured to run automatically at system startup, for example, by adding them to **$HOME/.config/labwc/autostart** (before Hudiy startup)

```bash
python3 /home/pi/hudiy/examples/map_widget/AutoboxClusterWidget.py &
python3 /home/pi/hudiy/examples/map_widget/AndroidAutoClusterWidget.py &
```

*Note: Update the path to the scripts to match your local file paths.*