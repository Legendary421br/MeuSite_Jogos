# Meus Jogos Favoritos

Site estático em português para apresentar alguns jogos favoritos, compartilhar o que cada história significa e receber sugestões de outros jogos.

## O que o site demonstra

- HTML semântico com `header`, `nav`, `main`, `section`, `article` e `footer`.
- CSS com Flexbox, Grid, paleta consistente e adaptação para telas menores.
- JavaScript para controlar a música, curtir jogos, validar o formulário e animar a entrada.
- Imagens, GIFs e vídeo usados como recursos locais do projeto.

## Estrutura

```text
MeuSite_Jogos/
├── index.html
├── Style.css
├── script.js
├── Audio/
├── Background/
├── Imagens/
└── Versoes_Anteriores/
```

## Abrir localmente

Abra `index.html` no navegador. Clique em **Entrar** para ver a animação e iniciar a música. O botão **Som** pausa ou retoma a música.

## Publicar com GitHub Pages

Para ativar a publicação deste repositório, abra **Settings → Pages**. Em **Build and deployment**, escolha **Deploy from a branch**, selecione a branch `main` e a pasta `/(root)`, e salve. O endereço do site será `https://legendary421br.github.io/MeuSite_Jogos/`.

## Observações

- As curtidas são guardadas no `localStorage` do navegador de cada visitante. Não formam um contador compartilhado entre visitantes.
- O formulário confirma o voto na página, mas não envia nem armazena dados em um servidor.
- `Versoes_Anteriores/` contém a cópia mais recente disponível e uma nota sobre as versões antigas; não é um histórico exato de commits.
