import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });

const ENTRY = "Bitcoin: $42,380 at 00:00 UTC on 8 December 2026. Because CME futures basis lags 4.03% SOFR, funds unwinding long-ETF/short-CME carry sell spot via Monday's 21:00 UTC AP window while buying back futures, absorbing $43,000-$42,750 bids for a measured 1.9% slide from $43,200.";

writeFileSync(out + '/entry.txt', ENTRY, 'utf8');
