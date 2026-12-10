# Electrical connections

## Main 56-pin connector

Use the [V2.3 wiring schematic](../assets/diagrams/56Pin_wiring_schematic_V2.3.pdf) as the authoritative reference for connector orientation, pin numbers, and signal labels. The latch is shown at the top. Do not infer connector assignments from photographs or from the internal adapter pads.

### Main connector limitations

On adapter PCB revision V2.1, **INJ5 and IGN5 are not routed to the main 56-pin enclosure connector**.

The documented intended configuration is for applications that do not require these outputs, including typical 4-cylinder and 8-cylinder installations. Do not claim or assume compatibility through the main connector for an application that requires INJ5 or IGN5.

The V2.3 wiring schematic shows the main connector's documented signal assignments. It does not, by itself, establish the mapping from every internal adapter pad to an ECU signal.

## Additional signals available internally

The following signals are available on the adapter PCB:

- CANH
- CANL
- C9 – Button3
- GNDA
- DC1+
- DC1
- DC2+
- DC2

For an Electronic Throttle Body (ETB), an additional cable must exit the enclosure to provide the required connections. The supplied information does not specify the ETB cable pinout or the exact external connector; verify these connections against the uaEFI documentation and the actual V2.1 board before wiring. Do not assign connector pin numbers by assumption.

## USB modification

The original uaEFI USB connector does not physically fit inside the enclosure. To provide USB access, solder a short USB cable directly to the USB pins on the PCB and route it through the side of the enclosure.

The cable wiring and strain relief are not specified in the supplied project materials. Verify USB polarity and continuity against the uaEFI board documentation before connecting a host.

## Verification before power-up

1. Confirm the V2.1 board revision and the connector orientation against the V2.3 wiring schematic.
2. Verify each intended connection at the board and enclosure side; do not rely on an unlabeled wire or a photograph.
3. Check that INJ5 and IGN5 are not expected at the main connector in the target application.
4. For ETB or USB wiring, verify the specific board pads and cable assignments using the relevant uaEFI documentation.
5. Inspect for solder bridges, shorts, loose strands, and cable damage before applying power.

See the [assembly guide](assembly.md) for mechanical and cable-routing notes.
