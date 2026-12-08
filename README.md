# PokéDex — React + TypeScript

Aplicação web interativa desenvolvida como desafio de desenvolvimento Front-end (Avança Tech), consumindo dados reais da [PokéAPI](https://pokeapi.co/) sem armazenamento estático de Pokémon.

**Demo online:** https://pokedex-git-main-giinagro.vercel.app

---

## Funcionalidades

- **Busca por nome ou número:** consulta direta na PokéAPI (ex.: `pikachu` ou `25`) com envio por botão ou tecla `Enter`.
- **Ficha completa do Pokémon:** exibição da arte oficial, nome, número de identificação (`#ID`), tipos, altura (em metros), peso (em quilogramas) e lista de habilidades.
- **Estatísticas base:** barras visuais proporcionais para **HP**, **Ataque** e **Defesa**.
- **Navegação sequencial:** botões **Anterior** e **Próximo** para percorrer a PokéDex por ID.
- **Tema dinâmico por tipo:** as cores de destaque do cartão e das barras mudam automaticamente conforme o tipo principal do Pokémon.
- **Modo Shiny:** alternância entre a arte oficial padrão e a versão Shiny (`front_shiny`).
- **Favoritos com LocalStorage:** possibilidade de salvar e remover Pokémon favoritos, mantendo os dados persistidos no navegador.
- **Catálogo e filtros por tipo:** listagem interativa de Pokémon com filtro por tipo (`Fire`, `Water`, `Electric`, `Grass`, entre outros).
- **Tratamento de estados e erros:** indicador visual de carregamento e mensagens claras para campo vazio, Pokémon não encontrado (`404`) ou falha de conexão.

---

## Tecnologias Utilizadas

- **React** (com Hooks `useState` e `useEffect`)
- **TypeScript**
- **Vite**
- **CSS3** (layout responsivo)
- **Fetch API** (`async` / `await`)
- **PokéAPI v2**

---

## Estrutura de Pastas

```text
src/
├── components/
│   ├── Header.tsx          # Cabeçalho e identidade visual da PokéDex
│   └── SearchBar.tsx       # Campo de busca controlado e botão de pesquisa
├── services/
│   └── pokemonService.ts   # Requisições HTTP para a PokéAPI e tratamento de erros
├── types/
│   └── pokemon.ts          # Interfaces TypeScript dos dados retornados pela API
├── App.tsx                 # Estado principal, regras de exibição e recursos extras
├── App.css                 # Estilização dos componentes e responsividade
└── index.css               # Reset global e estilos base
