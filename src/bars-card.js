import { html, css } from "lit";
import { fmt } from "./base.js";
import { EsphomeEvseSimpleCard, POWER_STOPS } from "./simple-card.js";

// custom:esphome-evse-bars-card
//   The simple card with linear bars in place of the horseshoe, for a shorter card.
//   Same options as custom:esphome-evse-simple-card (prefix, title, show_status, show_vehicle,
//   show_buttons, power_max_kw, battery_max_kw) and the same entities.
//
//   Charger:  charger power, 0 to power_max_kw, coloured like the horseshoe's outer ring.
//   Battery:  house-battery power, centre zero, ±battery_max_kw: right (green) charging,
//             left (red) discharging, like the horseshoe's inner ring.
//   Added today: kWh, and cost and % when the EVSE has them.

class EsphomeEvseBarsCard extends EsphomeEvseSimpleCard {
  _gauge() {
    const power = Math.max(0, this.numIn("power", "kW") ?? 0);
    const hasPower = this.has("power");
    const batt = this.numIn("ha_battery_power", "kW") ?? this.numIn("ha_battery_power_filtered", "kW");
    const kwh = this.numIn("daily_energy", "kWh");
    const cost = this.num("daily_cost");
    const pct = this.num("daily_percent");
    const costUnit = (this.unit("daily_cost") || "USD").replace("USD", "$");
    const pMax = this._config.power_max_kw;
    const bMax = this._config.battery_max_kw;

    const pFrac = Math.min(1, power / pMax);
    const pColor = POWER_STOPS.reduce((c, [v, col]) => (power >= v ? col : c), POWER_STOPS[0][1]);
    const bFrac = batt === undefined ? 0 : Math.max(-1, Math.min(1, batt / bMax));
    const bColor = (batt ?? 0) > 0 ? "#31FF00" : "#FF1E1E";
    // centre-zero fill: from 50 % to the right when charging, to the left when discharging
    const bLeft = 50 + Math.min(0, bFrac) * 50;
    const bWidth = Math.abs(bFrac) * 50;
    const bWord = batt === undefined ? "" : batt > 0.005 ? "charging" : batt < -0.005 ? "discharging" : "idle";

    return html`
      <div class="bars">
        <div class="bar clickable" @click=${() => this.moreInfo("power")}>
          <div class="head">
            <span class="label">Charger</span>
            <span class="val num">${hasPower ? fmt(this.hass, power, 2) : "–"}<span class="u">kW</span></span>
          </div>
          <div class="track">
            ${pFrac > 0.002 ? html`<div class="fill" style="left:0;width:${(pFrac * 100).toFixed(2)}%;background:${pColor}"></div>` : ""}
          </div>
          <div class="scale"><span>0</span><span>${fmt(this.hass, pMax / 2, 0)}</span><span>${fmt(this.hass, pMax, 0)} kW</span></div>
        </div>
        <div class="bar clickable" @click=${() => this.moreInfo("ha_battery_power")}>
          <div class="head">
            <span class="label">Net battery <span class="word">${bWord}</span></span>
            <span class="val num">${batt === undefined ? "–" : fmt(this.hass, batt, 2)}<span class="u">kW</span></span>
          </div>
          <div class="track">
            ${bWidth > 0.1 ? html`<div class="fill" style="left:${bLeft.toFixed(2)}%;width:${bWidth.toFixed(2)}%;background:${bColor}"></div>` : ""}
            <div class="zero"></div>
          </div>
          <div class="scale"><span>−${fmt(this.hass, bMax, 0)}</span><span>0</span><span>+${fmt(this.hass, bMax, 0)} kW</span></div>
        </div>
        <div class="today clickable" @click=${() => this.moreInfo("daily_energy")}>
          <span class="label">Added today</span>
          <span class="vals num">
            <span>${fmt(this.hass, kwh, 2)}<span class="u">kWh</span></span>
            ${cost !== undefined ? html`<span>${fmt(this.hass, cost, 2)}<span class="u">${costUnit}</span></span>` : ""}
            ${pct !== undefined ? html`<span>${fmt(this.hass, pct, 1)}<span class="u">%</span></span>` : ""}
          </span>
        </div>
      </div>
    `;
  }

  getCardSize() {
    return 4;
  }

  static styles = [
    EsphomeEvseSimpleCard.styles,
    css`
      .wrap {
        padding: 10px 14px 12px;
      }
      .status {
        padding: 6px 8px 4px;
        margin-bottom: 2px;
      }
      .vehicle {
        margin-bottom: 8px;
      }
      button {
        flex-direction: row;
        justify-content: center;
        gap: 6px;
        padding: 9px 0;
      }
      button ha-icon {
        --mdc-icon-size: 20px;
      }
      .bars {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .bar {
        padding: 4px 6px;
      }
      .head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        margin-bottom: 4px;
      }
      .head .word {
        text-transform: none;
        letter-spacing: 0;
        opacity: 0.8;
      }
      .val {
        font-size: 20px;
        font-weight: 500;
        line-height: 1;
      }
      .u {
        font-size: 0.6em;
        color: var(--ev-muted);
        margin-left: 3px;
        font-weight: 400;
      }
      .track {
        position: relative;
        height: 12px;
        border-radius: 6px;
        background: var(--ev-track);
        overflow: hidden;
      }
      .fill {
        position: absolute;
        top: 0;
        bottom: 0;
        transition: left 0.6s ease, width 0.6s ease;
      }
      .zero {
        position: absolute;
        left: 50%;
        top: 0;
        bottom: 0;
        width: 2px;
        margin-left: -1px;
        background: var(--ev-muted);
        opacity: 0.7;
      }
      .scale {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        color: var(--ev-muted);
        margin-top: 2px;
        font-variant-numeric: tabular-nums;
      }
      .today {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        padding: 6px 6px 2px;
      }
      .today .vals {
        display: flex;
        gap: 14px;
        font-size: 16px;
      }
    `,
  ];
}

if (!customElements.get("esphome-evse-bars-card")) customElements.define("esphome-evse-bars-card", EsphomeEvseBarsCard);
