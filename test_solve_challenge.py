
from time import sleep

import pytest
import pytest_asyncio
from camoufox.async_api import AsyncCamoufox
from tokens import get_x_auth_token
from sentinel_challenge import run


from solver_from_browser import evaluate_token, load_page, inject_solver_script


@pytest_asyncio.fixture
async def page():
    browser = await AsyncCamoufox().start()
    context = await browser.new_context()
    page = await load_page(context)
    await inject_solver_script(page)
    # warm up
    # await evaluate_token(page, 808534)  
    yield page
    await context.close()
    await browser.close()

parameters = [
    (147908, 'ODA5NzQx'), 
    (223549, 'MjIzNTQ5'), 
    (229563, 'MjI5NTYz'), 
    (307706, 'NjA3NzAz'), 
    (406951, 'MTU5NjA0'), 
    (508821, 'MTI4ODA1'), 
    (599999, 'OTk5OTk1'), 
    (600000, 'MDAwMDA2'),
    (624143, 'MzQxNDI2'),
    (624280, 'MDgyNDI2'),
    (641565, 'NjQxNTY1'),
    (807711, 'MTE3NzA4'),
    (800001, 'MTAwMDA4'), 
    (800099, 'OTkwMDA4'), 
    (800499, 'ODAwNDk5'), 
    (808534, 'ODA4NTM0'),
    (808534, 'ODA4NTM0'),
    (0, 'aW52YWxpZF9pbnB1dA=='),
    (100, 'aW52YWxpZF9pbnB1dA=='),
]

@pytest.mark.parametrize("input_value, expected", parameters)
def test_local_decode_token(input_value, expected):
    token = get_x_auth_token(input_value)
    assert token == expected


@pytest.mark.asyncio
async def test_browser_decode_token(page):
    for input_value, expected in parameters:
        token = await evaluate_token(page, input_value)
        assert token == expected


@pytest.mark.parametrize('_', range(1))
def test_get_secret_data(_):
    data = run()
    assert data
    sleep(3)
