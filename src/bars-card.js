import { html, css, nothing } from "lit";
import { baseStyles, fmt } from "./base.js";
import { EsphomeEvseSimpleCard, MODES, CP } from "./simple-card.js";
import { C, cbar, tileStyles } from "./tile.js";

// custom:esphome-evse-bars-card
//   One EVSE as a compact tile, drawn like the Kulike Home page's phone layout: a dot + title header
//   with the charger's kW, a Charger row (vehicle state, pill bar, kW), a "Limited by" row (what keeps
//   the current from going higher, when the EVSE has a <prefix>_limit sensor), Added today (cost and
//   kWh), Stop / Normal / Fast, and the status line as the footer.
//   Options: those of custom:esphome-evse-simple-card (prefix, title, show_status, show_vehicle,
//   show_buttons, power_max_kw, battery_max_kw), plus show_battery (default false): the house-battery
//   bar inside this card. With several EVSEs, show it once with custom:esphome-evse-battery-card.
//
//   sensor.<prefix>_limit: state "Limited by: Surplus energy", attributes label / reason / detail
//   ("Limited by" / "Surplus energy" / "Battery held near -1 kW, now -0.6 kW"). Without the attributes
//   the state is shown as it is.

// Footer colour from the status line: charging green, paused amber, stopped / no vehicle muted.
function statusColor(s) {
  if (!s) return C.muted;
  if (/Paused|lockout|offline|Error/i.test(s)) return C.amber;
  if (/Charging/i.test(s)) return C.green;
  if (/Ready/i.test(s)) return "var(--primary-text-color)";
  return C.muted;
}

// Colour of the limit's reason: paused / offline amber, stopped muted, otherwise the charger colour.
function limitColor(label) {
  if (/Paused|Offline/i.test(label)) return C.amber;
  if (/Stopped|Waiting/i.test(label)) return C.muted;
  return C.ev;
}

class EsphomeEvseBarsCard extends EsphomeEvseSimpleCard {
  setConfig(config) {
    super.setConfig({ show_battery: false, ...config });
  }

  watched() {
    return [...super.watched(), "limit"];
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    if (!this.has("power") && !this.has("number:charger_mode")) {
      return html`<ha-card><div class="box dim" style="padding:14px">No EVSE entities found for prefix <b>${this.prefix}</b>.</div></ha-card>`;
    }
    const cfg = this._config;
    const mode = Math.round(this.num("number:charger_mode") ?? -1);
    const status = this.str("state_text_sensor_output");
    const cpText = this.str("cp_state");
    const cp = cpText ? (CP[cpText] ?? { text: cpText }) : undefined;

    const power = Math.max(0, this.numIn("power", "kW") ?? 0);
    const hasPower = this.has("power");
    const pFrac = Math.min(1, power / cfg.power_max_kw);
    const charging = power >= 0.05;

    const kwh = this.numIn("daily_energy", "kWh");
    const cost = this.num("daily_cost");
    const pct = this.num("daily_percent");
    const costUnit = (this.unit("daily_cost") || "USD").replace("USD", "$");
    // "$1.26" for dollars, "1.26 EUR" for anything else
    const costText = cost === undefined ? "" : costUnit === "$" ? `$${fmt(this.hass, cost, 2)}` : `${fmt(this.hass, cost, 2)} ${costUnit}`;

    const lim = this.stateObj("limit");
    const limState = this.str("limit");
    const limLabel = lim?.attributes.label ?? (limState?.includes(": ") ? limState.split(": ")[0] : "Limited by");
    const limReason = lim?.attributes.reason ?? (limState?.includes(": ") ? limState.split(": ").slice(1).join(": ") : limState);
    const limDetail = lim?.attributes.detail ?? "";

    return html`
      <ha-card>
        <div class="box">
          <div class="head clickable" @click=${() => this.moreInfo("power")}>
            <span class="dot" style="background:${C.ev}"></span>
            <span class="title">${cfg.title ?? "Car charger"}</span>
            <span class="hval num" style="color:${C.ev}">${hasPower ? fmt(this.hass, power, 1) : "–"} kW</span>
          </div>

          <div class="sec clickable" @click=${() => this.moreInfo("power")}>
            <div class="name"><ha-icon icon="mdi:ev-station" style="color:${C.ev}"></ha-icon><b>Charger</b>
              ${cfg.show_vehicle && cp ? html`<span class="sub">${cp.text}</span>` : ""}</div>
            <div class="barrow">
              <div class="track" style="--c:${C.ev}">
                ${pFrac > 0.002 ? html`<div class="fill ${charging ? "chev" : ""}" style="width:max(14px, ${(pFrac * 100).toFixed(2)}%);background-color:${C.ev}"></div>` : ""}
                ${[0.25, 0.5, 0.75].map((t) => html`<i class="tick" style="left:${t * 100}%"></i>`)}
              </div>
              <span class="val num" style="color:${C.ev}">${hasPower ? fmt(this.hass, power, 2) : "–"}<span class="u">kW</span></span>
            </div>
          </div>

          ${limState
            ? html`<div class="sec clickable limit" @click=${() => this.moreInfo("limit")}>
                <div class="name"><ha-icon icon="mdi:speedometer" style="color:${limitColor(limLabel)}"></ha-icon><b>${limLabel}</b>
                  <span class="reason" style="color:${limitColor(limLabel)}">${limReason}</span></div>
                ${limDetail ? html`<div class="detail">${limDetail}</div>` : ""}
              </div>`
            : ""}

          ${cfg.show_battery ? this._batteryRow() : ""}

          <div class="sec clickable today" @click=${() => this.moreInfo("daily_energy")}>
            <div class="name"><ha-icon icon="mdi:calendar-today" style="color:${C.ev}"></ha-icon><b>Added today</b>
              ${pct !== undefined ? html`<span class="sub">${fmt(this.hass, pct, 1)} % of the car</span>` : ""}</div>
            <span class="vals">
              ${costText ? html`<span class="val num cost">${costText}</span>` : ""}
              <span class="val num" style="color:${C.ev}">${fmt(this.hass, kwh, 2)}<span class="u">kWh</span></span>
            </span>
          </div>

          ${cfg.show_buttons
            ? html`<div class="sec modes">
                ${MODES.map(
                  (m) => html`<button class=${mode === m.mode ? "active" : ""} style="--c:${m.color}" @click=${() => this._press(m.key)} title=${m.label}>
                    <ha-icon icon=${m.icon}></ha-icon><span>${m.label}</span>
                  </button>`
                )}
              </div>`
            : ""}

          ${cfg.show_status && status
            ? html`<div class="foot clickable" style="color:${statusColor(status)}" @click=${() => this.moreInfo("state_text_sensor_output")}>${status}</div>`
            : ""}
        </div>
      </ha-card>
    `;
  }

  _batteryRow() {
    const batt = this.numIn("ha_battery_power", "kW") ?? this.numIn("ha_battery_power_filtered", "kW");
    const frac = batt === undefined ? 0 : Math.max(-1, Math.min(1, batt / this._config.battery_max_kw));
    const col = (batt ?? 0) >= 0 ? C.green : C.red;
    const word = batt === undefined || Math.abs(batt) < 0.05 ? "idle" : batt > 0 ? "charging" : "discharging";
    return html`<div class="sec clickable" @click=${() => this.moreInfo("ha_battery_power")}>
      <div class="name"><ha-icon icon="mdi:home-battery-outline" style="color:${C.green}"></ha-icon><b>House battery</b><span class="sub">${word}</span></div>
      <div class="barrow">
        ${cbar(frac)}
        <span class="val num" style="color:${col}">${batt === undefined ? "–" : fmt(this.hass, batt, 2)}<span class="u">kW</span></span>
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
      /* moving chevrons on the charger bar while the car draws power, like the Home battery bars */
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
        margin-bottom: 2px;
      }
      .reason {
        font-weight: 600;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .detail {
        font-size: 13px;
        color: var(--secondary-text-color);
        padding-left: 26px;
        line-height: 1.35;
      }
      .today {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .today .name {
        margin: 0;
        min-width: 0;
      }
      .today .vals {
        display: flex;
        align-items: baseline;
        gap: 14px;
        flex: none;
      }
      .today .val {
        min-width: 0;
      }
      .today .cost {
        color: var(--primary-text-color);
      }
      .modes {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;
        padding: 10px 14px;
      }
      button {
        font: inherit;
        font-size: 15px;
        font-weight: 500;
        color: var(--primary-text-color);
        border: 1px solid var(--divider-color, #444);
        cursor: pointer;
        border-radius: 10px;
        background: rgba(127, 127, 127, 0.1);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 9px 0;
        transition: background 0.2s ease;
      }
      button ha-icon {
        --mdc-icon-size: 20px;
        color: var(--c);
      }
      button:hover {
        background: rgba(127, 127, 127, 0.2);
      }
      button.active {
        background: var(--c);
        border-color: var(--c);
        color: #111;
      }
      button.active ha-icon {
        color: #111;
      }
      .foot {
        border-top: 1px solid color-mix(in srgb, var(--divider-color, #444) 60%, transparent);
        text-align: center;
        font-size: 17px;
        font-weight: 600;
        padding: 10px 14px 12px;
      }
    `,
  ];
}

if (!customElements.get("esphome-evse-bars-card")) customElements.define("esphome-evse-bars-card", EsphomeEvseBarsCard);
