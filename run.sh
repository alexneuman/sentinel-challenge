#!/bin/bash

python -m venv/venv
source venv/bin/activate
pip install -r requirements.txt
# uncomment for prefetching tokens
# camoufox fetch
python sentinel_challenge.py
