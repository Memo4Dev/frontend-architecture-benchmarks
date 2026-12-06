#!/bin/bash
cd /tmp/bench
START=4 node scripts/measure.mjs results/desktop.jsonl 21 desktop g5,s8,g15,g30 naive,virtual,serverindex,nextssr > results/desktop2.log 2>&1
node scripts/measure.mjs results/mobile.jsonl 20 mobile g5,s8,g15,g30 naive,virtual,serverindex,nextssr > results/mobile.log 2>&1
echo DONE > results/DONE
