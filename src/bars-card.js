import { html, css, nothing } from "lit";
import { baseStyles, fmt } from "./base.js";
import { EsphomeEvseSimpleCard, MODES, CP } from "./simple-card.js";

// custom:esphome-evse-bars-card
//   The simple card's information as one compact tile with linear bars, drawn like the Kulike
//   Home page's phone layout (kulike-flow23-card, narrow): a dot + title header with the charger's
//   kW, rows of icon + bold name + muted detail over a full-width pill bar with a coloured value,
//   a centre-zero battery bar, Stop / Normal / Fast, and the firmware's status line as the footer.
//   Same options as custom:esphome-evse-simple-card (prefix, title, show_status, show_vehicle,
//   show_buttons, power_max_kw, battery_max_kw) and the same entities.

const C = { ev: "#26a69a", red: "#db4437", green: "#43a047", amber: "#ffa600", muted: "var(--secondary-text-color)" };

// Footer colour from the status line: charging green, paused amber, stopped / no vehicle muted.
function statusColor(s) {
  if (!s) return C.muted;
  if (/Paused|lockout|offline|Error/i.test(s)) return C.amber;
  if (/Charging/i.test(s)) return C.green;
  if (/Ready/i.test(s)) return "var(--primary-text-color)";
  return C.muted;
}

class EsphomeEvseBarsCard extends EsphomeEvseSimpleCard {
  render() {
    if (!this.hass || !this._config) return nothing;
    if (!this.has("power") && !this.has("number:charger_mode")) {
      return html`<ha-card><div class="box dim" style="padding:12px">No EVSE entities found for prefix <b>${this.prefix}</b>.</div></ha-card>`;
    }
    const cfg = this._config;
    const mode = Math.round(this.num("number:charger_mode") ?? -1);
    const status = this.str("state_text_sensor_output");
    const cpText = this.str("cp_state");
    const cp = cpText ? (CP[cpText] ?? { text: cpText }) : undefined;

    const power = Math.max(0, this.numIn("power", "kW") ?? 0);
    const hasPower = this.has("power");
    const batt = this.numIn("ha_battery_power", "kW") ?? this.numIn("ha_battery_power_filtered", "kW");
    const kwh = this.numIn("daily_energy", "kWh");
    const cost = this.num("daily_cost");
    const pct = this.num("daily_percent");
    const costUnit = (this.unit("daily_cost") || "USD").replace("USD", "$");
    const pMax = cfg.power_max_kw;
    const bMax = cfg.battery_max_kw;

    const pFrac = Math.min(1, power / pMax);
    const charging = power >= 0.05;
    const bFrac = batt === undefined ? 0 : Math.max(-1, Math.min(1, batt / bMax));
    const bCol = (batt ?? 0) >= 0 ? C.green : C.red;
    const bWord = batt === undefined || Math.abs(batt) < 0.05 ? "idle" : batt > 0 ? "charging" : "discharging";
    const today = pct !== undefined ? `${fmt(this.hass, pct, 1)} % of the car` : "";
    // "$1.26" for dollars, "1.26 EUR" for anything else
    const costText = cost === undefined ? "" : costUnit === "$" ? `$${fmt(this.hass, cost, 2)}` : `${fmt(this.hass, cost, 2)} ${costUnit}`;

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
                ${pFrac > 0.002 ? html`<div class="fill ${charging ? "chev right" : ""}" style="width:max(14px, ${(pFrac * 100).toFixed(2)}%);background-color:${C.ev}"></div>` : ""}
                ${[0.25, 0.5, 0.75].map((t) => html`<i class="tick" style="left:${t * 100}%"></i>`)}
              </div>
              <span class="val num" style="color:${C.ev}">${hasPower ? fmt(this.hass, power, 2) : "–"}<span class="u">kW</span></span>
            </div>
          </div>

          <div class="sec clickable" @click=${() => this.moreInfo("ha_battery_power")}>
            <div class="name"><ha-icon icon="mdi:home-battery-outline" style="color:${C.green}"></ha-icon><b>House battery</b><span class="sub">${bWord}</span></div>
            <div class="barrow">
              <div class="track cbar">
                <i class="half l"></i><i class="half r"></i>
                ${Math.abs(bFrac) > 0.002
                  ? html`<div class="fill sq" style="left:${(50 + Math.min(0, bFrac) * 50).toFixed(2)}%;width:${(Math.abs(bFrac) * 50).toFixed(2)}%;min-width:3px;background:${bCol}"></div>`
                  : ""}
                <i class="zero"></i>
              </div>
              <span class="val num" style="color:${bCol}">${batt === undefined ? "–" : fmt(this.hass, batt, 2)}<span class="u">kW</span></span>
            </div>
          </div>

          <div class="sec clickable today" @click=${() => this.moreInfo("daily_energy")}>
            <div class="name"><ha-icon icon="mdi:calendar-today" style="color:${C.ev}"></ha-icon><b>Added today</b>${today ? html`<span class="sub">${today}</span>` : ""}</div>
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

  getCardSize() {
    return 4;
  }

  static styles = [
    baseStyles,
    css`
      ha-card {
        padding: 8px;
      }
      .box {
        background: color-mix(in srgb, var(--secondary-background-color, #222) 55%, transparent);
        border: 1px solid var(--divider-color, #444);
        border-radius: 12px;
        overflow: hidden;
      }
      .clickable {
        border-radius: 0;
      }
      .head {
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 9px 11px;
      }
      .dot {
        width: 11px;
        height: 11px;
        border-radius: 50%;
        flex: none;
      }
      .title {
        font-size: 16px;
        font-weight: 500;
        flex: 1;
      }
      .hval {
        font-size: 18px;
        font-weight: 700;
      }
      .sec {
        border-top: 1px solid color-mix(in srgb, var(--divider-color, #444) 60%, transparent);
        padding: 7px 11px 8px;
      }
      .name {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        margin-bottom: 4px;
        white-space: nowrap;
        overflow: hidden;
      }
      .name ha-icon {
        --mdc-icon-size: 15px;
        flex: none;
      }
      .name b {
        font-weight: 700;
      }
      .sub {
        color: var(--secondary-text-color);
        font-size: 12px;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .barrow {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .track {
        position: relative;
        flex: 1;
        height: 12px;
        border-radius: 6px;
        background: color-mix(in srgb, var(--c) 20%, transparent);
        overflow: hidden;
      }
      .fill {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        border-radius: 6px;
        transition: width 0.8s ease;
      }
      .fill.sq {
        border-radius: 0;
      }
      .tick {
        position: absolute;
        top: -1px;
        bottom: -1px;
        width: 2.5px;
        margin-left: -1.25px;
        background: var(--card-background-color, #1c1c1c);
      }
      .cbar .half {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 50%;
        opacity: 0.2;
      }
      .cbar .half.l {
        left: 0;
        background: #db4437;
      }
      .cbar .half.r {
        right: 0;
        background: #43a047;
      }
      .cbar {
        overflow: hidden;
        background: none;
      }
      .zero {
        position: absolute;
        left: 50%;
        top: 0;
        bottom: 0;
        width: 2px;
        margin-left: -1px;
        background: var(--primary-text-color);
        opacity: 0.7;
      }
      /* moving chevrons on the charger bar while the car draws power, like the Home battery bars */
      .chev.right {
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='12'%3E%3Cpath d='M6 2.5 L10 6 L6 9.5' fill='none' stroke='white' stroke-opacity='.75' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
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
      .val {
        min-width: 64px;
        text-align: right;
        font-size: 16px;
        font-weight: 700;
      }
      .u {
        font-size: 11px;
        font-weight: 400;
        color: var(--secondary-text-color);
        margin-left: 3px;
      }
      .today {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .today .vals {
        display: flex;
        align-items: baseline;
        gap: 12px;
        flex: none;
      }
      .today .cost {
        min-width: 0;
        color: var(--primary-text-color);
      }
      .today .name {
        margin: 0;
      }
      .modes {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;
        padding: 8px 11px;
      }
      button {
        font: inherit;
        font-size: 13px;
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
        padding: 7px 0;
        transition: background 0.2s ease;
      }
      button ha-icon {
        --mdc-icon-size: 18px;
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
        font-size: 15px;
        font-weight: 600;
        padding: 9px 11px 10px;
      }
    `,
  ];
}

if (!customElements.get("esphome-evse-bars-card")) customElements.define("esphome-evse-bars-card", EsphomeEvseBarsCard);
