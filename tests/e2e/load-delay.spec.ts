import { loadDelayPageData } from '../data/loadDelay.data';
import { test } from '../fixtures/pages.fixture';

test('deve aguardar o botao aparecer apos atraso de carregamento', async ({ loadDelayPage }) => {
  await loadDelayPage.goto();
  await loadDelayPage.expectLoaded(loadDelayPageData);

  await loadDelayPage.clickDelayedButton();

  await loadDelayPage.expectButtonVisible();
});
