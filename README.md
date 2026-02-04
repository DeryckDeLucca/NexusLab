# 📱 Nexus Lab | Assistência Especializada

Uma Landing Page de alta performance desenvolvida para serviços premium de reparo de iPhones. O projeto utiliza animações 3D avançadas e manipulação de DOM para criar uma experiência imersiva de "reparo virtual" enquanto o usuário navega pela página.

---

## ✨ Funcionalidades

* **Efeito Intro Glitch:** Ao carregar, o dispositivo simula uma falha de hardware com tremores e flashes de luz.
* **Narrativa via Scroll:** O iPhone 3D reage ao movimento de rolagem, passando por fases de:
    1.  **Diagnóstico:** Análise de hardware com barra de progresso.
    2.  **Verificação:** Checkpoint de integridade do sistema.
    3.  **Restauração:** Transição final para a tela de bloqueio funcional.
* **Relógio em Tempo Real:** A tela final do dispositivo exibe a hora e data exatas do sistema do usuário.
* **Interatividade com Mouse:** O celular inclina-se levemente seguindo a posição do cursor (Desktop).
* **Totalmente Responsivo:** Layout adaptativo que alterna entre uma experiência cinematográfica no Desktop e uma navegação vertical otimizada no Mobile usando `gsap.matchMedia`.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5 / CSS3:** Estrutura e estilização com variáveis modernas e `clamp()` para tipografia fluida.
* **JavaScript (ES6+):** Lógica de controle e relógio dinâmico.
* **GSAP (GreenSock Animation Platform):**
    * `ScrollTrigger`: Para vincular o progresso da animação ao scroll.
    * `MatchMedia`: Para garantir que as animações 3D não quebrem em telas pequenas.
* **Phosphor Icons:** Biblioteca de ícones minimalistas.
* **Google Fonts:** Fontes *Plus Jakarta Sans* e *JetBrains Mono*.

---

## 📐 Estrutura de Design

A página foi construída sob o conceito de **Dark Mode Premium**, utilizando:
* **Background:** Gradientes radiais sutis em tons de `#08080a`.
* **Destaque:** Azul neon (`#00a3ff`) para elementos de tecnologia e call-to-action.
* **Glassmorphism:** Cards com desfoque de fundo (`backdrop-filter: blur`) e bordas translúcidas.

---

## 🚀 Como Executar o Projeto

1.  Clone este repositório ou copie o código do arquivo `index.html`.
2.  Como o projeto utiliza CDNs para as bibliotecas (GSAP, Phosphor), certifique-se de estar conectado à internet.
3.  Abra o arquivo `index.html` em qualquer navegador moderno.

---

## 📱 Visualização Mobile

Em dispositivos móveis, a experiência é simplificada para priorizar a leitura:
* O celular permanece centralizado.
* As animações de transição lateral são desativadas automaticamente.
* O texto é reposicionado para evitar sobreposição, garantindo 100% de usabilidade.

---

## 📄 Licença

Este projeto é para fins de portfólio e demonstração técnica. Sinta-se à vontade para usar como base para seus próprios projetos de animação GSAP.

---
**Desenvolvido por Deryck de Lucca** 🛠️