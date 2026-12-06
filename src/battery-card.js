import { html, nothing } from "lit";
import { EvseBase, baseStyles, fmt } from "./base.js";
import { C, hbar, cbar, batteryIcon, tileStyles } from "./tile.js";

// custom:esphome-evse-battery-card
//   The house battery the Normal / Fast controllers steer by, drawn like a battery row on the Kulike
//   Home page's phone layout (see tile.js): a small battery filled to the SOC, the name and what it is
//   doing, an SOC bar (when soc_entity is given) and a centre-zero power bar (red to the left while
//   discharging, green to the right while charging) with the kW. Put it once above several EVSE bars
//   cards (custom:esphome-evse-bars-card, which leaves this bar out by default).
//
//   prefix: evse_0            reads sensor.<prefix>_ha_battery_power (kW, positive = charging)
//   entity:                   or any battery power sensor, positive = charging (overrides prefix)
//   soc_entity:               optional battery SOC sensor
//   title: House battery
//   subtitle:                 optional muted text after what it is doing, e.g. "Inverter 0"
//   battery_max_kw: 10        power bar full scale each way

// SOC colour as on the Home page: red under 25 %, amber under 30 %, green above.
const socColor = (v) => (v === undefined ? C.green : v < 25 ? C.red : v < 30 ? C.amber : C.green);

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
      return html`<ha-card><div class="box" style="padding:14px">No battery power sensor <b>${this.eid(key)}</b>.</div></ha-card>`;
    }
    const batt = this.numIn(key, "kW");
    const frac = batt === undefined ? 0 : Math.max(-1, Math.min(1, batt / cfg.battery_max_kw));
    const col = batt === undefined || Math.abs(batt) < 0.05 ? C.muted : batt > 0 ? C.green : C.red;
    const word = batt === undefined ? "" : Math.abs(batt) < 0.05 ? "idle" : batt > 0 ? "charging" : "discharging";
    const socRaw = cfg.soc_entity ? parseFloat(this.hass.states[cfg.soc_entity]?.state) : NaN;
    const soc = Number.isFinite(socRaw) ? socRaw : undefined;
    const sc = socColor(soc);

    return html`
      <ha-card>
        <div class="box">
          <div class="sec clickable" @click=${() => this.moreInfo(key)}>
            <div class="name">${batteryIcon(soc ?? 100, sc)}<span>${cfg.title}</span>
              <span class="sub">${[word, cfg.subtitle].filter(Boolean).join(" · ")}</span></div>
            ${soc !== undefined
              ? html`<div class="barrow" @click=${(e) => { e.stopPropagation(); this.moreInfo(cfg.soc_entity); }}>
                  ${hbar(soc, 100, sc)}
                  <span class="val num" style="color:${sc}">${fmt(this.hass, soc, 0)}<span class="u"> %</span></span>
                </div>`
              : ""}
            <div class="barrow">
              ${cbar(frac)}
              <span class="val num" style="color:${col}">${batt === undefined ? "–" : fmt(this.hass, Math.abs(batt), 1)}<span class="u"> kW</span></span>
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }

  getCardSize() {
    return 2;
  }

  static styles = [baseStyles, tileStyles];
}

if (!customElements.get("esphome-evse-battery-card")) customElements.define("esphome-evse-battery-card", EsphomeEvseBatteryCard);
