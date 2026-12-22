# Plugari • Vitrine interativa

[Visitar a aplicação](https://www.plugari.com.br/) · [Explorar o portfólio](https://www.plugari.com.br/#portfolio)

O visitante pode experimentar quatro tipos de projeto antes de pedir um orçamento. O objetivo é transformar uma conversa abstrata sobre funcionalidades em tarefas concretas que o cliente consegue testar no celular.

![Demonstrações da Plugari em telas de celular e computador](dist/hero.webp)

## Roteiro de demonstração

| Projeto | O que testar |
| --- | --- |
| [Brasa & Pão](dist/brasa.html) | Escolha um lanche, altere os adicionais e confira a sacola. |
| [Move Fit](dist/movefit.html) | Compare as opções de treino e selecione um plano. |
| [Vértice](dist/vertice.html) | Explore os imóveis e abra os detalhes de uma opção. |
| [Orla](dist/orla.html) | Adicione um produto ao carrinho e confira a simulação de compra. |

## Executar localmente

Com Python 3 instalado, rode o comando na raiz do repositório.

```sh
python -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Abra [localhost:8080](http://localhost:8080). Não há etapa de compilação. Use dados fictícios nas demonstrações.

## Decisões técnicas

- HTML, CSS e JavaScript sem framework. Cada demonstração tem sua própria página.
- [config.js](dist/config.js) concentra as ofertas e o campo de WhatsApp, vazio nesta demonstração. Para uma cópia de estudo, deixe a variável `whatsapp` vazia.
- [script.js](dist/script.js) monta a interface das ofertas e codifica o texto do orçamento. O visitante pode revisar a mensagem antes de abrir o WhatsApp.
- A pasta `dist` contém os arquivos estáticos. A publicação na Cloudflare é independente deste repositório.

## Conferência manual

Teste a navegação em tela estreita, a abertura e o fechamento das quatro demonstrações e a edição do pedido de orçamento. Para testar sem entrar em contato, pare antes do envio no WhatsApp.

Este repositório contém apenas a vitrine. Os sistemas internos e os dados operacionais ficam separados.
