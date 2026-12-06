import "./evse-card.js";
import "./simple-card.js";
import "./bars-card.js";
import "./battery-card.js";

window.customCards ??= [];
window.customCards.push(
  {
    type: "esphome-evse-card",
    name: "ESPHome EVSE Card (Advanced)",
    description: "Power flow, charge controller, controls and 24 h history for the ESPHome EVSE.",
    preview: true,
    documentationURL: "https://github.com/clowrey/esphome-evse-card",
  },
  {
    type: "esphome-evse-simple-card",
    name: "ESPHome EVSE Card (Simple)",
    description: "Status, Stop / Normal / Fast and the power gauge for the ESPHome EVSE.",
    preview: true,
    documentationURL: "https://github.com/clowrey/esphome-evse-card",
  },
  {
    type: "esphome-evse-bars-card",
    name: "ESPHome EVSE Card (Bars)",
    description: "One EVSE as a compact tile: charger bar, what limits the current, today's cost and kWh, Stop / Normal / Fast.",
    preview: true,
    documentationURL: "https://github.com/clowrey/esphome-evse-card",
  },
  {
    type: "esphome-evse-battery-card",
    name: "ESPHome EVSE House Battery",
    description: "The house battery the EVSE controllers steer by, as a centre-zero bar, for above several EVSE cards.",
    preview: true,
    documentationURL: "https://github.com/clowrey/esphome-evse-card",
  }
);

console.info(`%c ESPHOME-EVSE-CARD %c ${__VERSION__} `, "color: white; background: #ef6c00", "");
