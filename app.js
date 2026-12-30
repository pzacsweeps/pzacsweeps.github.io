(() => {
// the hubs in the order of the page: folder, name, colour, logo, field lines, links
const F = {
  nfl: '<path d="M0 60H300M0 120H300"/><path d="M50 0V180M100 0V180M150 0V180M200 0V180M250 0V180"/><path d="M60 56v8M70 56v8M80 56v8M90 56v8M110 56v8M120 56v8M130 56v8M140 56v8M160 56v8M170 56v8M180 56v8M190 56v8M210 56v8M220 56v8M230 56v8M240 56v8M60 116v8M70 116v8M80 116v8M90 116v8M110 116v8M120 116v8M130 116v8M140 116v8M160 116v8M170 116v8M180 116v8M190 116v8M210 116v8M220 116v8M230 116v8M240 116v8"/>',
  bk: '<path d="M150 0V180"/><circle cx="150" cy="90" r="34"/><path d="M0 58H92V122H0M300 58H208V122H300"/><circle cx="92" cy="90" r="32"/><circle cx="208" cy="90" r="32"/><path d="M0 8H30C150 20 150 160 30 172H0M300 8H270C150 20 150 160 270 172H300"/>',
  tn: '<path d="M20 14H280V166H20ZM20 34H280M20 146H280M84 34V146M216 34V146M84 90H216M150 4V176"/>',
  sc: '<path d="M10 10H290V170H10ZM150 10V170"/><circle cx="150" cy="90" r="34"/><path d="M10 42H60V138H10M290 42H240V138H290M10 66H28V114H10M290 66H272V114H290"/><path d="M60 72Q78 90 60 108M240 72Q222 90 240 108"/>' };
const H = [
  ['nfl', 'nfl-hub', 'NFL', '#ef4a56', '#3a0f1a', F.nfl, [['Schedule', 'schedule'], ['Standings', 'standings'], ['Head to Head', 'matchup'], ['Stats Lab', 'teams']], '@'],
  ['nba', 'nba-hub', 'NBA', '#ff5f45', '#3c1a12', F.bk, [['Schedule', 'schedule'], ['Standings', 'standings'], ['Head to Head', 'matchup'], ['Stats Lab', 'teams']], '@'],
  ['euroleague', 'euroleague-hub', 'EuroLeague', '#ff8a1f', '#3a210a', F.bk, [['Schedule', 'schedule'], ['Standings', 'standings'], ['Head to Head', 'matchup'], ['Stats Lab', 'teams']], 'v'],
  ['tennis', 'tennis-hub', 'Tennis', '#cbe63a', '#0d3f78', F.tn, [['Schedule', '/s'], ['Rankings', '/rank'], ['Head to Head', '/h'], ['Players', '/players']], 'v'],
  ['soccer', 'soccer-hub', 'Soccer', '#2fd27a', '#0d3a24', F.sc, [['Schedule', 'schedule'], ['Standings', 'standings'], ['Head to Head', 'matchup'], ['Stats Lab', 'teams']], 'v']];
const BASE = window.HUB_BASE || './', esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dt = s => new Date(s + 'Z'), key = d => d.toLocaleDateString('en-CA'), tm = d => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
function draw(N) {
  const now = new Date(), today = key(now), tomorrow = key(new Date(+now + 864e5));
  document.getElementById('day').textContent = now.toLocaleDateString('en-GB', { weekday: innerWidth < 700 ? 'short' : 'long', day: 'numeric', month: innerWidth < 700 ? 'short' : 'long' });
  document.getElementById('main').innerHTML = H.map(([id, dir, name, c, bg, lines, links, vs]) => {
    const u = BASE + dir + '/', L = (N[id] || []).map(g => [dt(g[0]), ...g.slice(1)]).filter(g => g[0] > now), k = L[0] && key(L[0][0]), D = L.filter(g => key(g[0]) === k), w = id === 'tennis' ? ['match', 'matches'] : id === 'soccer' ? ['match', 'matches'] : ['game', 'games'];
    const day = !k ? '' : k === today ? 'Today' : k === tomorrow ? 'Tomorrow' : L[0][0].toLocaleDateString('en-GB', { weekday: innerWidth < 700 ? 'short' : 'long', day: 'numeric', month: innerWidth < 700 ? 'short' : 'long' });
    return `<section style="--c:${c};--bg:${bg}"><a class="hub" href="${u}" aria-label="${name} Hub"><svg viewBox="0 0 300 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${lines}</svg><img src="logos/${id}.svg" alt="${name} Hub"></a>
      <div class="gm">${k ? `<h2>${day}<span>${D.length} ${w[+(D.length > 1)]}</span></h2><ul>${D.slice(0, 6).map(g => `<li><a href="${u}#${g[3]}"><time>${tm(g[0])}</time><b>${esc(g[1])}</b><i>${vs}</i><b>${esc(g[2])}</b></a></li>`).join('')}</ul>` : '<h2>No games in the next days</h2>'}</div>
      <nav aria-label="${name}">${links.map(([l, h]) => `<a href="${u}#${h}">${l}</a>`).join('')}</nav></section>`; }).join('');
}
draw({}); fetch('data/next.json?d=' + Math.floor(Date.now() / 36e5)).then(r => r.json()).then(draw).catch(() => {});
})();
