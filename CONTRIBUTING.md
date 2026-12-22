# Contributing

For a new adjustment, show the same layout before and after. Include the display size, what looked wrong and the measurement you changed. Point out a case where you would keep the original. The [play icon example](examples/optical-adjustments.md) compares one shift at two sizes.

Cite the talk, article or other source behind a new rule. Translations and examples from slides or apps are welcome. Use material you can share publicly.

## Check the play icon

From the repository root, use Node.js 22 with Playwright, Chromium and WebKit. The test measures the triangle and centre line at three diameters, then checks that starting over clears the guides and choices.

```sh
tools=$(mktemp -d)
npm install --prefix "$tools" --ignore-scripts --no-save playwright@1.65.2
"$tools/node_modules/.bin/playwright" install --only-shell chromium webkit
NODE_PATH="$tools/node_modules" node --test tests/play-button.cjs
```
