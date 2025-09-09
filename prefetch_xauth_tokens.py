import asyncio
from camoufox.async_api import AsyncCamoufox

PAGE_URL = 'https://sentinel-challenge.com/mission'


async def load_page_and_fetch_auth_tokens(context):
    page = await context.new_page()

    with open('solver.js', 'r') as f:
        solve_js = f.read()

    await page.goto(PAGE_URL)
    await page.wait_for_timeout(5000)
    await page.evaluate(solve_js)
    # await page.wait_for_timeout()
    try:
        tokens = await page.evaluate("[... Array(1000000).keys()].map(n=>window.solve(n))")
    except Exception as e:
        print("Error fetching tokens:", e)
        raise e

    with open("prefetched_auth_tokens.txt", "w") as f:
        f.write("\n".join(tokens))

async def main():
    async with AsyncCamoufox(
        ) as browser:
        context= await browser.new_context()
        await load_page_and_fetch_auth_tokens(context)


if __name__ == '__main__':
    asyncio.run(main())
