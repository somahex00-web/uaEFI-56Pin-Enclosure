# uaEFI 56-Pin Enclosure

**An affordable and professional enclosure solution for RusEFI uaEFI**

![RusEFI uaEFI board fitted in the 56-pin enclosure](assets/images/board-installed-in-enclosure.jpg)

**Status:** Prototype documentation · **Adapter PCB:** revision V2.1

An independent enclosure adaptation project using a widely available 56-pin automotive ECU case and a custom adapter PCB for the RusEFI uaEFI board.

> **Project status:** Prototype and documentation. Verify fitment, wiring, and component specifications for your own build before installation.

## Introduction

Custom ECU enclosures can be costly or difficult to source. This project adapts a widely available 56-pin automotive ECU enclosure, purchased from AliExpress, to house a RusEFI uaEFI board. A custom adapter PCB (revision V2.1) provides the mechanical and electrical interface.

The goal is a clean, reproducible, and comparatively affordable enclosure option. The enclosure and adapter do not change or replace the original uaEFI hardware.

## Features

- Compact automotive-style enclosure with a 56-pin main connector.
- Custom adapter PCB, currently revision V2.1.
- Two mounting approaches: straight Molex connectors or 2.54 mm pin headers.
- Additional internal signal connections for system-specific wiring.
- Photographs, a graphical pinout, and a functional demonstration video.

## Project media

### Physical assembly and component positioning

The photographs below document prototype boards, connector placement, and fitment. Some photographs show earlier V1 prototypes; they are illustrative and are not a revision-specific V2.1 assembly guide.

| Prototype / fitment | Connector placement | Board in enclosure |
|---|---|---|
| ![Adapter prototype and enclosure fitment](assets/images/enclosure-fitment-detail.jpg) | ![Connector placement on adapter prototype](assets/images/connector-placement-prototype.jpg) | ![uaEFI board installed in the enclosure](assets/images/board-installed-in-enclosure.jpg) |

More views: [adapter layout](assets/images/adapter-layout-prototype.jpg), [connector installation](assets/images/connector-installation-prototype.jpg), [Molex contact detail](assets/images/molex-contact-detail-prototype.jpg), [uaEFI board detail](assets/images/uaefi-board-detail.jpg), [workbench view](assets/images/uaefi-board-workbench.jpg), and [board wiring detail](assets/images/board-wiring-detail.jpg).

### Functional demonstration

The video demonstrates the functionality of the finished solution; it is not an assembly tutorial.

<video controls preload="metadata" width="100%" poster="assets/images/board-installed-in-enclosure.jpg">
  <source src="assets/video/functionality-demo.mp4" type="video/mp4">
  Your browser cannot play this MP4 video. <a href="assets/video/functionality-demo.mp4">Download the demonstration video</a>.
</video>

If embedded playback is unavailable in your browser, [download the original MP4](assets/video/functionality-demo.mp4).

### Graphical pinout

The supplied V2.1 graphical pinout is the reference for main-connector pin numbering and signal assignments. Do not infer assignments from photographs.

![V2.1 graphical pinout for the 56-pin ECU connector](assets/diagrams/graphical-pinout-v2.1.png)

## Technical overview

| Item | Information |
|---|---|
| Intended ECU | RusEFI uaEFI |
| Enclosure interface | 56-pin automotive ECU connector |
| Adapter PCB revision | V2.1 |
| Main connector orientation | Refer to the graphical pinout; latch at the top |
| Mounting options | Straight Molex connectors or 2.54 mm male/female pin headers |
| Internal connections | CANH, CANL, C9 – Button3, GNDA, DC1+, DC1, DC2+, DC2 |
| Manufacturing files | Distributed separately through the Payhip product page |

See [hardware overview](docs/hardware-overview.md) and [electrical connections](docs/electrical-connections.md) for scope and limitations.

## Assembly

Choose between the preferred straight Molex connector approach and the lower-cost 2.54 mm pin-header approach. Molex provides larger contacts and stronger mechanical support, but the RTC battery holder must be removed to clear the enclosure cover. Pin headers are cheaper and do not require removing the battery holder, but require a middle pin to be removed/cut to match the board layout.

For either option, the original USB connector does not fit inside the enclosure. USB access requires a short cable soldered directly to the PCB USB pins and routed through the side of the enclosure. An ETB installation also needs an additional cable routed out of the enclosure for its required connections.

Read the complete [assembly guide](docs/assembly.md) before building.

## Known limitations

- **INJ5 and IGN5 are not routed to the main 56-pin connector.** Do not use this adapter for applications that require either output at that connector. The documented intended use includes typical 4-cylinder and 8-cylinder installations that do not require those additional outputs.
- For an Electronic Throttle Body (ETB), additional wiring must exit the enclosure.
- The original uaEFI USB connector does not physically fit; a directly soldered short USB cable is needed for USB access.
- The 2.54 mm header option uses 0.64 mm contacts and is not recommended above approximately 3 A per contact; actual limits depend on the exact connector and conditions.
- The Molex option is approximately 9 A capable according to the supplied connector parts list, subject to the exact part, installation, and operating conditions. Neither figure is a guaranteed rating for every connector or assembled device.
- This project does not claim automotive environmental, EMC, thermal, or vibration certification.

See [limitations](docs/limitations.md) and the [electrical connection notes](docs/electrical-connections.md).

## Getting the Gerber files

The Gerber manufacturing files are distributed separately through Payhip using a **Pay What You Want – €0+** model. Choose your contribution during checkout. Payhip processes checkout and automatically delivers the digital product after checkout.

[Get the Gerber files – Pay What You Want](https://payhip.com/b/hWNmM)

Digital product only. No physical PCB, enclosure, or ECU is included. Gerber or other manufacturing files are not included in this repository.

## Community and support

- [GitHub Discussions](../../discussions) — public technical questions and build discussion. Enable Discussions in **Repository → Settings → Features → Discussions**.
- [Report an issue](../../issues/new/choose) — compatibility reports and assembly feedback.

Issue templates are provided in [`.github/ISSUE_TEMPLATE`](.github/ISSUE_TEMPLATE). Do not post private information, payment details, or personal data in public discussions or issues.

The optional private contact form on the [project website](index.html) is not active until a Formspree endpoint is configured. No personal email address is published in the website source.

## Design files and license

The hardware design files are not currently released under an open-source license. Reproduction or redistribution of the adapter design requires the author's permission. The Gerber files are supplied separately through Payhip and are not included here.

The uaEFI board is original RusEFI hardware. This project covers only the custom adapter PCB and enclosure adaptation; it does not claim ownership of or modify the original uaEFI design.

## Disclaimer

This is an independent community project and is not an official RusEFI product. It is not endorsed by, affiliated with, or supported by RusEFI. Verify all connections against the supplied V2.1 pinout and the hardware documentation before applying power. The builder is responsible for safe installation and vehicle compatibility.

## GitHub Pages

This repository contains a static site that can be published from the repository root using **Settings → Pages → Deploy from a branch**, selecting the desired branch and the `/(root)` folder. The repository links are configured in `config.js`; the optional contact form remains inactive until a Formspree endpoint is configured.
