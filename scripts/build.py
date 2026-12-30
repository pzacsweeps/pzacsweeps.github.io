"""Next games of every hub for the main page -> data/next.json. Reads the hubs' own public files (or a local folder: build.py /path)."""
import json, sys, urllib.request, datetime as D, pathlib
SITE = 'https://pzacsweeps.github.io/'; LOCAL = sys.argv[1] if len(sys.argv) > 1 else None
def get(path, raw=None):
    if LOCAL: return json.load(open(f'{LOCAL}/{path}'))
    r = urllib.request.Request(raw or SITE + path, headers={'User-Agent': 'hub-home'}); return json.load(urllib.request.urlopen(r, timeout=60))
now = D.datetime.now(D.timezone.utc); lo = (now - D.timedelta(hours=4)).strftime('%Y-%m-%dT%H:%M'); hi = (now + D.timedelta(days=16)).strftime('%Y-%m-%dT%H:%M')
def pick(L): return sorted([g for g in L if lo <= g[0] <= hi], key=lambda g: g[0])[:160]
def nfl():
    d = get('nfl-hub/pipeline/results.json', 'https://raw.githubusercontent.com/pzacsweeps/nfl-hub/main/pipeline/results.json'); s = lambda n: n.split(' ')[-1]
    return [[g['kick'][:16], s(g['a']), s(g['h']), 'schedule'] for w in d['weeks'].values() for g in w if g.get('kick') and not g.get('final')]
NBA = dict(ATL='Hawks', BOS='Celtics', BKN='Nets', CHA='Hornets', CHI='Bulls', CLE='Cavaliers', DAL='Mavericks', DEN='Nuggets', DET='Pistons', GS='Warriors', HOU='Rockets', IND='Pacers', LAC='Clippers', LAL='Lakers', MEM='Grizzlies', MIA='Heat', MIL='Bucks', MIN='Timberwolves', NO='Pelicans', NY='Knicks', OKC='Thunder', ORL='Magic', PHI='76ers', PHX='Suns', POR='Trail Blazers', SA='Spurs', SAC='Kings', TOR='Raptors', UTA='Jazz', UTAH='Jazz', WAS='Wizards', WSH='Wizards', GSW='Warriors', NOP='Pelicans', NYK='Knicks', SAS='Spurs')
def nba():
    return [[g['utc'][:16], NBA.get(g['away'], g['away']), NBA.get(g['home'], g['home']), 'schedule'] for g in get('nba-hub/data/hub.json')['games'] if not g['played']]
def euroleague():
    d = get('euroleague-hub/data/hub.json'); n = lambda k: d['teams'].get(k, {}).get('short', k)
    return [[g['utc'][:16], n(g['home']), n(g['away']), 'schedule'] for g in d['games'] if not g['played']]
def soccer():
    out = []
    for k in ('epl', 'liga', 'seriea', 'bund', 'ligue1'):
        d = get(f'soccer-hub/data/{k}.json'); out += [[f[2][:16], d['teams'][f[3]][2], d['teams'][f[4]][2], 'schedule/' + k] for f in d['f'] if f[2]]
    return out
def tennis():
    return [[m['utc'][:16], m['an'], m['bn'], '/'.join(['', 'h', m['a'], m['b'], m['ev'] or '']).rstrip('/')] for m in get('tennis-hub/data/live.json')['matches'] if m.get('utc')]
p = pathlib.Path(__file__).resolve().parent.parent / 'data/next.json'; old = json.loads(p.read_text()) if p.exists() else {}; out = {}
for f in (nfl, nba, euroleague, tennis, soccer):
    try: out[f.__name__] = pick(f()); print(f.__name__, len(out[f.__name__]), out[f.__name__][:2])
    except Exception as e: print('kept the old games:', f.__name__, repr(e)[:120]); out[f.__name__] = old.get(f.__name__, [])
p.parent.mkdir(exist_ok=True); p.write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')))
