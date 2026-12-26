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

for (const engine of [chromium, webkit]) {
  test(`${engine.name()} turns an eye adjustment into an exact, size-specific SVG`, async t => {
    const browser = await engine.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ locale: "en", offline: true, viewport: { width: 320, height: 740 } });
    await page.goto(pathToFileURL("examples/play-button.html").href);
    const edit = page.locator("#edit");
    assert.ok(await edit.isHidden());
    await page.locator('input[value=C]').check();
    await page.locator("#up").press("Enter");
    assert.ok(await page.locator("#measure").isHidden());
    await page.locator("#guides").check();
    assert.equal(await page.locator("#measure").textContent(), "−4.5 px");
    assert.ok(await page.locator('input[value=C]').isChecked());
    await page.locator("#size32").check();
    assert.ok(await edit.isHidden());
    await page.locator('input[value=A]').check();
    await page.locator("#down").click();
    await page.locator("#language").click();
    assert.equal(await page.locator("#measure").textContent(), "+0.5 px");
    const saved = page.waitForEvent("download");
    await page.locator("#save").click();
    const file = await saved;
    const svg = await require("node:fs/promises").readFile(await file.path(), "utf8");
    assert.match(svg, /width="32" height="32"/);
    assert.match(svg, /translate\(0 1\.5\)/);
    assert.doesNotMatch(svg, /script|foreignObject|href=/i);
    await page.locator("#size96").check();
    assert.equal(await page.locator("#measure").textContent(), "−4.5 px");
    for (let i = 0; i < 3; i++) await page.locator("#up").click();
    assert.ok(await page.locator("#up").isDisabled());
    await page.locator("#undo").click();
    assert.equal(await page.locator("#measure").textContent(), "−4 px");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
    await page.locator("#clear").click();
    assert.ok(await edit.isHidden());
  });
}

for (const engine of [chromium, webkit]) {
  test(engine.name() + " compares scaling the SVG with keeping the pixel shift", async t => {
    const browser = await engine.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ locale: "en", offline: true, viewport: { width: 320, height: 740 } });
    await page.goto(pathToFileURL("examples/play-button.html").href);
    await page.locator('input[value=B]').check();
    await page.setViewportSize({ width: 320, height: 640 });
    await page.locator("#reuse summary").press("Enter");
    const tableInView = () => page.waitForFunction(() => {
      const box = document.querySelector("#reuse tbody").getBoundingClientRect();
      return box.top >= -1 && box.bottom <= innerHeight + 1;
    }, null, {timeout: 2500});
    await tableInView();
    await page.locator("#up").click();
    await page.locator("#up").click();
    await tableInView();
    assert.equal(await page.getByRole("cell",{name: /px up/}).count(), 6);
    assert.equal(await page.getByRole("cell",{name:"1 px up", exact:true}).count(), 1);
    const offsets = () => page.locator("#reuse .circle").evaluateAll(circles => circles.map(circle => {
      const box = circle.getBoundingClientRect();
      return [box.width, circle.querySelector("svg").getBoundingClientRect().top - box.top];
    }));
    assert.deepEqual(await offsets(), [[32,-1],[32,-3],[64,-2],[64,-3],[96,-3],[96,-3]]);
    await page.locator("#language").click();
    await page.locator("#guides").check();
    await page.locator("#size32").check();
    await page.locator('input[value=C]').check();
    await page.locator("#reuse summary").click();
    assert.equal(await page.getByRole("cell",{name:"12 px 上", exact:true}).count(), 1);
    assert.deepEqual(await offsets(), [[32,-4],[32,-4],[64,-8],[64,-4],[96,-12],[96,-4]]);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
    await page.locator("#clear").click();
    assert.deepEqual(await offsets(), []);
  });
}
