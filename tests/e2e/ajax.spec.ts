import { ajaxPageData } from '../data/ajax.data';
import { test } from '../fixtures/pages.fixture';

test('deve aguardar dados carregados por AJAX', async ({ ajaxPage }) => {
  await ajaxPage.goto();
  await ajaxPage.expectLoaded(ajaxPageData);

  await ajaxPage.loadAjaxData();

  await ajaxPage.expectLoadedData(ajaxPageData.loadedText);
});
