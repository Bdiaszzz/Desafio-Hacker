<h1 align="center">💻 Brecha no Sistema</h1>

<p align="center">
  Jogo de adivinhação com temática hacker — quebre o código antes que seu IP seja rastreado.
</p>

<p align="center">
  <img alt="HTML" src="https://img.shields.io/static/v1?label=HTML&message=5&color=e34f26&labelColor=000000">
  <img alt="CSS" src="https://img.shields.io/static/v1?label=CSS&message=3&color=1572b6&labelColor=000000">
  <img alt="JavaScript" src="https://img.shields.io/static/v1?label=JavaScript&message=ES6%2B&color=f7df1e&labelColor=000000">
</p>

<p align="center">
  <a href="#-sobre-o-projeto">Sobre</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-como-jogar">Como jogar</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-tecnologias">Tecnologias</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-como-executar">Como executar</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-autor">Autor</a>
</p>

<br/>

---

## 📌 Sobre o projeto

**Brecha no Sistema** é um jogo de adivinhação de número secreto com narrativa de invasão hacker. O jogador tem **10 tentativas** para descobrir um número entre 1 e 100, recebendo dicas a cada chute. O visual imersivo em terminal verde sobre fundo preto reforça a ambientação do jogo.

---

## 🎮 Como jogar

1. O sistema gera um número secreto aleatório entre **1 e 100**
2. Digite um número no campo e clique em **Chutar** (ou pressione Enter)
3. O sistema retorna se o número secreto é **maior** ou **menor**
4. Você tem **10 tentativas** — acerte antes de ser rastreado!

---

## ✨ Funcionalidades

- Número secreto gerado aleatoriamente a cada partida
- Feedback em tempo real a cada tentativa
- Contador de tentativas restantes visível
- Validação de entrada — aceita apenas números entre 1 e 100
- Desativação automática dos controles ao fim do jogo (vitória ou derrota)
- Estética de terminal retrô com fonte **VT323** e efeito neon verde

---

## 🚀 Tecnologias

- **HTML5** — estrutura e semântica
- **CSS3** — estilização com `text-shadow`, `box-shadow` e efeito neon
- **JavaScript (ES6+)** — lógica do jogo, eventos e manipulação de DOM
- **Google Fonts** — fonte VT323 para o visual de terminal

---

## 🧠 Conceitos aplicados

- **Geração de número aleatório** com `Math.random()` e `Math.floor()`
- **Eventos** com `addEventListener`
- **Manipulação de DOM** — atualização de texto e estado dos elementos
- **Validação de entrada** com `isNaN` e verificação de intervalo
- **Controle de fluxo** — condicionais para vitória, derrota e dicas

---

## 💻 Como executar

```bash
# Clone o repositório
git clone https://github.com/Bdiaszzz/Desafio-Hacker

# Acesse a pasta do projeto
cd Desafio-Hacker



# Abra o index.html no navegador
# Ou use a extensão Live Server no VS Code
```

---

## 👨‍💻 Autor

Feito com por **Paulo Dias**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/paulo-dias-engsoftware/)
