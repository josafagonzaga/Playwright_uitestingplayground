# Playwright UI Testing Playground

Projeto de automacao E2E com Playwright e TypeScript para praticar testes no site [UI Testing Playground](https://uitestingplayground.com).

O objetivo e validar interacoes comuns em aplicacoes web, como carregamento de pagina, clique em botoes, IDs dinamicos e alteracao de texto via input.

## Tecnologias

- Playwright
- TypeScript
- ESLint
- Prettier
- GitHub Actions

## Estrutura

```text
tests/
  data/        Dados e textos esperados usados pelos testes
  e2e/         Especificacoes E2E
  fixtures/    Fixtures customizadas do Playwright
  pages/       Page Objects com seletores, acoes e validacoes
```

## Cenarios Automatizados

- Validar carregamento da pagina inicial do UI Testing Playground.
- Clicar no botao que ignora clique via DOM.
- Clicar em um botao com ID dinamico sem usar o atributo `id`.
- Alterar o nome de um botao a partir de um texto digitado no input.
- Clicar em botao identificado por classe composta e validar alerta.
- Aguardar botao exibido apos atraso de carregamento.
- Aguardar conteudo carregado por requisicao AJAX.
- Validar secoes e links principais da pagina Resources.
- Validar os destinos dos links principais da pagina Resources.

## Instalacao

Instale as dependencias do projeto:

```bash
npm install
```

Instale os browsers do Playwright:

```bash
npx playwright install
```

## Como Rodar Os Testes

Rodar todos os testes em modo headless:

```bash
npm test
```

Rodar os testes com navegador visivel:

```bash
npm run test:headed
```

Rodar os testes pela interface do Playwright:

```bash
npm run test:ui
```

Abrir o relatorio HTML:

```bash
npm run report
```

## Qualidade

Verificar formatacao:

```bash
npm run format:check
```

Formatar arquivos automaticamente:

```bash
npm run format
```

Rodar ESLint:

```bash
npm run lint
```

Validar TypeScript:

```bash
npm run typecheck
```

Rodar todas as validacoes de qualidade:

```bash
npm run quality
```

Rodar qualidade e testes, simulando o pipeline localmente:

```bash
npm run ci
```

## CI/CD

O projeto possui workflow do GitHub Actions em:

```text
.github/workflows/playwright.yml
```

O pipeline roda automaticamente em `push` e `pull_request` para a branch `main`.

Etapas executadas no CI:

- Instalar dependencias com `npm ci`.
- Instalar browsers do Playwright.
- Rodar Prettier, ESLint e TypeScript check.
- Rodar os testes E2E.
- Salvar o `playwright-report` como artifact.

## Padroes Do Projeto

- Os testes ficam em `tests/e2e`.
- Page Objects ficam em `tests/pages`.
- Dados de teste ficam em `tests/data`.
- Fixtures ficam em `tests/fixtures`.
- Validacoes reutilizaveis podem ficar nos Page Objects.
- Os specs devem descrever o fluxo do teste de forma simples e legivel.

## Proximos Passos

- Adicionar mais cenarios do UI Testing Playground.
- Criar testes para fluxos com espera dinamica.
- Explorar cenarios com upload, download e alertas.
- Publicar o projeto no GitHub.
