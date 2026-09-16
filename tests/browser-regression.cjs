/* Run with Playwright available via NODE_PATH and optional CHROME_PATH / BASE_URL.
   This suite intercepts window.open: no WhatsApp message is sent. */
const assert = require('node:assert/strict');
const engines = require('playwright');

(async () => {
  const engine = process.env.BROWSER || 'chromium';
  const browser = await engines[engine].launch({ executablePath: engine === 'chromium' ? process.env.CHROME_PATH || undefined : undefined });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const base = process.env.BASE_URL || 'http://127.0.0.1:3000';
  const go = async path => { await page.goto(base + path); await page.getByRole('button', { name: 'Quero este', exact: true }).first().waitFor(); };
  const active = () => page.locator('dialog[open]');
  const checkLock = async locked => {
    await page.waitForFunction(expected => (getComputedStyle(document.documentElement).overflow === 'hidden') === expected, locked);
    assert.equal(await page.locator('dialog[open]').count(), locked ? 1 : 0);
    assert.equal(await page.evaluate(() => document.body.style.overflow), '');
    if (!locked) {
      // Allow WebKit to end the previous wheel gesture and commit the closed top layer.
      await page.waitForTimeout(300);
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await page.mouse.move(5, 300);
      await page.mouse.wheel(0, 400);
      await page.waitForFunction(() => window.scrollY > 0);
    }
  };
  const openProduct = async index => {
    await page.getByRole('button', { name: 'Quero este', exact: true }).nth(index).click();
    await active().waitFor();
    await checkLock(true);
  };
  await go('/');
  assert.equal(await page.locator('#portfolio img').count(), 12);
  assert.equal(await page.locator('#portfolio img:not([loading="lazy"])').count(), 0);
  for (let round = 0; round < 2; round++) for (let index = 0; index < 6; index++) {
    await openProduct(index);
    if (index % 3 === 0) await active().getByRole('button', { name: 'Fechar orçamento' }).click();
    else if (index % 3 === 1) await page.mouse.click(4, 4);
    else await page.keyboard.press('Escape');
    await checkLock(false);
    assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Quero este');
  }
  await openProduct(0);
  await active().getByLabel('Tema da festa').fill('Sereia & coração');
  await active().getByLabel('Nome', { exact: true }).fill('Alice');
  await active().getByLabel('Idade', { exact: true }).fill('3');
  await active().getByRole('button', { name: 'Solicitar pelo WhatsApp' }).click();
  assert.match(await active().innerText(), /Preencha este campo/);
  await active().getByLabel('Telefone').fill('11999999999');
  await active().getByLabel('Forma de recebimento').selectOption('Retirada');
  await active().getByLabel('Observações').fill('Laço rosa\nCom carinho');
  await page.evaluate(() => { window.open = url => { window.__whatsapp = url; return null; }; });
  await active().getByRole('button', { name: 'Solicitar pelo WhatsApp' }).click();
  let message = await page.evaluate(() => new URL(window.__whatsapp).searchParams.get('text'));
  for (const value of ['Tema da festa: Sereia & coração', 'Nome: Alice', 'Idade: 3', 'Telefone: 11999999999', 'Forma de recebimento: Retirada', 'Laço rosa\nCom carinho']) assert.ok(message.includes(value));
  await page.screenshot({ path: '/tmp/may-desktop-form.png' });
  await active().getByRole('link').click(); // Client navigation while dialog was open.
  await page.waitForURL('**/produtos/topper-personalizado');
  await checkLock(false);
  await go('/');

  for (const filter of ['Todos', 'Toppers', 'Cenários', 'Lembrancinhas', 'Personalizados', 'Amigurumis']) {
    await page.locator('#portfolio').getByRole('button', { name: filter, exact: true }).click();
    const thumbs = page.locator('#portfolio button[aria-label^="Ampliar:"]');
    assert.ok(await thumbs.count() > 0);
    await thumbs.first().click();
    await checkLock(true);
    for (let tab = 0; tab < 5; tab++) {
      await page.keyboard.press('Tab');
      assert.equal(await active().evaluate(el => el.contains(document.activeElement)), true);
    }
    const first = await active().locator('img').getAttribute('alt');
    await active().getByRole('button', { name: 'Próxima fotografia', exact: true }).click();
    assert.notEqual(await active().locator('img').getAttribute('alt'), first);
    await page.keyboard.press('ArrowLeft');
    assert.equal(await active().locator('img').getAttribute('alt'), first);
    await page.keyboard.press('ArrowRight');
    await active().getByRole('button', { name: 'Fotografia anterior', exact: true }).click();
    assert.equal(await active().locator('img').getAttribute('alt'), first);
    await page.keyboard.press('Escape');
    await checkLock(false);
    assert.match(await page.evaluate(() => document.activeElement.getAttribute('aria-label')), /^Ampliar:/);
  }
  await page.locator('#portfolio').getByRole('button', { name: 'Todos', exact: true }).click();
  await page.locator('#portfolio').scrollIntoViewIfNeeded();
  await page.screenshot({ path: '/tmp/may-portfolio-desktop.png' });
  await page.getByRole('button', { name: 'Ver mais fotografias' }).click();
  assert.equal(await page.locator('#portfolio img').count(), 24);

  await page.setViewportSize({ width: 390, height: 844 });
  await go('/');
  for (let index = 0; index < 6; index++) {
    console.log(`Mobile flow ${index + 1}/6`);
    await openProduct(index);
    const box = await active().boundingBox();
    assert.equal(box.x, 0); assert.equal(box.y, 0); assert.equal(box.width, 390); assert.equal(box.height, 844);
    assert.equal(await active().evaluate(el => el.scrollWidth > el.clientWidth), false);
    if (index === 0) {
      await active().getByLabel('Tema da festa').fill('Arco-íris & diversão');
      await active().getByLabel('Nome', { exact: true }).fill('João');
      await active().getByLabel('Idade', { exact: true }).fill('5');
      await active().getByLabel('Telefone').fill('11988887777');
      await active().getByLabel('Forma de recebimento').selectOption('Entrega');
      await active().getByLabel('Observações').fill('Acentos: coração\nSegunda linha');
      await page.screenshot({ path: '/tmp/may-mobile-form.png' });
      await page.setViewportSize({ width: 1200, height: 800 });
      assert.equal(await page.locator('dialog[open]').count(), 1);
      assert.equal(await active().getByLabel('Nome', { exact: true }).inputValue(), 'João');
      await page.setViewportSize({ width: 390, height: 420 });
      await active().getByLabel('Observações').focus();
      await active().getByRole('button', { name: 'Continuar →' }).scrollIntoViewIfNeeded();
      await page.setViewportSize({ width: 390, height: 844 });
    } else if (index === 1) {
      await active().getByLabel('Tema da festa').fill('Dinossauros');
      await active().getByLabel('Data da festa').fill('2026-12-20');
      await active().getByLabel('Horário da festa').fill('15:00');
      await active().getByLabel('Bairro da festa').fill('Centro');
    } else if (index === 2) {
      await active().getByLabel('Tema da festa').fill('Espaço');
      await active().getByLabel('Público').selectOption('Kids');
      await active().getByLabel('Modelo').selectOption('Kit pintura');
      await active().getByLabel(/^Quantidade/).fill('20');
      await active().getByLabel('Detalhes do tema').fill('Astronauta');
    } else if (index === 3) {
      await active().getByLabel('Personagem ou inspiração').fill('Ursinho');
      await active().getByLabel(/^Quantidade/).fill('1');
    } else if (index === 4) {
      assert.ok(!(await active().innerText()).includes('Mochila'));
      await active().getByLabel('Modelo').selectOption('Caixa milk');
      await active().getByLabel(/^Quantidade/).fill('15');
      await active().getByLabel('Tema da festa').fill('Jardim');
    } else {
      await active().getByRole('checkbox', { name: 'Topper', exact: true }).check();
      await active().getByLabel('Tema da festa').fill('Sereia');
    }
    await active().getByRole('button', { name: 'Continuar →' }).click();
    await page.waitForURL('**/orcamento');
    await checkLock(false);
    const edit = page.getByRole('link', { name: 'Editar personalização' }).nth(index);
    await edit.click();
    await active().waitFor();
    await checkLock(true);
    if (index === 0) {
      assert.equal(await active().getByLabel('Nome', { exact: true }).inputValue(), 'João');
      await active().getByLabel('Idade', { exact: true }).fill('6');
    }
    await active().getByRole('button', { name: 'Salvar e ver resumo' }).click();
    await page.waitForURL('**/orcamento');
    await checkLock(false);
    assert.equal(await page.getByRole('link', { name: 'Editar personalização' }).count(), index + 1);
    await go('/');
  }
  await page.goto(base + '/orcamento');
  await page.getByRole('link', { name: 'Editar personalização' }).first().waitFor();
  await page.evaluate(() => { window.open = url => { window.__whatsapp = url; return null; }; });
  await page.getByRole('button', { name: /WhatsApp/ }).click();
  message = await page.evaluate(() => new URL(window.__whatsapp).searchParams.get('text'));
  for (const value of ['Tema da festa: Arco-íris & diversão', 'Nome: João', 'Idade: 6', 'Telefone: 11988887777', 'Forma de recebimento: Entrega', 'Acentos: coração\nSegunda linha']) assert.ok(message.includes(value));
  assert.ok(!message.includes('Cores desejadas:'));
  await page.screenshot({ path: '/tmp/may-mobile-summary.png' });
  await go('/');
  await openProduct(0);
  await active().getByLabel('Nome', { exact: true }).fill('Rascunho');
  await active().getByRole('button', { name: 'Voltar', exact: true }).click();
  await checkLock(false);
  await openProduct(0);
  assert.equal(await active().getByLabel('Nome', { exact: true }).inputValue(), 'Rascunho');
  await page.keyboard.press('Escape');
  await checkLock(false);
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    await page.locator('#portfolio button[aria-label^="Ampliar:"]').first().click();
    await checkLock(true);
    await active().locator('img').evaluate(img => new Promise((resolve, reject) => {
      if (img.complete) return img.naturalWidth ? resolve() : reject(new Error('Broken image'));
      img.onload = resolve; img.onerror = reject;
    }));
    if (width === 390) {
      const before = await active().locator('img').getAttribute('alt');
      const region = active().locator('.touch-pan-y');
      await region.evaluate(el => {
        for (const [type, property, x, y] of [['touchstart', 'touches', 300, 200], ['touchend', 'changedTouches', 100, 205]]) {
          const event = new Event(type, { bubbles: true });
          Object.defineProperty(event, property, { value: [{ clientX: x, clientY: y }] });
          el.dispatchEvent(event);
        }
      });
      assert.notEqual(await active().locator('img').getAttribute('alt'), before);
      await page.screenshot({ path: '/tmp/may-lightbox-mobile.png' });
    }
    await active().getByRole('button', { name: 'Fechar fotografia' }).click();
    await checkLock(false);
  }
  // Concurrent native dialogs: closing one must not unlock the background of the other.
  await page.evaluate(() => { document.querySelectorAll('.quote-dialog')[0].showModal(); document.querySelectorAll('.quote-dialog')[1].showModal(); });
  await page.evaluate(() => document.querySelectorAll('.quote-dialog')[1].close());
  await checkLock(true);
  await page.evaluate(() => document.querySelectorAll('.quote-dialog')[0].remove());
  await checkLock(false);
  assert.deepEqual(errors, []);
  console.log('PASS: desktop/mobile forms, six summaries and edits, WhatsApp encoding, filters, lightbox, swipe, focus, resize, repeated/concurrent/unmounted scroll locks, 320–1440px overflow.');
  await browser.close();
})().catch(error => { console.error(error); process.exit(1); });
