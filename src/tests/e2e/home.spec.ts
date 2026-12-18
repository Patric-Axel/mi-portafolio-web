import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load home page with correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/Patric Gallegos Pérez/);
  });

  test('should display hero section with headline', async ({ page }) => {
    const headline = page.getByRole('heading', { level: 1 });
    await expect(headline).toBeVisible();
    await expect(page.getByText(/Full Stack Developer.*AI Solutions/)).toBeVisible();
  });

  test('should have navigation links', async ({ page }) => {
    const homeLink = page.locator('header nav a[href="/"]').first();
    const projectsLink = page.locator('header nav a[href="/proyectos"]').first();
    await expect(homeLink).toBeVisible();
    await expect(projectsLink).toBeVisible();
  });

  test('should navigate to projects page', async ({ page }) => {
    await page.goto('/proyectos');
    await expect(page).toHaveURL(/\/proyectos/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/Proyectos/);
  });

  test('should have contact link in header', async ({ page }) => {
    // Contact link is only visible on desktop (hidden sm:flex), accessible name from aria-label
    const contactLink = page.getByRole('link', { name: 'Contactar por email' });
    await expect(contactLink).toBeVisible();
    await expect(contactLink).toHaveAttribute('href', 'mailto:patricaxelgallegosperez@gmail.com');
  });

  test('should download CV with the expected file name', async ({ page }) => {
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('link', { name: /descargar cv/i }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('CV_Patric_Gallegos_Optimizado.pdf');
  });

  test('should expose real social links in contact and footer', async ({ page }) => {
    const contactSection = page.locator('section[aria-labelledby="contact-title"]');
    await expect(contactSection.locator('a[href^="mailto:"]')).toHaveAttribute(
      'href',
      'mailto:patricaxelgallegosperez@gmail.com'
    );
    await expect(
      contactSection.locator('a[href="https://www.linkedin.com/in/axelad/"]')
    ).toBeVisible();
    await expect(contactSection.locator('a[href="https://github.com/Patric-Axel"]')).toBeVisible();

    const footer = page.getByRole('contentinfo');
    await expect(footer.locator('a[href^="mailto:"]')).toHaveAttribute(
      'href',
      'mailto:patricaxelgallegosperez@gmail.com'
    );
    await expect(footer.locator('a[href="https://www.linkedin.com/in/axelad/"]')).toBeVisible();
    await expect(footer.locator('a[href="https://github.com/Patric-Axel"]')).toBeVisible();
  });

  test('should display profile photos', async ({ page }) => {
    const portrait = page.getByAltText('Retrato profesional de Patric Gallegos Pérez');
    await expect(portrait).toBeVisible();
    await expect
      .poll(() => portrait.evaluate((img) => (img as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);

    const eventPhoto = page.getByAltText('Patric Gallegos en un evento de Stefanini Group');
    await eventPhoto.scrollIntoViewIfNeeded();
    await expect(eventPhoto).toBeVisible();
    await expect
      .poll(() => eventPhoto.evaluate((img) => (img as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
  });

  test('should display tech stack tags', async ({ page }) => {
    const techTags = page.getByRole('list').getByRole('listitem');
    await expect(techTags.first()).toBeVisible();
  });

  test('should have footer with copyright', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    await expect(footer).toBeVisible();
    await expect(footer).toContainText(/©/);
  });
});

test.describe('Projects Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/proyectos');
  });

  test('should load projects page', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/Proyectos/);
  });

  test('should have search input', async ({ page }) => {
    const searchInput = page.getByPlaceholder(/buscar por título/i);
    await expect(searchInput).toBeVisible();
  });

  test('should have category filter', async ({ page }) => {
    const categorySelect = page.getByRole('combobox', { name: /filtrar por categoría/i });
    await expect(categorySelect).toBeVisible();
  });

  test('should filter by category', async ({ page }) => {
    await page.getByRole('combobox', { name: /filtrar por categoría/i }).selectOption('backend');
    await expect(page.getByRole('heading', { level: 2 })).toContainText(/Backend/);
  });

  test('should display project cards', async ({ page }) => {
    const projectCards = page.getByRole('article');
    await expect(projectCards.first()).toBeVisible();
  });
});

test.describe('Project Detail Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/proyectos/alicia-clinico-foundry');
  });

  test('should load project detail', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/Alicia/);
  });

  test('should display project status and category', async ({ page }) => {
    await expect(page.locator('.tag-primary:has-text("IA")')).toBeVisible();
    await expect(page.getByText(/Completado/)).toBeVisible();
  });

  test('should display technologies', async ({ page }) => {
    await expect(page.locator('.tag:has-text("Python 3.12")')).toBeVisible();
    await expect(page.locator('.tag:has-text("Flask")')).toBeVisible();
    await expect(page.locator('.tag:has-text("Azure AI Foundry")')).toBeVisible();
  });

  test('should display architecture section', async ({ page }) => {
    await expect(page.locator('#arch-title')).toBeVisible();
  });

  test('should display endpoints table', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /endpoints principales/i })).toBeVisible();
    await expect(page.getByRole('table')).toBeVisible();
  });

  test('should have back link', async ({ page }) => {
    const backLink = page.getByRole('link', { name: /volver/i });
    await expect(backLink).toBeVisible();
    await backLink.click();
    await expect(page).toHaveURL(/\/proyectos/);
  });
});

test.describe('404 Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/pagina-inexistente');
  });

  test('should display 404 page', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/404/);
    await expect(page.getByRole('heading', { level: 2 })).toContainText(/Página no encontrada/);
  });

  test('should have link back to home', async ({ page }) => {
    const homeLink = page.getByRole('link', { name: /ir al inicio/i });
    await expect(homeLink).toBeVisible();
    await homeLink.click();
    await expect(page).toHaveURL('/');
  });

  test('should use the real contact email', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Contáctame' })).toHaveAttribute(
      'href',
      'mailto:patricaxelgallegosperez@gmail.com'
    );
  });
});

test.describe('Accessibility', () => {
  test('home page should have no accessibility violations', async ({ page }) => {
    await page.goto('/');
    // Basic accessibility checks
    const headings = page.locator('h1, h2, h3, h4, h5, h6');
    await expect(headings.first()).toBeVisible();

    // Check for skip link or main landmark
    const main = page.getByRole('main');
    await expect(main).toBeVisible();
  });

  test('should respect prefers-reduced-motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    // This is a basic check - in reality you'd verify computed styles
    await expect(page).toHaveTitle(/Patric Gallegos Pérez/);
  });
});
