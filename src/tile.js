import { html, svg, css } from "lit";

// Shared look of the tile cards (bars card, battery card), after the Kulike Home page's phone layout
// (kulike-flow23-card, narrow, a 400-unit-wide drawing):
//   - a framed tile (12 px corners, the secondary background at 55 %, a divider-coloured edge), rows
//     split by faint rules, no header when the first row already names the thing;
//   - a row: a small coloured drawing (animated where something moves), the name (16, semi-bold) and
//     a muted note (13) on one line, then one or two pill bars (14 high, the colour at 20 % behind)
//     with the value at the right end (20 bold, coloured; unit 13 muted, after a space);
//   - ticks on a bar only at values that mean something (a limit), drawn in the card background;
//   - the footer: a total on the left (17, semi-bold) and a muted note on the right (13);
//   - outlined pills (like the Home page's flow labels) for choices.
// Nothing under 13 px.

export const C = { ev: "#26a69a", red: "#db4437", green: "#43a047", amber: "#ffa600", muted: "var(--secondary-text-color)" };

// Pill bar from 0 to max, the fill at least as wide as it is tall (a dot) once above zero, like the Home bars.
export function hbar(v, max, color, { ticks = [], cls = "" } = {}) {
  const fr = v === undefined || !(max > 0) ? 0 : Math.max(0, Math.min(1, v / max));
  return html`<div class="track" style="--c:${color}">
    ${fr > 0.004 ? html`<div class="fill ${cls}" style="width:max(14px, ${(fr * 100).toFixed(2)}%);background-color:${color}"></div>` : ""}
    ${ticks.filter((t) => t > 0 && t < max).map((t) => html`<i class="tick" style="left:${((t / max) * 100).toFixed(2)}%"></i>`)}
  </div>`;
}

// Centre-zero bar: red half to the left, green half to the right, the value filling out from the
// middle (negative left in red, positive right in green), a line at zero.
export function cbar(frac) {
  const col = frac >= 0 ? C.green : C.red;
  return html`<div class="track cbar">
    <i class="half l"></i><i class="half r"></i>
    ${Math.abs(frac) > 0.002
      ? html`<div class="fill sq" style="left:${(50 + Math.min(0, frac) * 50).toFixed(2)}%;width:${(Math.abs(frac) * 50).toFixed(2)}%;min-width:3px;background:${col}"></div>`
      : ""}
    <i class="zero"></i>
  </div>`;
}

// Small battery like the Home page's: outline, nub, and a fill to the SOC.
export function batteryIcon(soc, color) {
  const w = Math.max(0, Math.min(1, (soc ?? 0) / 100)) * 13;
  return html`<svg class="ico" viewBox="0 0 22 14" width="22" height="14">${svg`
    <rect x="1" y="1.5" width="17" height="11" rx="2.5" fill="none" stroke=${color} stroke-width="1.6"></rect>
    <rect x="18.5" y="4.5" width="2.5" height="5" rx="1" fill=${color}></rect>
    <rect x="3" y="3.5" width=${w.toFixed(1)} height="7" rx="1.2" fill=${color}></rect>`}</svg>`;
}

// Small gauge (what limits the current): an arc and a needle near the top of its range.
export function gaugeIcon(color) {
  return html`<svg class="ico" viewBox="0 0 22 14" width="22" height="14">${svg`
    <path d="M2.5 12.5 A8.5 8.5 0 0 1 19.5 12.5" fill="none" stroke=${color} stroke-width="1.8" stroke-linecap="round"></path>
    <path d="M11 12.5 L16.2 6.2" stroke=${color} stroke-width="2" stroke-linecap="round"></path>
    <circle cx="11" cy="12.5" r="1.8" fill=${color}></circle>`}</svg>`;
}

// Small car, side view. state: "charging" (body glows and the bolt pulses), "connected" (bolt shown),
// "idle" (outline only), "fault" (amber).
export function carIcon(state, color) {
  const col = state === "idle" ? "var(--secondary-text-color)" : state === "fault" ? C.amber : color;
  return html`<svg class="ico car ${state}" viewBox="0 0 30 18" width="30" height="18">${svg`
    <path class="body" d="M2.5 12.2 V9.6 Q2.5 8.1 4 7.7 L8.2 6.8 L11.4 3.6 Q12.2 2.8 13.4 2.8 H19.2 Q20.4 2.8 21.1 3.7 L23.8 6.8 L26.2 7.5 Q27.5 7.9 27.5 9.4 V12.2 Q27.5 13.2 26.5 13.2 H3.5 Q2.5 13.2 2.5 12.2 Z"
      fill=${col} stroke=${col} stroke-width="1.5" stroke-linejoin="round"></path>
    <circle cx="8.3" cy="13.4" r="2.6" class="wheel" stroke=${col} stroke-width="1.5"></circle>
    <circle cx="21.7" cy="13.4" r="2.6" class="wheel" stroke=${col} stroke-width="1.5"></circle>
    <path class="bolt" d="M16.6 4.2 L13.2 9.2 H15.6 L14.4 12.4 L18.2 7.2 H15.7 Z" fill=${col}></path>`}</svg>`;
}

export const tileStyles = css`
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
  .sec + .sec,
  .sec + .foot {
    border-top: 1px solid color-mix(in srgb, var(--divider-color, #444) 60%, transparent);
  }
  .sec {
    padding: 10px 16px 10px 14px;
  }
  .name {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 8px;
    white-space: nowrap;
    overflow: hidden;
  }
  /* every row's drawing gets the same box, so the names line up */
  .ico {
    flex: none;
    display: block;
    width: 30px;
    height: 18px;
  }
  .sub {
    color: var(--secondary-text-color);
    font-size: 13px;
    font-weight: 400;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .barrow {
    display: flex;
    align-items: center;
    gap: 12px;
    height: 26px;
  }
  .track {
    position: relative;
    flex: 1;
    height: 14px;
    border-radius: 7px;
    background: color-mix(in srgb, var(--c) 20%, transparent);
    overflow: hidden;
  }
  .fill {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    border-radius: 7px;
    transition: width 0.8s ease, left 0.8s ease;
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
  .cbar {
    background: none;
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
  .val {
    min-width: 66px;
    text-align: right;
    font-size: 20px;
    font-weight: 700;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  .u {
    font-size: 13px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .foot {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 16px 13px 14px;
  }
  .foot .total {
    font-size: 17px;
    font-weight: 600;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  .foot .note {
    font-size: 13px;
    color: var(--secondary-text-color);
    white-space: nowrap;
  }
  /* the car: body glows and the bolt pulses while charging */
  .car .body {
    fill-opacity: 0.14;
  }
  .car .wheel {
    fill: var(--card-background-color, #1c1c1c);
  }
  .car .bolt {
    opacity: 0;
  }
  .car.connected .bolt {
    opacity: 0.55;
  }
  .car.charging .body {
    animation: carglow 2s ease-in-out infinite;
  }
  .car.charging .bolt {
    animation: boltpulse 1s ease-in-out infinite;
  }
  @keyframes carglow {
    50% {
      fill-opacity: 0.38;
    }
  }
  @keyframes boltpulse {
    0%,
    100% {
      opacity: 0.35;
    }
    50% {
      opacity: 1;
    }
  }
`;
