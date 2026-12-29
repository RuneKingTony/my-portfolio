import { expect, test } from '@playwright/test';

// Runs against the built site in out/ (see playwright.config.ts).

test('every section renders, the theme toggles and the console stays clean', async ({
  page,
}) => {
  const problems: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text());
  });
  page.on('pageerror', (error) => problems.push(error.message));

  await page.goto('/');

  await expect(
    page.getByRole('heading', { level: 1, name: 'Anthony Nkwa' })
  ).toBeVisible();
  await expect(page.getByRole('figure', { name: 'Departures' })).toBeVisible();
  await expect(page.locator('.map')).toBeVisible();
  for (const name of [
    'About',
    'Experience',
    'Projects',
    'On GitHub',
    'Let’s work together',
  ]) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeAttached();
  }
  await expect(page.locator('.line-section')).not.toHaveCount(0);
  await expect(
    page.getByRole('button', { name: 'Send by email' })
  ).toBeVisible();

  const html = page.locator('html');
  const toggle = page.getByRole('button', { name: 'Switch to light mode' });
  await toggle.click();
  await expect(html).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await expect(html).toHaveAttribute('data-theme', 'dark');

  expect(problems).toStrictEqual([]);
});

test('the blog lists posts and its menu leads back home', async ({ page }) => {
  const problems: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text());
  });
  page.on('pageerror', (error) => problems.push(error.message));

  // The post's image is made up: stand in for Sanity's image CDN.
  await page.route('https://cdn.sanity.io/**', (route) =>
    route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900"/>',
    })
  );

  await page.goto('/');
  await page.getByRole('link', { name: 'Blog', exact: true }).click();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Logbook' })
  ).toBeVisible();

  await page.locator('.post-list a').first().click();
  await expect(page.locator('.post h1')).toBeVisible();
  // These are the fixture's blocks: build with LOGBOOK_SOURCE=fixture.
  const body = page.locator('.post-body');
  for (const part of ['h2', 'ul', 'ol', 'pre[tabindex="0"]', '.ai-wrong']) {
    await expect(body.locator(part).first()).toBeVisible();
  }
  const picture = body.getByRole('img', { name: 'A placeholder picture' });
  await picture.scrollIntoViewIfNeeded();
  await expect(picture).toHaveJSProperty('complete', true);
  const image = await page
    .locator('meta[property="og:image"]')
    .getAttribute('content');
  const preview = await page.request.get(new URL(image ?? '').pathname);
  expect(preview.headers()['content-type']).toBe('image/png');

  await page.getByRole('link', { name: 'About', exact: true }).click();
  await expect(page).toHaveURL('/#about');
  await expect(page.locator('#about')).toBeInViewport();

  const feed = await page.request.get('/rss.xml');
  expect(await feed.text()).toContain('<rss version="2.0">');

  expect(problems).toStrictEqual([]);
});
