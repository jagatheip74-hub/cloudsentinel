// Demo metrics only. Real monitoring requires an agent or authorized server metrics integration.
function getMetrics() {
  return {
    mode: 'demo',
    timestamp: new Date().toISOString(),
    cpuPercent: Math.floor(25 + Math.random() * 25),
    memoryPercent: Math.floor(55 + Math.random() * 15),
    storage: { usedTb: 1.8, totalTb: 3.75 }
  };
}
module.exports = { getMetrics };
