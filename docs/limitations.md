# Known limitations

Review these limitations before building or using the enclosure adaptation.

## Electrical

- Adapter PCB revision V2.1 does **not** route **INJ5** or **IGN5** to the main 56-pin enclosure connector. Applications requiring either output through that connector are not supported by this configuration.
- An Electronic Throttle Body (ETB) requires an additional cable to exit the enclosure. The required ETB pin mapping and external connector are not specified in the supplied project materials; verify them against the actual board and applicable uaEFI documentation.
- The supplied V2.3 wiring schematic defines the main connector orientation, pin numbers, and labels. It does not verify every internal pad-to-signal relationship.
- The original USB connector does not fit inside the enclosure. USB access requires a short cable soldered directly to the PCB USB pins and routed through the enclosure side.

## Connector and current considerations

- Straight Molex connectors are the preferred professional option. The supplied parts list references approximately 9 A capability, depending on the exact connector specification and operating conditions.
- The 2.54 mm header alternative uses 0.64 mm contacts and is not recommended above approximately 3 A per contact, subject to the actual connector specifications.
- These values are not guaranteed ratings for every connector, PCB, or completed assembly. Check the exact part data sheet, contact count, thermal environment, and wiring before selecting a current path.

## Mechanical and environmental scope

- With the Molex mounting approach, the RTC battery holder must be desoldered because its height interferes with the enclosure cover.
- With the 2.54 mm pin-header approach, a middle pin must be removed/cut to match the board layout; the RTC battery holder does not need to be removed.
- Enclosure dimensions, machining tolerances, material specifications, and an ingress-protection rating are not supplied. Confirm the fit and cable openings using the physical parts.
- No automotive environmental, EMC, thermal, vibration, or regulatory certification is claimed.

## Design and distribution

- Gerber and other manufacturing files are not in the public repository. They are distributed separately through Payhip.
- The adapter design files are not currently released under an open-source license; reproduction or redistribution requires the author's permission.
- This is an independent community project, not an official RusEFI product.
