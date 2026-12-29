# run.sh engdir tag mode games lvl
for k in 1 2; do node ~/dl/sim/worker.js ~/dl/$1/engine.js $3 $(($4/2)) $((k*1000+7)) $5 ~/dl/sim/$2.$3.$k.jsonl & done; wait
