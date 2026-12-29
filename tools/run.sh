#!/bin/bash
# Simulate games: tools/run.sh <tag> <pre|mix> <games> <level>, then: python3 tools/ana.py <tag> <pre|mix>
D=${SIM:-/tmp/ft-sim}; mkdir -p "$D"; T=$(cd "$(dirname "$0")" && pwd)
for k in 1 2; do node "$T/worker.js" "$T/../public/engine.js" $2 $(($3/2)) $((k*1000+7)) $4 "$D/$1.$2.$k.jsonl" & done; wait
