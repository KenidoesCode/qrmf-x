let history = [];
module.exports = {
  record(entry) {
    history.push({ time: Date.now(), entry });
    if (history.length > 200) history.shift();
  },
  summary() {
    const avg = history.length ? Math.round(history.reduce((s,e)=>s+e.entry.timeMs,0)/history.length) : 0;
    return { calls: history.length, avgTimeMs: avg, last: history[history.length-1] || null };
  }
};
