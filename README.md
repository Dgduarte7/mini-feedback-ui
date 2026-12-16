# Feedback UI

Tela de avaliação de atendimento: o usuário escolhe uma nota e recebe uma mensagem de agradecimento.

**[▶ Ver ao vivo](https://dgduarte7.github.io/mini-feedback-ui/)**

## Como funciona
Um único evento de clique no container das notas identifica qual opção foi escolhida (delegação de eventos). Ao enviar, o conteúdo do painel é trocado por uma mensagem com a nota escolhida.

## O que pratiquei
- Delegação de eventos (um só `addEventListener` para várias opções)
- Navegação pelo DOM (`parentNode`, `nextElementSibling`)
- Template strings para gerar HTML
- Ícones com Font Awesome

## Tecnologias
HTML5 · CSS3 · JavaScript (sem bibliotecas)

## Estrutura
```
index.html   estrutura da página
style.css    visual e animações
script.js    interação (comentado linha a linha)
```

## Como rodar
Abra o `index.html` no navegador. Não precisa instalar nada.

## Créditos
Exercício feito a partir do curso **50 Projects in 50 Days** (Brad Traversy e Florin Pop), com comentários e anotações em português.

---
Feito por **Douglas Duarte** · [Outros projetos](https://github.com/Dgduarte7)
