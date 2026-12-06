import { html, css } from "lit";

// Shared look of the tile cards (bars card, battery card), after the Kulike Home page's phone layout
// (kulike-flow23-card, narrow, a 400-unit-wide drawing): a framed tile, a dot + title header with a
// coloured value, rows of icon + bold name + muted detail over full-width pill bars. Text sizes are the
// Home page's: title 17, header value 21, row name 16, values 20, small text 13 (nothing smaller).

export const C = { ev: "#26a69a", red: "#db4437", green: "#43a047", amber: "#ffa600", muted: "var(--secondary-text-color)" };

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
  .head {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 14px;
  }
  .dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    flex: none;
  }
  .title {
    font-size: 17px;
    font-weight: 500;
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .hval {
    font-size: 21px;
    font-weight: 700;
    white-space: nowrap;
  }
  .sec {
    border-top: 1px solid color-mix(in srgb, var(--divider-color, #444) 60%, transparent);
    padding: 9px 14px 10px;
  }
  .name {
    display: flex;
    align-items: baseline;
    gap: 8px;
    font-size: 16px;
    margin-bottom: 6px;
    white-space: nowrap;
    overflow: hidden;
  }
  .name ha-icon {
    --mdc-icon-size: 18px;
    flex: none;
    align-self: center;
  }
  .name b {
    font-weight: 600;
  }
  .sub {
    color: var(--secondary-text-color);
    font-size: 13px;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .barrow {
    display: flex;
    align-items: center;
    gap: 12px;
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
    min-width: 72px;
    text-align: right;
    font-size: 20px;
    font-weight: 700;
    white-space: nowrap;
  }
  .u {
    font-size: 13px;
    font-weight: 400;
    color: var(--secondary-text-color);
    margin-left: 3px;
  }
`;
