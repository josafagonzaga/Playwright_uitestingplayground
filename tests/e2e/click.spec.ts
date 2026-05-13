import { clickPageData } from '../data/click.data';
import { test } from '../fixtures/pages.fixture';

test('deve clicar no botao que ignora clique via DOM', async ({ clickPage }) => {
  await clickPage.goto();
  await clickPage.expectLoaded(clickPageData);

  await clickPage.clickButtonThatIgnoresDomClick();

  await clickPage.expectButtonClicked();
});
