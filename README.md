# 🐶 Mundo Pet — Agenda de Atendimentos

Sistema de agendamento para pet shop, desenvolvido como desafio do curso de Desenvolvedor Front-end da Rocketseat. Permite cadastrar atendimentos, ver a agenda separada por dia e por período (manhã, tarde e noite) e remover agendamentos.

<!-- Se quiser, cole aqui o link do repositório ou da versão publicada -->

## 📸 Preview

![Agenda do dia](docs/agenda-do-dia.png)

![Formulário de novo agendamento](docs/novo-agendamento.png)

![Demonstração em GIF](docs/demo.gif)

## ✨ Funcionalidades

- Agendar um atendimento informando tutor, pet, telefone, descrição do serviço, data e hora
- Ver os agendamentos do dia escolhido, organizados em **Manhã (09h-12h)**, **Tarde (13h-18h)** e **Noite (19h-21h)**
- Trocar a data para consultar outros dias
- Remover um agendamento (o cartão só some da tela depois que o servidor confirma a exclusão)
- Data e hora do formulário preenchidas automaticamente com o momento atual

## 📋 Regras de negócio

- Não é possível agendar dois atendimentos no **mesmo dia e horário**
- Não é possível agendar fora do horário de funcionamento
- Os dados ficam salvos mesmo depois de recarregar a página

## 🛠️ Tecnologias

- HTML5 e CSS3
- JavaScript (ES Modules)
- [Webpack 5](https://webpack.js.org/) para empacotar o projeto
- [Day.js](https://day.js.org/) para trabalhar com datas
- [json-server](https://github.com/typicode/json-server) como API simulada

## 🚀 Como rodar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado

### Passo a passo

1. Clone o repositório e entre na pasta:

```bash
git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
cd NOME-DO-REPOSITORIO
```

2. Instale as dependências:

```bash
npm install
```

3. Em um terminal, inicie a API (json-server) na porta 3333:

```bash
npx json-server --watch server.json --port 3333
```

4. Em **outro terminal**, inicie o projeto:

```bash
npm start
```

<!-- Confirme no package.json se o nome do script é "start" -->

5. Abra `http://localhost:3000` no navegador.

> Os dois terminais precisam ficar abertos ao mesmo tempo: um com a API e outro com o projeto.

### Gerar a versão de produção

```bash
npm run build
```

Os arquivos finais são gerados na pasta `dist`.

## 🗂️ Estrutura dos dados

Os agendamentos ficam no arquivo `server.json`, dentro da chave `appointments`. Cada agendamento tem este formato:

```json
{
  "appointments": [
    {
      "id": 1,
      "tutor": "Helena Souza",
      "pet": "Cheddar",
      "phone": "(41) 9 9999-9999",
      "service": "Banho e tosa",
      "day": "2026-12-27",
      "time": "14:00"
    }
  ]
}
```

O `id` é criado automaticamente pelo json-server. Para começar sem nenhum agendamento, deixe o arquivo assim:

```json
{
  "appointments": []
}
```

## 🌐 Sobre a versão publicada no GitHub Pages

A versão online mostra a **interface** do projeto, mas **não salva nem carrega agendamentos**. O projeto busca os dados em `http://localhost:3333`, onde o json-server roda no computador de quem desenvolve, e esse endereço não existe para quem acessa o link.

Para ver o sistema funcionando por completo, rode o projeto localmente, seguindo as instruções acima.

## 📚 O que eu pratiquei neste projeto

- Requisições `GET`, `POST` e `DELETE` com `fetch`
- `async/await` e tratamento de erros com `try/catch`, checando `response.ok` antes de alterar a tela
- Manipulação do DOM: criar elementos com `createElement`, montar com `appendChild` e remover com `remove`
- Métodos de array: `filter`, `some` e `forEach`
- Eventos: `submit`, `click` e `change`
- Escopo de variáveis, parâmetros e módulos (`import` e `export`)
- Configuração e build com Webpack
- Separação entre os dados (JSON) e o que aparece na tela

## 👤 Autor

**[Seu nome]**

- GitHub: [@brayanLopess](https://github.com/brayanLopess)
- LinkedIn: [seu perfil](https://www.linkedin.com/in/brayanLopes)
