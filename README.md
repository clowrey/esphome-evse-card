# ESPHome EVSE Card

Two Home Assistant cards for the [ESPHome EVSE](https://github.com/clowrey/esphome-evse), in one
install. Use either, or both on different dashboards.

| `custom:esphome-evse-card` (Advanced) | `custom:esphome-evse-simple-card` (Simple) |
| --- | --- |
| What the house battery, the charger and the car are doing, what the Normal/Fast controller is holding and how far off it is, the controls, the last event and the last 24 hours. | The status line, Stop / Normal / Fast, and the horseshoe gauge: charger power on the outer ring, house-battery power on the inner centre-zero ring, today's energy inside. |
| ![Advanced card](https://raw.githubusercontent.com/clowrey/esphome-evse-card/main/docs/evse-card.png) | ![Simple card](https://raw.githubusercontent.com/clowrey/esphome-evse-card/main/docs/evse-simple-card.png) |

```yaml
type: custom:esphome-evse-card
prefix: evse_0
```

```yaml
type: custom:esphome-evse-simple-card
prefix: evse_0
```

## The Simple card

- **Status** from the firmware: "Fast Charging 18A", "Normal Ready 12A - Vehicle connected",
  "Normal - No vehicle", "Fast Paused - Wait for PV surplus", … (`show_status: false` hides it).
- **Vehicle chip** from the control pilot, in every mode including Stopped: grey "No vehicle",
  blue "Vehicle connected" (plugged in, not drawing), green "Charging" (`show_vehicle: false`).
- **Stop / Normal / Fast** in red, green and amber, the active one filled (`show_buttons: false`).
- **Gauge**: outer ring charger power 0–11 kW, green → amber (3.6) → orange (7.2) → red (11);
  inner ring house-battery power from the top, green to the right while it charges, red to the
  left while it discharges, ±10 kW full scale. Inside: NET battery kW, the charger's kW, and
  ADDED TODAY as kWh, cost and percent of the car's battery. `power_max_kw` and `battery_max_kw`
  change the scales.

It is drawn in SVG, so it needs no gauge card from HACS, and it is about the size of the stacked
status + buttons + horseshoe cards it replaces.

## The Bars card

`custom:esphome-evse-bars-card` shows one EVSE as a compact tile in the style of the Kulike Home
page's phone layout (rows with a small drawing, name and note, pill bars with the value at the end,
a footer total; nothing under 13 px; see `src/tile.js`):

- **Car charger**: a small car (it glows and its bolt pulses while charging), the vehicle state and
  mode, a bar of the offered amps (tick at the 6 A minimum; "Off" while stopped or paused) and a bar
  of the charger's kW (moving chevrons while it charges). Amps come from
  `number.<prefix>_current_setpoint`, or `input_number.<prefix>_offered_current`; `amps_max` (else the
  EVSE's max current limit, else 32) sets the scale.
- **Limited by**: what keeps the current from going higher, from `sensor.<prefix>_limit` when the
  EVSE has one (state "Limited by: Surplus energy", attributes `label`, `reason`, `detail`);
  otherwise the status line.
- **Stop / Normal / Fast** as outlined pills, the active one filled.
- **Footer**: today's kWh and cost, "added today".

`show_battery: true` puts the house-battery bar in this card too.

`custom:esphome-evse-battery-card` is the house battery drawn like a Home page battery row, for once
above several EVSE cards: a small battery filled to the SOC, what it is doing, an SOC bar (with
`soc_entity:`) and a centre-zero power bar (red to the left while discharging, green to the right
while charging, ±`battery_max_kw`). It reads `sensor.<prefix>_ha_battery_power`, or `entity:` (kW,
positive = charging); `title:` and `subtitle:` name it.

```yaml
type: custom:esphome-evse-battery-card
prefix: evse_0
soc_entity: sensor.house_battery_soc
```

```yaml
type: custom:esphome-evse-bars-card
prefix: evse_0
```

## The Advanced card

- **Header**: the charger's mode (Stopped / Manual / Normal / Fast), the vehicle state from the
  control pilot (No vehicle / Vehicle connected / Charging / Pilot error), and a chip when the
  controller is running on its fallback battery input or has none. A banner across the top when
  charging is paused (house SOC, waiting for PV surplus), locked out on low battery voltage, or
  running without battery data.
- **Flow**: house battery → EVSE → car. The battery node shows its signed power (green/pink while
  it charges, teal while it discharges) and the lowest house SOC; the EVSE node the current offered
  to the car, the current actually drawn, the line voltage and the relay; the car node its power,
  what the pilot says, and today's energy as kWh, percent of the car's battery and cost. The
  EVSE → car link animates while the car charges, faster with more power; the battery → EVSE link
  only while that charge is being drawn from the battery (nothing ever flows towards the battery).
- **Controller** (Normal and Fast): "Normal holds the battery at −1.0 kW", a centre-zero bar of
  the filtered battery power with the target band drawn on it, and the plain-English verdict
  ("in the band", "0.7 kW of room to raise the car", "no vehicle to charge"); below it the offered
  current between 6 A and Max Current Limit, with the SOC cap when one is active and the
  controller's settle time. In Manual or Stopped a line says so instead.
- **Controls**: Stop / Normal / Fast (the firmware's buttons, so Normal and Fast change the
  profile exactly as the Home Assistant buttons do), and −/+ on the offered current (6 A to Max
  Current Limit). Hide them with `show_controls: false`.
- **Footer**: the last controller event with its age ("auto 18A -> 22A (-2.61 kW) · 4 min ago")
  and the PCB temperature.
- **Last 24 h**: car power as an area and house-battery power as a line from Home Assistant's
  5-minute statistics; hover for values, click for the full history. Hide with `show_chart: false`.

Everything is clickable through to the entity, the card follows the light and dark themes, and
it reflows: in a narrow column the flow runs top to bottom.

## Install

### With HACS

1. HACS → ⋮ → **Custom repositories** → add `https://github.com/clowrey/esphome-evse-card`, type
   **Dashboard**.
2. Search HACS for **ESPHome EVSE Card** and **Download** it. HACS adds the resource; reload the
   browser when it asks.

### Manually

Copy `dist/esphome-evse-card.js` to `/config/www/esphome-evse-card/` and add it under
**Settings → Dashboards → ⋮ → Resources** as `/local/esphome-evse-card/esphome-evse-card.js`,
type **JavaScript module**.

## Options

Both cards:

| Option | Default | |
| --- | --- | --- |
| `prefix` | `evse_0` | Start of the EVSE's entity ids (`sensor.evse_0_power`, `number.evse_0_current_setpoint`, …). The ESPHome device name with `-` as `_`. |
| `title` | Advanced: the device name; Simple: none | Title line. |

Advanced card:

| Option | Default | |
| --- | --- | --- |
| `soc_entities` | `[]` | House-battery state-of-charge sensors to show on the battery node; with several, the lowest is shown (the one the firmware stops charging on). |
| `show_controls` | `true` | Stop / Normal / Fast and the current stepper. |
| `show_chart` | `true` | The 24 h chart. |

Simple card:

| Option | Default | |
| --- | --- | --- |
| `show_status` | `true` | The firmware's status line. |
| `show_vehicle` | `true` | The plug chip (No vehicle / Vehicle connected / Charging). |
| `show_buttons` | `true` | Stop / Normal / Fast. |
| `power_max_kw` | `11` | Outer ring full scale. |
| `battery_max_kw` | `10` | Inner ring half scale (centre-zero). |

```yaml
type: custom:esphome-evse-card
prefix: evse_0
soc_entities:
  - sensor.sunsynk_battery_soc
  - sensor.sunsynk_battery_2_soc
```

The card needs the entities the `refactor-charge-control` firmware (or later) publishes: `Battery
Power Source`, `HA Battery Power`, `Active Target`, `Charge Control Deadband` and `Event Flag`
alongside the usual power, current, voltage, daily energy, CP state and mode entities. It leaves
out anything the firmware doesn't have rather than showing "unknown". The chart needs the
`Power` and `HA Battery Power Filtered` sensors to have `state_class: measurement`, which the
firmware sets.

## Development

```
npm install
npm run build        # dist/esphome-evse-card.js
npm run watch
```

Lit for the element, esbuild for the bundle, no other dependencies. The card re-renders only when
one of the entities it shows changes. To release: bump `version` in `package.json`, `npm run build`,
commit `dist/`, tag `vX.Y.Z` and publish a GitHub release; HACS picks up releases.

## License

MIT.
