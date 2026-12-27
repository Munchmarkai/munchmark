// The Munchmark mascot: a green monkey drawn in the app's own language (ink line, flat fills, cream sticker edge,
// the stomach's eyes and cheeks). Limbs are given as end points, so any pose is a handful of numbers.
const INK = '#16201A', FUR = '#6FD08C', SKIN = '#FFF8E8';
const limb = ([x0, y0], [x1, y1, bend = 0], w) => {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
  const d = `M${x0} ${y0} Q${mx - dy / L * bend} ${my + dx / L * bend} ${x1} ${y1}`;
  return {ink: `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 7}" stroke-linecap="round"/>`, fur: `<path d="${d}" fill="none" stroke="${FUR}" stroke-width="${w}" stroke-linecap="round"/>`};
};
const paw = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${SKIN}" stroke="${INK}" stroke-width="3.5"/>`;
const FACES = {
  happy: '<path d="M-11 -56 q11 12 22 0" class="mo"/>',
  open: '<path d="M-12 -57 q12 20 24 0 z" class="mo" fill="#C2283C"/>',
  wow: '<ellipse cx="0" cy="-52" rx="6" ry="8" class="mo" fill="#C2283C"/>',
  bonk: '<path d="M-12 -52 q4 -6 8 0 t8 0 t8 0" class="mo"/>',
  chomp: '<path d="M-17 -58 Q0 -66 17 -58 Q20 -36 0 -35 Q-20 -36 -17 -58z" class="mo" fill="#C2283C"/><path d="M-13 -59 Q0 -64 13 -59 L12 -54 Q0 -57 -12 -54z" fill="#fff"/>',
  munch: '<path d="M-10 -54 q10 7 20 0" class="mo"/><path d="M16 -47 q12 -4 11 -15" class="mo"/><path d="M-4 -44 h.1 M5 -41 h.1" stroke="#16201A" stroke-width="4" stroke-linecap="round"/>',
};
export function monkey({x = 0, y = 0, s = 1, rot = 0, flip = false, face = 'happy', look = [0, 0], wink = false,
  aL = [-44, -8, 8], aR = [44, -8, -8], lL = [-16, 46, 4], lR = [16, 46, -4], tail = 'M16 8 C60 30 70 -20 48 -30 C34 -36 30 -16 44 -14', headRot = 0, headX = 0, hold = '', front = '', back = '', ghost = 1, tailRot = 0, sx = 1, sy = 1, blink = false}){
  const A = limb([-16, -26], aL, 11), B = limb([16, -26], aR, 11), C = limb([-10, 12], lL, 13), D = limb([10, 12], lR, 13);
  const eye = (cx, w) => w || blink ? `<path d="M${cx - 6} -73 q6 -6 12 0" class="mo"/>` : face === 'bonk'
    ? `<path d="M${cx - 5} -78 l10 9 M${cx + 5} -78 l-10 9" class="mo"/>`
    : `<circle cx="${cx + look[0]}" cy="${-73 + look[1]}" r="5" fill="${INK}"/><circle cx="${cx + look[0] + 1.7}" cy="${-74.7 + look[1]}" r="1.7" fill="#fff"/>`;
  return `<g transform="translate(${x} ${y}) scale(${(flip ? -s : s) * sx} ${s * sy}) rotate(${rot})" opacity="${ghost}"><g filter="url(#sticker)">${back}
    <g transform="rotate(${tailRot} 6 6)"><path d="${tail}" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="${tail}" fill="none" stroke="${FUR}" stroke-width="9" stroke-linecap="round"/></g>
    ${C.ink}${D.ink}${C.fur}${D.fur}${paw(lL[0], lL[1], 9)}${paw(lR[0], lR[1], 9)}
    ${A.ink}${A.fur}
    <ellipse cx="0" cy="-10" rx="24" ry="29" fill="${FUR}" stroke="${INK}" stroke-width="4"/><ellipse cx="0" cy="-5" rx="14" ry="19" fill="${SKIN}"/>
    ${B.ink}${B.fur}${paw(aL[0], aL[1], 8)}${hold}${paw(aR[0], aR[1], 8)}
    <g transform="translate(${headX} 0) rotate(${headRot} 0 -50)">
      ${[-37, 37].map(cx => `<circle cx="${cx}" cy="-70" r="13" fill="${FUR}" stroke="${INK}" stroke-width="4"/><circle cx="${cx}" cy="-70" r="6" fill="#FF8FA3"/>`).join('')}
      <path d="M-6 -104 q-4 -14 8 -16 q-3 8 4 10 q6 -6 12 -2 q-8 2 -8 10 z" fill="${FUR}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="0" cy="-69" rx="36" ry="35" fill="${FUR}" stroke="${INK}" stroke-width="4"/>
      <path d="M0 -84 C10 -98 31 -90 28 -70 C36 -52 20 -39 0 -39 C-20 -39 -36 -52 -28 -70 C-31 -90 -10 -98 0 -84 z" fill="${SKIN}"/>
      <ellipse cx="-21" cy="-60" rx="6" ry="4" fill="#FF8FA3" opacity=".8"/><ellipse cx="21" cy="-60" rx="6" ry="4" fill="#FF8FA3" opacity=".8"/>
      ${eye(-12, false)}${eye(12, wink)}<path d="M-3 -64 h.1 M3 -64 h.1" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>${FACES[face]}
    </g>${front}</g></g>`;
}
