import { resourcesPageData } from '../data/resources.data';
import { test } from '../fixtures/pages.fixture';

test('deve exibir secoes e links principais da pagina Resources', async ({ resourcesPage }) => {
  await resourcesPage.goto();
  await resourcesPage.expectLoaded(resourcesPageData);

  await resourcesPage.expectSectionsVisible(resourcesPageData.sections);
  await resourcesPage.expectResourceLinksVisible(resourcesPageData.links);
});

test('deve validar os destinos dos links principais da pagina Resources', async ({
  resourcesPage,
}) => {
  await resourcesPage.goto();
  await resourcesPage.expectLoaded(resourcesPageData);

  await resourcesPage.expectResourceLinksTargets(resourcesPageData.links);
});
