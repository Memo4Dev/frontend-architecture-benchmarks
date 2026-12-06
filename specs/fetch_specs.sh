#!/bin/bash
# Downloads the two real-world OpenAPI documents and derives the size series. Downloaded on 2026-12-05.
set -e; cd "$(dirname "$0")"; mkdir -p ../.dl
curl -sSL -o ../.dl/github.json https://raw.githubusercontent.com/github/rest-api-description/main/descriptions/api.github.com/api.github.com.json
curl -sSL -o s8.json https://raw.githubusercontent.com/stripe/openapi/master/openapi/spec3.json
python3 ../scripts/make_specs.py ../.dl/github.json .
sha256sum -c SHA256SUMS || echo "WARNING: upstream specs changed since the experiment; use the archived copies (see README)."
