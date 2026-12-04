# Açaí da Bibi — Landing Page

Landing page para uma açaiteria fictícia chamada **Açaí da Bibi**, desenvolvida
como projeto da disciplina de Desenvolvimento Web.

## Aluno
Eric G. Andrade

## Sobre o projeto
O site apresenta o cardápio, a história da açaiteria e informações de contato,
com identidade visual (cores e logo) baseada na marca "Açaí da Bibi". A
navegação principal acontece em uma única página (`index.html`), com uma
página complementar para o cardápio completo.

## Tecnologias, bibliotecas e plug-ins utilizados

- **HTML5** semântico (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3** — variáveis de cor, Flexbox, Grid, media queries (responsividade)
- **Bootstrap 5.3.3** (via CDN) — navbar responsiva com menu hambúrguer
- **JavaScript** (vanilla):
  - Botão "voltar ao topo" (aparece/some conforme a rolagem da página)
  - Destaque automático do link do menu conforme a seção visível na tela
    (via `IntersectionObserver`)
- **jQuery 3.7.1** (via CDN)
- **jQuery Mask Plugin 1.14.16** (via CDN) — máscara automática no campo de
  telefone do formulário de contato: `(00) 00000-0000`

## Como executar o projeto

Não há instalação nem build necessários — é um site estático.

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` diretamente no navegador (duplo clique),
   ou use a extensão "Live Server" no VSCode para abrir com recarregamento
   automático.
3. Todas as bibliotecas (Bootstrap, jQuery, jQuery Mask) são carregadas via
   CDN — é necessário estar conectado à internet para que o site funcione
   com todo o estilo e interatividade.

## Principais telas e funcionalidades

- **Home (`index.html`)**: cabeçalho com navbar responsiva (Bootstrap),
  seção de abertura (Hero) com a logo, cardápio em destaque dividido em
  "Mais Vendidos" e "Deliciosos", seção Sobre, formulário de contato com
  máscara de telefone automática, e botão flutuante para voltar ao topo.
- **Cardápio completo (`pages/cardapio.html`)**: todos os produtos com
  foto, descrição e tamanhos (200ml / 300ml / 500ml) com preços.

## Estrutura de pastas
projeto-web/
├── index.html
├── /pages
│ ├── cardapio.html
│ ├── contato.html
│ └── sobre.html
├── /css
│ └── style.css
├── /js
│ └── script.js
└── README.md