#!/bin/bash

python -m venv/venv
source venv/bin/activate
pip install -r requirements.txt
# uncomment to run browser tests
# camoufox fetch
python sentinel_challenge.py
