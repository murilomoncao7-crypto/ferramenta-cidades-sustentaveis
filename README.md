# DESENVOLVIMENTO DE UMA FERRAMENTA TECNOLÓGICA PARA CIDADES SUSTENTÁVEIS: UM GUIA EDUCATIVO PARA ESTUDANTES DE TECNOLOGIA

## Resumo do projeto

Este projeto é uma aplicação web no estilo rede social educativa para vídeos curtos sobre reciclagem, reutilização e descarte correto de materiais. A proposta é apresentar conteúdos simples, organizados por categorias, com feed, publicações, curtidas, comentários e interação simulada no navegador.

## Objetivo

Promover conscientização ambiental usando tecnologia e um formato semelhante a redes sociais. A aplicação busca aproximar estudantes de tecnologia de práticas sustentáveis que podem ser aplicadas no cotidiano e em cidades mais responsáveis.

## Relação com o ODS 12

O projeto está relacionado ao ODS 12 da ONU: Consumo e Produção Responsáveis. Ele incentiva o consumo consciente, a redução de resíduos, a reciclagem, a reutilização de materiais e o descarte correto de itens que podem causar impactos ambientais.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- LocalStorage
- Programação Orientada a Objetos
- Estrutura de Dados: Pilha

## Como executar

Basta abrir o arquivo `index.html` no navegador. Não é necessário instalar bibliotecas externas nem configurar servidor.

## Como a pilha foi aplicada

O feed usa a classe `PilhaFeed` para controlar a ordem das postagens.

Novas postagens entram na estrutura com o método `push()`, sendo colocadas no topo da pilha. Como a lógica usada é LIFO, Last In, First Out, a postagem mais recente aparece primeiro no feed e as mais antigas aparecem abaixo.

O método `getAll()` retorna as postagens na ordem correta de exibição, da mais recente para a mais antiga, e essa lista é usada para renderizar os cards na tela.

## Funcionalidades implementadas

- Feed educativo
- Login e cadastro simulado
- Publicação apenas para usuários logados
- Curtidas
- Comentários
- Visualização de comentários
- Categorias
- Filtro por categoria
- Busca por título ou descrição
- Persistência com LocalStorage
- Estrutura de feed baseada em pilha
- Botão para limpar dados simulados

## Possíveis melhorias futuras

- Backend real
- Banco de dados
- Upload real de vídeos
- Moderação de conteúdo
- Sistema de denúncia
- Ranking de postagens educativas
- Gamificação sustentável
