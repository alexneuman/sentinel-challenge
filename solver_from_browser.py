import asyncio
from camoufox.async_api import AsyncCamoufox

PAGE_URL = 'https://sentinel-challenge.com/mission'

with open('solver.js', 'r') as f:
    solve_js = f.read()

async def evaluate_token(page, challenge_value):
    try:
        token = await page.evaluate(f"()=>solve({challenge_value})")
    except Exception as e:
        print("Error fetching tokens:", e)
        raise e
    return token

async def inject_solver_script(page):
    await page.evaluate(solve_js)

async def load_page(context):
    page = await context.new_page()
    await page.goto(PAGE_URL)
    await page.wait_for_timeout(2000)
    return page

async def main():
    async with AsyncCamoufox(
        ) as browser:
        context= await browser.new_context()
        page = await load_page(context)
        await inject_solver_script(page)


if __name__ == '__main__':
    asyncio.run(main())
