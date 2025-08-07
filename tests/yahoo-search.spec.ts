import { test, expect } from '@playwright/test';

/**
 * Teste automatizado com Playwright
 * Objetivo: Validar se a busca por "Pacto Soluções" no Yahoo retorna resultados relevantes.
 *
 * Passos:
 * 1. Acessar https://br.search.yahoo.com
 * 2. Digitar "Pacto Soluções" na busca
 * 3. Pressionar Enter
 * 4. Verificar se os termos aparecem nos resultados
 *
 * Autor: Adryele Moreira
 * Data: 06/08/2025
 */

test('Buscar "Pacto Soluções" no Yahoo', async ({ page }) => {
  await page.goto('https://br.search.yahoo.com');
  await page.fill('input[name="p"]', 'Pacto Soluções');
  await page.keyboard.press('Enter');
  await page.waitForSelector('#web');
  const results = await page.locator('#web').innerText();
  expect(results).toContain('Pacto');
  expect(results).toContain('Soluções');
});
