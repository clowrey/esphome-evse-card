import { html, css, nothing } from "lit";
import { EvseBase, baseStyles, fmt } from "./base.js";
import { C, cbar, tileStyles } from "./tile.js";

// custom:esphome-evse-battery-card
//   The house battery the Normal / Fast controllers steer by, as one tile in the bars card's style:
//   a centre-zero bar (red to the left while discharging, green to the right while charging) and the
//   kW, with the SOC in the header when soc_entity is given. Put it once above several EVSE bars cards
//   (custom:esphome-evse-bars-card, which leaves this bar out by default).
//
//   prefix: evse_0            reads sensor.<prefix>_ha_battery_power (kW, positive = charging)
//   entity:                   or any battery power sensor, positive = charging (overrides prefix)
//   soc_entity:               optional battery SOC sensor, shown in the header
//   title: House battery
//   subtitle:                 optional muted text after the row name, e.g. "Inverter 0"
//   battery_max_kw: 10        bar full scale each way

class EsphomeEvseBatteryCard extends EvseBase {
  static getStubConfig() {
    return { prefix: "evse_0" };
  }

  setConfig(config) {
    super.setConfig({ title: "House battery", battery_max_kw: 10, ...config });
  }

  watched() {
    return [this._powerKey(), ...(this._config.soc_entity ? [this._config.soc_entity] : [])];
  }

  _powerKey() {
    return this._config.entity ?? "ha_battery_power";
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    const cfg = this._config;
    const key = this._powerKey();
    if (!this.has(key)) {
      return html`<ha-card><div class="box dim" style="padding:14px">No battery power sensor <b>${this.eid(key)}</b>.</div></ha-card>`;
    }
    const batt = this.numIn(key, "kW");
    const frac = batt === undefined ? 0 : Math.max(-1, Math.min(1, batt / cfg.battery_max_kw));
    const col = batt === undefined || Math.abs(batt) < 0.05 ? C.muted : batt > 0 ? C.green : C.red;
    const word = batt === undefined ? "" : Math.abs(batt) < 0.05 ? "idle" : batt > 0 ? "charging" : "discharging";
    const soc = cfg.soc_entity ? parseFloat(this.hass.states[cfg.soc_entity]?.state) : NaN;

    return html`
      <ha-card>
        <div class="box">
          <div class="head clickable" @click=${() => (cfg.soc_entity ? this.moreInfo(cfg.soc_entity) : this.moreInfo(key))}>
            <span class="dot" style="background:${C.green}"></span>
            <span class="title">${cfg.title}</span>
            ${Number.isFinite(soc)
              ? html`<span class="hval num" style="color:${C.green}">${fmt(this.hass, soc, 0)}<span class="u">%</span></span>`
              : html`<span class="hval num" style="color:${col}">${fmt(this.hass, batt, 1)} kW</span>`}
          </div>
          <div class="sec clickable" @click=${() => this.moreInfo(key)}>
            <div class="name"><ha-icon icon="mdi:home-battery-outline" style="color:${C.green}"></ha-icon><b>${word ? word[0].toUpperCase() + word.slice(1) : "Battery"}</b>
              ${cfg.subtitle ? html`<span class="sub">${cfg.subtitle}</span>` : ""}</div>
            <div class="barrow">
              ${cbar(frac)}
              <span class="val num" style="color:${col}">${batt === undefined ? "–" : fmt(this.hass, batt, 2)}<span class="u">kW</span></span>
            </div>
            <div class="scale"><span>−${fmt(this.hass, cfg.battery_max_kw, 0)}</span><span>0</span><span>+${fmt(this.hass, cfg.battery_max_kw, 0)}</span></div>
          </div>
        </div>
      </ha-card>
    `;
  }

  getCardSize() {
    return 2;
  }

  static styles = [
    baseStyles,
    tileStyles,
    css`
      .scale {
        display: flex;
        justify-content: space-between;
        font-size: 13px;
        color: var(--secondary-text-color);
        margin: 3px 84px 0 0;
        font-variant-numeric: tabular-nums;
      }
    `,
  ];
}

if (!customElements.get("esphome-evse-battery-card")) customElements.define("esphome-evse-battery-card", EsphomeEvseBatteryCard);
