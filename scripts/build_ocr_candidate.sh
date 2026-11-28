#!/usr/bin/env bash
# Local build only. Never pushes, deploys or contacts Supabase.
set -euo pipefail
cd "$(dirname "$0")/../paddle-local"
npm install --save-exact --no-audit --no-fund @paddleocr/paddleocr-js@0.4.2 vite@6.3.5 playwright@1.56.1
node parser-test.mjs
node ../receipt-guard-test.mjs
mkdir -p public/models
base=https://paddle-model-ecology.bj.bcebos.com/paddlex/official_inference_model/paddle3.0.0
for model in PP-OCRv5_mobile_det_onnx_infer.tar PP-OCRv5_mobile_rec_onnx_infer.tar; do
  curl --fail --location --retry 3 --max-time 180 "$base/$model" -o "public/models/$model"
  tar -tf "public/models/$model" >/dev/null
done
npx vite build --base ./
python3 generate-offline.py dist mycar-paddle-production:
node --check dist/service-worker.js
node --check ../app.js
node --check ../receipt-integrated-ui.js
node --check ../service-worker.js
test ! -e ../paddle-integrated
mkdir ../paddle-integrated
cp -R dist/. ../paddle-integrated/
echo "Local runtime built; NOT DEPLOYED. Review and package separately."
