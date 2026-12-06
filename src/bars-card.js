import { html, css, nothing } from "lit";
import { baseStyles, fmt } from "./base.js";
import { EsphomeEvseSimpleCard, MODES, CP } from "./simple-card.js";
import { C, hbar, cbar, carIcon, batteryIcon, gaugeIcon, tileStyles } from "./tile.js";

// custom:esphome-evse-bars-card
//   One EVSE as a compact tile in the style of the Kulike Home page's phone layout (see tile.js):
//     Car charger row: an animated car, the vehicle state and mode, a bar of the offered amps (tick at
//       the 6 A minimum) and a bar of the charger's kW (chevrons while it charges);
//     Limited by: what keeps the current from going higher, from sensor.<prefix>_limit (state
//       "Limited by: Surplus energy", attributes label / reason / detail); without it, the status line;
//     Stop / Normal / Fast as outlined pills;
//     footer: today's kWh and cost on the left, "added today" on the right.
//   Options: prefix, title (default "Car charger"), show_vehicle, show_buttons, power_max_kw (10),
//   amps_max (the EVSE's max current limit, else 32), show_battery (false; the house battery bar in
//   this card; with several EVSEs use custom:esphome-evse-battery-card once instead), battery_max_kw.
//   Offered amps: number.<prefix>_current_setpoint (ESPHome EVSE) or input_number.<prefix>_offered_current.

const FLOOR_A = 6;

// Colour of the limit's reason: paused / offline amber, stopped / waiting muted, otherwise the charger colour.
function limitColor(label) {
  if (/Paused|Offline/i.test(label)) return C.amber;
  if (/Stopped|Waiting/i.test(label)) return C.muted;
  return C.ev;
}

class EsphomeEvseBarsCard extends EsphomeEvseSimpleCard {
  setConfig(config) {
    super.setConfig({ show_battery: false, power_max_kw: 10, ...config });
  }

  watched() {
    return [...super.watched(), "limit", "number:current_setpoint", "input_number:offered_current", "number:max_current_limit"];
  }

  _ampsKey() {
    return this.has("number:current_setpoint") ? "number:current_setpoint" : "input_number:offered_current";
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    if (!this.has("power") && !this.has("number:charger_mode")) {
      return html`<ha-card><div class="box" style="padding:14px">No EVSE entities found for prefix <b>${this.prefix}</b>.</div></ha-card>`;
    }
    const cfg = this._config;
    const mode = Math.round(this.num("number:charger_mode") ?? -1);
    const modeName = MODES.find((m) => m.mode === mode)?.label;
    const status = this.str("state_text_sensor_output") ?? "";
    const cpText = this.str("cp_state");
    const cp = cpText ? (CP[cpText] ?? { text: cpText }) : undefined;

    const power = Math.max(0, this.numIn("power", "kW") ?? 0);
    const hasPower = this.has("power");
    const charging = cpText === "EV Charging" || power >= 0.05;
    const carState = charging ? "charging" : cpText === "EV Connected" ? "connected" : /Error|Vent/.test(cpText ?? "") ? "fault" : "idle";

    // the amps the charger offers; "off" while stopped or paused (the EVSE is disabled then)
    const off = mode === 0 || /Paused|Stopped|offline/i.test(status);
    const amps = this.num(this._ampsKey());
    const ampsMax = cfg.amps_max ?? this.num("number:max_current_limit") ?? 32;

    const kwh = this.numIn("daily_energy", "kWh");
    const cost = this.num("daily_cost");
    const pct = this.num("daily_percent");
    const costUnit = (this.unit("daily_cost") || "USD").replace("USD", "$");
    const costText = cost === undefined ? "" : costUnit === "$" ? `$${fmt(this.hass, cost, 2)}` : `${fmt(this.hass, cost, 2)} ${costUnit}`;

    const lim = this.stateObj("limit");
    const limState = this.str("limit");
    const limLabel = lim?.attributes.label ?? (limState?.includes(": ") ? limState.split(": ")[0] : "Status");
    const limReason = lim?.attributes.reason ?? (limState?.includes(": ") ? limState.split(": ").slice(1).join(": ") : limState ?? status);
    const limDetail = lim?.attributes.detail ?? "";
    const note = [cfg.show_vehicle && cp ? cp.text : "", modeName && mode !== 0 ? modeName : mode === 0 ? "Stopped" : ""].filter(Boolean).join(" · ");

    return html`
      <ha-card>
        <div class="box">
          <div class="sec clickable" @click=${() => this.moreInfo("power")}>
            <div class="name">${carIcon(carState, C.ev)}<span>${cfg.title ?? "Car charger"}</span><span class="sub">${note}</span></div>
            <div class="barrow" @click=${(e) => { e.stopPropagation(); this.moreInfo(this._ampsKey()); }}>
              ${hbar(off ? undefined : amps, ampsMax, C.ev, { ticks: [FLOOR_A] })}
              <span class="val num" style="color:${off ? C.muted : C.ev}">${off || amps === undefined ? "Off" : fmt(this.hass, amps, 0)}${off || amps === undefined ? "" : html`<span class="u"> A</span>`}</span>
            </div>
            <div class="barrow">
              ${hbar(power, cfg.power_max_kw, C.ev, { cls: charging && power >= 0.05 ? "chev" : "" })}
              <span class="val num" style="color:${C.ev}">${hasPower ? fmt(this.hass, power, 1) : "–"}<span class="u"> kW</span></span>
            </div>
          </div>

          ${limReason || limState
            ? html`<div class="sec clickable limit" @click=${() => this.moreInfo(limState ? "limit" : "state_text_sensor_output")}>
                <div class="name">${gaugeIcon(limitColor(limLabel))}<span>${limLabel}</span>
                  <span class="reason" style="color:${limitColor(limLabel)}">${limReason}</span></div>
                ${limDetail ? html`<div class="detail">${limDetail}</div>` : ""}
              </div>`
            : ""}

          ${cfg.show_battery ? this._batteryRow() : ""}

          ${cfg.show_buttons
            ? html`<div class="sec modes">
                ${MODES.map(
                  (m) => html`<button class=${mode === m.mode ? "active" : ""} style="--c:${m.color}" @click=${() => this._press(m.key)}>${m.label}</button>`
                )}
              </div>`
            : ""}

          <div class="foot clickable" @click=${() => this.moreInfo("daily_energy")}>
            <span class="total">${fmt(this.hass, kwh, 2)} kWh${costText ? html`<span class="cost"> · ${costText}</span>` : ""}</span>
            <span class="note">added today${pct !== undefined ? ` · ${fmt(this.hass, pct, 1)} %` : ""}</span>
          </div>
        </div>
      </ha-card>
    `;
  }

  _batteryRow() {
    const batt = this.numIn("ha_battery_power", "kW") ?? this.numIn("ha_battery_power_filtered", "kW");
    const frac = batt === undefined ? 0 : Math.max(-1, Math.min(1, batt / this._config.battery_max_kw));
    const col = batt === undefined || Math.abs(batt) < 0.05 ? C.muted : batt > 0 ? C.green : C.red;
    const word = batt === undefined || Math.abs(batt) < 0.05 ? "idle" : batt > 0 ? "charging" : "discharging";
    return html`<div class="sec clickable" @click=${() => this.moreInfo("ha_battery_power")}>
      <div class="name">${batteryIcon(100, C.green)}<span>House battery</span><span class="sub">${word}</span></div>
      <div class="barrow">
        ${cbar(frac)}
        <span class="val num" style="color:${col}">${batt === undefined ? "–" : fmt(this.hass, Math.abs(batt), 1)}<span class="u"> kW</span></span>
      </div>
    </div>`;
  }

  getCardSize() {
    return 5;
  }

  static styles = [
    baseStyles,
    tileStyles,
    css`
      /* moving chevrons on the kW bar while the car draws power, like the Home battery bars */
      .chev {
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='14'%3E%3Cpath d='M6 3 L10 7 L6 11' fill='none' stroke='white' stroke-opacity='.75' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
        background-repeat: repeat-x;
        animation: chevright 1s linear infinite;
      }
      @keyframes chevright {
        from {
          background-position: 0 0;
        }
        to {
          background-position: 16px 0;
        }
      }
      .limit .name {
        margin-bottom: 0;
      }
      .reason {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .detail {
        font-size: 13px;
        color: var(--secondary-text-color);
        line-height: 1.35;
        margin-top: 3px;
      }
      .foot .cost {
        color: var(--primary-text-color);
      }
      .modes {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
        padding: 12px 16px 12px 14px;
      }
      /* outlined pills like the Home page's flow labels: the active mode filled in its colour */
      button {
        font: inherit;
        font-size: 16px;
        font-weight: 700;
        color: var(--secondary-text-color);
        background: var(--card-background-color, #1c1c1c);
        border: 2px solid var(--divider-color, #444);
        border-radius: 18px;
        height: 36px;
        cursor: pointer;
        transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
      }
      button:hover {
        border-color: var(--c);
        color: var(--c);
      }
      button.active {
        background: var(--c);
        border-color: var(--c);
        color: #111;
      }
    `,
  ];
}

if (!customElements.get("esphome-evse-bars-card")) customElements.define("esphome-evse-bars-card", EsphomeEvseBarsCard);
