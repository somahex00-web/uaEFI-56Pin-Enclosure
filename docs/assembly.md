# Assembly guide

This guide covers the documented mounting choices and cable modifications. Prototype photographs are provided for context; some show V1 boards and are not revision-specific V2.1 instructions. Verify the silkscreen and fit on the parts being assembled.

## Required hardware

- A 56-pin ECU enclosure compatible with the supplied adapter PCB.
- A RusEFI uaEFI board.
- The custom adapter PCB, revision V2.1.
- Either:
  - straight Molex 4.2 mm connector parts matching the [supplied parts list](references/molex-connector-parts-list.pdf), or
  - 2.54 mm male/female pin headers with contacts suitable for the application.
- A short USB cable if USB access is required.
- Appropriate fasteners and basic soldering/inspection tools for the selected parts.

The supplied photos document connector positioning on prototype boards. See the [photo gallery](../index.html#gallery) and the [V2.1 PCB rendering](../assets/images/adapter-pcb-v2.1.png).

## 1. Prepare and inspect the enclosure

1. Confirm that the enclosure and 56-pin connector mechanically match the adapter board before soldering.
2. Identify connector orientation from the [V2.3 wiring schematic](../assets/diagrams/56Pin_wiring_schematic_V2.3.pdf); its latch is at the top.
3. Plan the side route for the optional USB cable and, for ETB installations, the additional external cable. The supplied documentation does not specify hole dimensions or machining tolerances; determine these from the actual enclosure and provide suitable protection from sharp edges.

## 2. Prepare the adapter PCB

1. Confirm the PCB is revision V2.1 and inspect the board for damage.
2. Select one connector mounting approach below before soldering.
3. Compare connector placement with the board markings and the physical enclosure. Do not derive pin assignments from a photograph.

### Option A — Straight Molex connectors (preferred)

1. Obtain the matching Molex 4.2 mm connector parts from the supplied parts list.
2. Position and solder the connectors to the adapter board according to the board layout, checking alignment against the enclosure connector before completing the installation.
3. **Desolder the RTC battery holder**: its height interferes with the enclosure cover in this mounting configuration.
4. Inspect all solder joints and confirm the board and enclosure can close without mechanical interference.

The supplied parts list references approximately 9 A capability. This is dependent on exact connector specifications and operating conditions; it is not a guaranteed rating for every assembled connection.

### Option B — 2.54 mm male/female pin headers

1. Position the headers to match the board layout and verify their mating alignment.
2. Remove/cut the middle pin as required to match the adapter board layout.
3. Solder and inspect the joints, then confirm the mating parts seat correctly.
4. The RTC battery holder does not need to be removed for this option.

The contacts are 0.64 mm. This option is not recommended above approximately 3 A per contact, subject to the actual connector specifications and operating conditions.

| | Straight Molex | 2.54 mm pin headers |
|---|---|---|
| Role | Preferred professional option | Lower-cost alternative |
| Contacts | Larger contacts | 0.64 mm |
| Mechanical stability | Excellent | Adequate when correctly installed |
| Current reference | Approximately 9 A, dependent on exact part and conditions | Not recommended above approximately 3 A per contact; verify specifications |
| RTC battery holder | Must be desoldered for cover clearance | Can remain installed |
| Other preparation | Higher cost | Remove/cut the middle pin to match the board layout |

## 3. Install the uaEFI board

1. Align the uaEFI board with the adapter PCB and enclosure without forcing the connectors.
2. Check that the selected mounting connectors engage evenly and that no component contacts the enclosure or cover.
3. Secure the boards using suitable fasteners for the actual assembly. Fastener sizes and torque values are not specified in the supplied materials.

## 4. Add USB access if required

The original uaEFI USB connector does not fit physically inside the enclosure.

1. Use a short USB cable.
2. Solder it directly to the USB pins on the PCB.
3. Route it through the side of the enclosure.
4. Verify the USB wiring against the uaEFI board documentation, inspect for shorts, and protect the cable from chafing or strain.

USB pin assignments, cable colors, enclosure opening dimensions, and strain-relief hardware are not specified here; verify each against the actual parts.

## 5. Route ETB connections if required

For Electronic Throttle Body installations, an additional cable must exit the enclosure to provide the required connections. The specific ETB pin assignments and external connector are not included in the supplied material. Verify them against the uaEFI documentation and the actual V2.1 board before wiring.

## 6. Final inspection

1. Check connector alignment, board clearance, and cover fit.
2. Inspect solder joints, exposed conductors, and all cable exits.
3. Verify intended signal paths against the [electrical connection notes](electrical-connections.md) and the [V2.3 wiring schematic](../assets/diagrams/56Pin_wiring_schematic_V2.3.pdf).
4. Confirm the application does not depend on INJ5 or IGN5 at the main 56-pin connector.
5. Do not apply power until all wiring has been independently checked.
