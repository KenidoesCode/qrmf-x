const fs = require('fs');
const path = require('path');

function loadPlugins() {
  const plugins = {};
  const dir = path.join(__dirname, '..', 'plugins');
  if (!fs.existsSync(dir)) return plugins;
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
  for (const f of files) {
    try {
      const p = require(path.join(dir, f));
      if (p && p.name) plugins[p.name] = p;
    } catch (e) {
      console.error('[engine-loader] failed to load plugin', f, e.message);
    }
  }
  return plugins;
}

module.exports = { loadPlugins };
