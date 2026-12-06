# Master micro:bit Extension

This package combines two independent MakeCode extensions:

- **Kitronik :VIEW 128x64 display** through the `kitronik_VIEW128x64` namespace
- **Bluetooth monitor services** through the `monitorServices` namespace

Both namespaces are included in the one MakeCode extension, so no separate imports are needed after adding this package.

## Bluetooth monitor services

The monitor-services helpers use the built-in micro:bit Bluetooth APIs. The five services are accelerometer, buttons, I/O pins, LEDs, and temperature.

The package starts all five services automatically when loaded. It also provides blocks to start one service, start all services, check whether a service was started by this package, count started services, and list their names.

Because the MakeCode Bluetooth API has no matching stop operation, the status helpers track only services started through this package.

## 128x64 display

The `kitronik_VIEW128x64` namespace provides drawing, text, pixel, line, rectangle, glyph, graph, and display control blocks for the Kitronik 128x64 external display.

Use `isDisplayAvailable()` before relying on display operations. Display operations initialize the selected external display only when used.

Additional setup and plotting tutorials are included:

- [Tutorial - Setup and basic functions](Tutorial_A_Setup_and_basic_function.md)
- [Tutorial - Plot a graph](Tutorial_B_Plot_Graph.md)

## Use as an extension

Add this package through the MakeCode Extensions menu or by importing this repository URL. When the project loads, the Bluetooth monitor services start and the display namespace remains available for block or JavaScript use.

## License

The Kitronik 128x64 display driver retains its original MIT license in [LICENSE](LICENSE). The monitor-services code is supplied alongside this combined package.
