// Lab4h entry point: hand one trader to the kit's bars-replay shim.
//
// The shim owns the wire (stdin/stdout) and the account state; this
// file only wires the trader into it. Any diagnostics go to stderr —
// stdout carries replies only.

import { runBars } from './vendor/makefun-bars.ts';
import { Scalper } from './strategy.ts';

const bot = new Scalper();

await runBars({
  onBatch(state, batch) {
    return bot.decide(state, batch);
  },
});
