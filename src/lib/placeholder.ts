export function placeholderImage(label: string, hue = 215): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'>
<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
<stop offset='0' stop-color='hsl(${hue},90%,96%)'/><stop offset='1' stop-color='hsl(${hue},85%,86%)'/>
</linearGradient></defs>
<rect width='600' height='600' fill='url(#g)'/>
<rect x='170' y='110' width='260' height='380' rx='38' fill='white' fill-opacity='.7' stroke='hsl(${hue},80%,60%)' stroke-width='4'/>
<text x='300' y='310' font-family='Arial,sans-serif' font-size='30' font-weight='700' fill='hsl(${hue},70%,38%)' text-anchor='middle'>${label}</text>
</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
