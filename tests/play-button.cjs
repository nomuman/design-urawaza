const assert = require("node:assert/strict");
const { test } = require("node:test");
const { pathToFileURL } = require("node:url");
const { chromium, webkit } = require("playwright");

for (const engine of [chromium, webkit]) {
  test(`${engine.name()} keeps offsets in CSS pixels at each diameter`, async (t) => {
    const browser = await engine.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ locale: "ja-JP", offline: true });
    await page.goto(pathToFileURL("examples/play-button.html").href);
    const choices = page.getByRole("group", { name: "どれが中央に見える？" });
    await choices.locator(".circle").nth(1).click();
    await page.locator("#guides").press("Space");

    for (const size of [32, 64, 96]) {
      await page.locator("#size" + size).check();
      for (const width of [320, 390, 1024]) {
        await page.setViewportSize({ width, height: 720 });
        const measurements = await choices.locator(".sample").evaluateAll(samples =>
          samples.map(sample => {
            const circle = sample.querySelector(".circle").getBoundingClientRect();
            const icon = sample.querySelector("svg").getBoundingClientRect();
            const guide = getComputedStyle(sample, "::after");
            const line = sample.getBoundingClientRect().top + parseFloat(guide.top) + parseFloat(guide.borderTopWidth) / 2;
            return [circle.width, circle.height, icon.top - circle.top, line - circle.top - circle.height / 2];
          }));
        assert.deepEqual(measurements, [0, -2, -4].map(offset => [size, size, offset, 0]));
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      }
      assert.ok((await page.locator(".explanation:visible").innerText()).includes("1/" + size / 4));
      assert.equal(await page.locator('input[value="B"]').isChecked(), size === 96);
    }

    await page.locator("#language").click();
    assert.ok(await page.locator('input[value="B"]').isChecked());
    await page.locator("#size32").check();
    await page.locator(".samples .circle").first().click();
    await page.locator("#size64").check();
    await page.locator(".samples .circle").last().click();
    await page.setViewportSize({ width: 320, height: 720 });
    const results = page.locator("output .circle");
    assert.deepEqual(await results.evaluateAll(circles => circles.map(circle => {
      const box = circle.getBoundingClientRect();
      return [box.width, circle.querySelector("svg").getBoundingClientRect().top - box.top];
    })), [[96, -2], [64, -4], [32, 0]]);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
    await page.locator("#guides").uncheck();
    assert.equal(await results.count(), 0);
    assert.doesNotMatch(await page.locator("output").textContent(), /−/);
    await page.locator("#guides").check();
    await page.getByRole("button", { name: "Start over" }).click();
    assert.equal(await page.locator('input[name="pick"]:checked').count(), 0);
    assert.equal(await page.locator("#guides").isChecked(), false);
    assert.equal(await page.locator("output").textContent(), "");
  });
}
