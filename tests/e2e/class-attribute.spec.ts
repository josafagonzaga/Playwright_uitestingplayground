import { classAttributePageData } from '../data/classAttribute.data';
import { test } from '../fixtures/pages.fixture';

test('deve clicar no botao primario usando classe composta', async ({ classAttributePage }) => {
  await classAttributePage.goto();
  await classAttributePage.expectLoaded(classAttributePageData);

  await classAttributePage.clickPrimaryButtonAndExpectAlert(classAttributePageData.alertMessage);
});
