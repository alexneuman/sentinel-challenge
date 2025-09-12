#!/bin/bash

python -m venv/venv
source venv/bin/activate
pip install -r requirements.txt
# uncomment to prefetch tokens
# camoufox fetch
python sentinel_challenge.py
