// Lista de ejemplo para quien abre la app por primera vez: tres activos y unas
// reglas típicas, para ver el probador y los avisos sin montar nada a mano.
export function exampleConfig() {
  const id = () => crypto.randomUUID();
  const spy = id();
  const qqq = id();
  const btc = id();
  const rule = (assetId, indicator, timeframe, op, threshold, params = {}) => ({
    id: id(),
    assetId,
    indicator,
    timeframe,
    op,
    threshold,
    params,
    enabled: true,
  });
  return {
    assets: [
      { id: spy, symbol: 'SPY', source: 'yahoo', label: 'S&P 500 ETF', type: 'etf' },
      { id: qqq, symbol: 'QQQ', source: 'yahoo', label: 'Nasdaq 100 ETF', type: 'etf' },
      { id: btc, symbol: 'BTCUSDT', source: 'binance', label: 'Bitcoin', type: 'crypto' },
    ],
    rules: [
      rule(spy, 'media', '1d', '>', 0, { period: 200 }),
      rule(spy, 'caida', '1d', '<', -10),
      rule(spy, 'rsi', '1d', '<', 30, { period: 14 }),
      rule(qqq, 'rsi', '1w', '<', 40, { period: 14 }),
    ],
  };
}
