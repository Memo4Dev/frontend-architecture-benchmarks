import json, sys, re, copy
src, outdir = sys.argv[1], sys.argv[2]
gh = json.load(open(src))
def refs(o, acc):
    if isinstance(o, dict):
        for k, v in o.items():
            if k == '$ref' and isinstance(v, str): acc.add(v)
            else: refs(v, acc)
    elif isinstance(o, list):
        for v in o: refs(v, acc)
def get(spec, r):
    cur = spec
    for p in r[2:].split('/'): cur = cur[p.replace('~1','/').replace('~0','~')]
    return cur
def prune(spec):
    keep, todo = set(), set(); refs(spec['paths'], todo)
    while todo:
        r = todo.pop()
        if r in keep or not r.startswith('#/components/'): continue
        keep.add(r); acc = set(); refs(get(spec, r), acc); todo |= acc - keep
    comps = {}
    for r in keep:
        _, _, sec, name = r.split('/', 3)
        comps.setdefault(sec, {})[name] = spec['components'][sec][name]
    spec['components'] = comps
    return spec
def subset(target_mb):
    keys = list(gh['paths'].keys()); lo, hi = 1, len(keys)
    while lo < hi:  # binary search number of paths to reach target size
        mid = (lo + hi) // 2
        s = copy.deepcopy(gh); s['paths'] = {k: gh['paths'][k] for k in keys[:mid]}; prune(s)
        if len(json.dumps(s, indent=2)) < target_mb * 1e6: lo = mid + 1
        else: hi = mid
    s = copy.deepcopy(gh); s['paths'] = {k: gh['paths'][k] for k in keys[:lo]}; return prune(s)
def replicate(k):
    s = copy.deepcopy(gh); paths = {}; comps = {}
    for i in range(k):
        txt = json.dumps({'paths': gh['paths'], 'components': gh['components']})
        if i: txt = txt.replace('#/components/', f'#/components/').replace('"#/components/schemas/', f'"#/components/schemas/c{i}_') \
                        .replace('"#/components/parameters/', f'"#/components/parameters/c{i}_') \
                        .replace('"#/components/responses/', f'"#/components/responses/c{i}_') \
                        .replace('"#/components/examples/', f'"#/components/examples/c{i}_') \
                        .replace('"#/components/headers/', f'"#/components/headers/c{i}_')
        d = json.loads(txt)
        for p, v in d['paths'].items(): paths[(f'/v{i}' if i else '') + p] = v
        for sec, items in d['components'].items():
            for n, v in items.items():
                comps.setdefault(sec, {})[(f'c{i}_' if i and sec != 'securitySchemes' else '') + n] = v
    s['paths'] = paths; s['components'] = comps; return s
for name, spec in [('g5', subset(5)), ('g15', gh), ('g30', replicate(2))]:
    json.dump(spec, open(f'{outdir}/{name}.json', 'w'), indent=2)
