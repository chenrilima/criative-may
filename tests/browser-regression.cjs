/* Run with Playwright and axe-core available through NODE_PATH. */
const assert = require("node:assert/strict");
const { mkdir } = require("node:fs/promises");
const { chromium } = require("playwright");
const axe = require("axe-core");
const photos = require("../data/portfolio.generated.json");
const inventory = require("../docs/media-inventory.json");

const base = process.env.BASE_URL || "http://127.0.0.1:3100";
const screenshotDir = process.env.SCREENSHOT_DIR;
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];

async function checkAccessibility(page) {
  await page.evaluate(axe.source);
  const result = await page.evaluate(() => window.axe.run({
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
  }));
  assert.deepEqual(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })), []);
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  try {
    if (screenshotDir) await mkdir(screenshotDir, { recursive: true });
    const page = await browser.newPage({ reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    const grid = page.locator(".portfolio-masonry");
    const tiles = grid.getByRole("button");
    const dialog = page.getByRole("dialog");

    for (const width of widths) {
      const height = width === 320 ? 568 : width < 700 ? 844 : 900;
      await page.setViewportSize({ width, height });
      await page.goto(base);
      const firstPhoto = page.locator(".hero-photo-1 img");
      await firstPhoto.evaluate((img) => img.decode());
      const photoRect = await firstPhoto.boundingBox();
      assert.ok(photoRect.y < height && photoRect.height > 100, `foto visível a ${width}px`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      assert.equal(await tiles.count(), 12);
      assert.equal(await grid.locator('img[loading="lazy"]').count(), 12);
      assert.match(await firstPhoto.evaluate((img) => img.currentSrc), /\/images\/portfolio\//);
      if (screenshotDir && [320, 390, 768, 1440, 1920].includes(width)) {
        await page.locator(".hero img").evaluateAll((images) => Promise.all(images.map((img) => img.decode())));
        await page.screenshot({ path: `${screenshotDir}/inicio-${width}.png` });
      }
      console.log(`${width}×${height}: layout dentro da viewport e foto visível na primeira tela`);
    }
    await checkAccessibility(page);
    await page.getByRole("navigation").getByRole("link", { name: "Portfólio" }).click();
    await page.waitForURL("**/#portfolio");
    if (screenshotDir) await page.screenshot({ path: `${screenshotDir}/galeria-1920.png` });
    await tiles.first().scrollIntoViewIfNeeded();
    const scrollY = await page.evaluate(() => window.scrollY);
    await tiles.first().click();
    assert.equal(await dialog.count(), 1);
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).overflow), "hidden");
    await dialog.locator("img").evaluate((img) => img.decode());
    const message = new URL(await dialog.getByRole("link", { name: "Quero algo parecido" }).getAttribute("href"));
    assert.equal(message.hostname, "wa.me");
    assert.equal(message.pathname, "/5511960692955");
    assert.match(message.searchParams.get("text"), /Aniversário floral/);
    await checkAccessibility(page);
    await page.keyboard.press("Shift+Tab");
    assert.equal(await dialog.getByRole("link").evaluate((node) => document.activeElement === node), true);
    await page.keyboard.press("ArrowRight");
    await dialog.getByText(`2 / ${photos.length}`).waitFor();
    await page.keyboard.press("ArrowLeft");
    await dialog.getByText(`1 / ${photos.length}`).waitFor();
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await page.waitForFunction(() => document.activeElement?.matches(".portfolio-tile"));
    assert.equal(await page.evaluate(() => window.scrollY), scrollY);
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).overflow), "visible");

    assert.equal(await page.getByRole("button", { name: "Lembrancinhas", exact: true }).count(), 0);
    for (const category of ["Cenários", "Personalizados", "Toppers", "Amigurumis", "Todos"]) {
      const filter = page.getByRole("button", { name: category, exact: true });
      await filter.click();
      assert.equal(await filter.getAttribute("aria-pressed"), "true");
      const expected = photos.filter((photo) => category === "Todos" || photo.category === category).length;
      assert.equal(await tiles.count(), Math.min(expected, 12));
      while (await page.getByRole("button", { name: "Ver mais trabalhos" }).count()) {
        const before = await tiles.count();
        await page.getByRole("button", { name: "Ver mais trabalhos" }).click();
        assert.equal(await tiles.count(), Math.min(before + 12, expected));
        assert.equal(await tiles.nth(before).evaluate((node) => document.activeElement === node), true);
      }
      assert.equal(await tiles.count(), expected);
      if (category === "Cenários") {
        const newPhotos = photos.filter(({ work }) => work === "Show do Pedro");
        assert.equal(newPhotos.length, 4);
        for (const photo of newPhotos) {
          const tile = grid.getByRole("button", { name: `Ampliar: ${photo.alt}`, exact: true });
          await tile.click();
          const image = dialog.locator("img");
          assert.equal(await image.getAttribute("src"), photo.src);
          await image.evaluate((img) => img.decode());
          await page.keyboard.press("Escape");
          await dialog.waitFor({ state: "hidden" });
        }
      }
    }

    const available = await grid.locator("img").evaluateAll((images) => images.map((img) => img.alt));
    for (const photo of photos) assert.ok(available.includes(photo.alt), photo.src);

    const paths = [...new Set(photos.flatMap((photo) => [photo.src, ...photo.variants.map(({ url }) => url)]))];
    for (let start = 0; start < paths.length; start += 16) {
      await Promise.all(paths.slice(start, start + 16).map(async (path) => {
        const response = await page.request.head(base + path);
        assert.equal(response.status(), 200, path);
        assert.match(response.headers()["content-type"], /^image\//);
        if (path.startsWith("/images/portfolio/")) assert.match(response.headers()["cache-control"], /immutable/);
      }));
    }

    const declared = inventory.filter(({ status }) => status === "galeria");
    assert.deepEqual(declared.map(({ id }) => id).sort(), photos.map(({ id }) => id).sort());
    const instagram = page.getByRole("link", { name: "@criative.may" });
    assert.equal(await instagram.getAttribute("href"), "https://www.instagram.com/criative.may/");
    for (const [label, hash] of [["Sobre", "#quem-sou-eu"], ["Contato", "#contato"]]) {
      await page.getByRole("navigation").getByRole("link", { name: label }).click();
      await page.waitForURL(`**/${hash}`);
      assert.equal(await page.locator(hash).count(), 1);
    }
    for (const label of ["WhatsApp", "Conversar no WhatsApp"]) {
      const href = await page.getByRole("link", { name: label, exact: true }).getAttribute("href");
      assert.equal(new URL(href).pathname, "/5511960692955");
    }

    assert.equal((await page.request.get(base + "/not-a-portfolio-route")).status(), 404);
    for (const path of ["/produtos", "/produtos/topper-personalizado", "/orcamento"]) {
      const response = await page.request.get(base + path, { maxRedirects: 0 });
      assert.equal(response.status(), 308);
      assert.equal(response.headers().location, path === "/orcamento" ? "/#contato" : "/#portfolio");
    }
    const sitemap = await (await page.request.get(base + "/sitemap.xml")).text();
    assert.match(sitemap, /<loc>https:\/\/criative-may\.netlify\.app\/<\/loc>/);
    assert.equal(sitemap.match(/<loc>/g).length, 1);
    assert.match(await (await page.request.get(base + "/robots.txt")).text(), /Sitemap: https:\/\/criative-may\.netlify\.app\/sitemap.xml/);

    const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: "reduce" });
    await phone.goto(base);
    await phone.locator(".portfolio-tile").first().tap();
    const phoneDialog = phone.getByRole("dialog");
    await phoneDialog.locator("img").evaluate((img) => img.decode());
    if (screenshotDir) await phone.screenshot({ path: `${screenshotDir}/lightbox-390.png` });
    const session = await phone.context().newCDPSession(phone);
    const area = await phoneDialog.locator(".lightbox-media").boundingBox();
    const y = Math.round(area.y + area.height / 2);
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 280, y }] });
    await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 175, y }] });
    await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 80, y }] });
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await phoneDialog.getByText(`2 / ${photos.length}`).waitFor();
    await phoneDialog.getByRole("button", { name: "Fechar visualização" }).tap();
    await phoneDialog.waitFor({ state: "hidden" });
    assert.deepEqual(errors, []);
    console.log(`${photos.length} fotos, ${paths.length} URLs de mídia, filtros, lightbox, swipe, contatos, SEO, redirecionamentos e axe verificados.`);
  } finally {
    await browser.close();
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
