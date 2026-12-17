# Livro de Receitas

Projeto desenvolvido para a unidade curricular de PWAFE, com o tema 2: um livro de receitas.

## Grupo

- Ricardo
- Martim

## Responsabilidades

- Ricardo:
PaginaReceitas.tsx.
PaginaDetalheReceita.tsx.
ApiReceitas.tsx
CartaoReceita.tsx
receita.tsx

- Martim:
PaginaListaPessoal.tsx
listaPerfil.tsx
Botao.tsx
PaginaReceitas.tsx (Botões, barra de pesquisa e algumas outras pequenas mudanças)

## Interface de programação

O projeto utiliza a API pública [DummyJSON Recipes](https://dummyjson.com/recipes) para obter os dados das receitas.

## Funcionalidades concluídas

- Listagem de receitas obtidas da API DummyJSON.
- Página de detalhe de uma receita, carregada pelo identificador.
- Apresentação da imagem, tempos de preparação e cozedura, ingredientes e instruções.
- Estados de carregamento, erro e lista vazia.
- Interface adaptável a ecrãs mais pequenos.

## Tecnologias

- React e TypeScript
- Vite
- Tailwind CSS

## Executar o projeto

O código da aplicação encontra-se na pasta `livro-receitas-pwaf`. A partir da raiz do repositório, executa:

```bash
cd livro-receitas-pwaf
npm install
npm run dev
```

Para validar a compilação de produção:

```bash
npm run build
```
