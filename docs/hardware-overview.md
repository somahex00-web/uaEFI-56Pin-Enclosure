# Hardware overview

## Project scope

The uaEFI 56-Pin Enclosure project adapts a widely available 56-pin automotive ECU enclosure, purchased from AliExpress, for the RusEFI uaEFI board. A custom adapter PCB provides the mechanical and electrical interface. The current documented adapter revision is V2.1.

The enclosure adaptation and adapter PCB are separate from the original uaEFI design. This project does not claim ownership of, or make changes to, the original uaEFI hardware.

## Known specifications

| Property | Specification |
|---|---|
| Intended ECU board | RusEFI uaEFI |
| Enclosure connector | 56-pin automotive ECU connector |
| Adapter revision | V2.1 |
| Main connector pinout | [V2.3 wiring schematic](../assets/diagrams/56Pin_wiring_schematic_V2.3.pdf) |
| Adapter PCB illustration | [Supplied V2.1 PCB rendering](../assets/images/adapter-pcb-v2.1.png) |
| Connector parts reference | [Molex 4.2 mm connector parts list](references/molex-connector-parts-list.pdf) |
| Mounting | Straight Molex connectors or 2.54 mm male/female pin headers |

Dimensions, enclosure material, connector manufacturer/part number for the 56-pin housing, and environmental ratings are not specified in the supplied project documentation. Confirm physical and electrical compatibility with the actual parts in hand.

## Mounting choices

- **Straight Molex connectors:** preferred for mechanical stability and larger contacts. The supplied parts list gives an approximate 9 A current capability; verify the exact contact and operating conditions. The RTC battery holder must be desoldered for cover clearance.
- **2.54 mm male/female pin headers:** lower-cost alternative with 0.64 mm contacts. The documented guidance is not to recommend more than approximately 3 A per contact; verify the actual connector specifications. A middle pin must be removed/cut to match the board layout. The RTC battery holder can remain installed.

These are approximate connector references, not guaranteed ratings for every contact, board, or assembled ECU. See [assembly](assembly.md) and [limitations](limitations.md).

## Additional internal signals

The adapter PCB provides access to CANH, CANL, C9 – Button3, GNDA, DC1+, DC1, DC2+, and DC2. For Electronic Throttle Body (ETB) installations, an additional cable must exit the enclosure to provide the required connections. The specific ETB wiring and connector pin numbers are not defined here; verify the intended board connections before wiring.

## Documentation and availability

The V2.3 wiring schematic is the authority for main connector numbering and signal names. Gerber manufacturing files are distributed separately through the [Payhip product page](https://payhip.com/b/hWNmM); they are intentionally not included in this repository.

The hardware design files are not currently released under an open-source license. Reproduction or redistribution of the adapter design requires the author's permission.
