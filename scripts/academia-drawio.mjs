// Writes the draw.io copy of the diagram on /work/academia from the same facts (lib/academia.json).
// Run: node scripts/academia-drawio.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const d = JSON.parse(readFileSync(new URL('../lib/academia.json', import.meta.url), 'utf8'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const X = { client: 40, server: 580, data: 1120 };
const W = 280;
const TOP = 100;
const HEAD = 150;
const ROW = 136;
const FILL = { client: '#E6EEF7', server: '#F7EEE2', data: '#E5F1E9' };
const H = HEAD + d.calls.length * ROW + 16;
const font = 'fontFamily=Helvetica;fontColor=#17171A;';
const cells = [];
const box = (id, html, style, x, y, w, h, parent = '1') =>
  cells.push(`<mxCell id="${id}" value="${esc(html)}" style="${style}" vertex="1" parent="${parent}"><mxGeometry x="${x}" y="${y}" width="${w}" height="${h}" as="geometry"/></mxCell>`);
// draw.io doesn't wrap the words on an arrow, so the lines are broken here.
const broken = (text, max) =>
  text.split(' ').reduce((out, w) => {
    const longer = out.length ? `${out.at(-1)} ${w}` : w;
    return out.length && longer.length <= max ? [...out.slice(0, -1), longer] : [...out, w];
  }, []);
// As few lines as fit, then the narrowest that still takes that many, so no word is left alone.
const lines = (text, max) => {
  const count = broken(text, max).length;
  let width = max;
  while (broken(text, width - 1).length === count) width -= 1;
  return broken(text, width).map(esc).join('<br>');
};
// What travels sits above the line. What comes back is the arrow's own second label, below it.
const arrow = (id, from, to, t) => {
  cells.push(
    `<mxCell id="${id}" value="${esc(lines(t.sent, 30))}" style="edgeStyle=none;html=1;strokeColor=#A87430;strokeWidth=2;endArrow=open;endSize=9;exitX=1;exitY=0.5;exitDx=0;exitDy=0;entryX=0;entryY=0.5;entryDx=0;entryDy=0;verticalAlign=bottom;spacingBottom=6;labelBackgroundColor=none;${font}fontSize=14;" edge="1" parent="1" source="${from}" target="${to}"><mxGeometry relative="1" as="geometry"/></mxCell>`,
  );
  cells.push(
    `<mxCell id="${id}-back" value="${esc(lines(`Comes back: ${t.back}`, 32))}" style="edgeLabel;html=1;align=center;verticalAlign=top;spacingTop=6;labelBackgroundColor=none;fontFamily=Helvetica;fontColor=#5C5C57;fontSize=13;" vertex="1" connectable="0" parent="${id}"><mxGeometry relative="1" as="geometry"/></mxCell>`,
  );
};

const plain = `text;html=1;strokeColor=none;fillColor=none;align=left;verticalAlign=top;whiteSpace=wrap;spacing=0;${font}`;
box('title', esc(d.title), `${plain}fontSize=32;fontStyle=1;`, 40, 28, 1360, 44);
for (const t of d.tiers) {
  box(t.id, '', `rounded=1;arcSize=3;html=1;strokeColor=none;fillColor=${FILL[t.id]};`, X[t.id], TOP, W, H);
  box(`${t.id}-head`, `<font style="font-size:24px"><b>${t.tier}</b></font><br><b>${esc(t.name)}</b><br><font color="#5C5C57">${esc(t.note)}</font>`, `${plain}fontSize=14;`, X[t.id] + 18, TOP + 14, W - 36, HEAD - 14);
}
d.calls.forEach((c, i) => {
  const y = TOP + HEAD + i * ROW + 14;
  const node = (kind, b) =>
    box(
      `${kind}-${i + 1}`,
      `<b>${esc(b.name)}</b>${b.code ? `<br><font face="Courier New">${esc(b.code)}</font>` : ''}${b.note ? `<br><font color="#5C5C57">${esc(b.note)}</font>` : ''}`,
      `rounded=1;arcSize=12;html=1;whiteSpace=wrap;fillColor=#FFFFFF;strokeColor=#C9C6BB;align=left;spacingLeft=14;spacingRight=10;${font}fontSize=15;`,
      X[kind] + 14, y, W - 28, ROW - 28,
    );
  node('client', c.client);
  node('server', c.server);
  arrow(`call-${i + 1}-out`, `client-${i + 1}`, `server-${i + 1}`, c.out);
  if (c.in && c.data) {
    node('data', c.data);
    arrow(`call-${i + 1}-in`, `server-${i + 1}`, `data-${i + 1}`, c.in);
  }
});
box('trade-off', d.tradeoff.map(esc).join('<br>'), `${plain}fontSize=18;`, 40, TOP + H + 28, 1360, 60);

const page = { w: 1440, h: TOP + H + 120 };
const xml = `<mxfile host="app.diagrams.net"><diagram id="academia" name="Three tiers"><mxGraphModel dx="1200" dy="800" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="${page.w}" pageHeight="${page.h}" math="0" shadow="0" background="#FFFFFF"><root><mxCell id="0"/><mxCell id="1" parent="0"/>${cells.join('')}</root></mxGraphModel></diagram></mxfile>\n`;
writeFileSync(new URL('../public/work/academia/academia-three-tier.drawio', import.meta.url), xml);
