<a href="https://openpol-world.github.io/openpol/pt/"><picture><source media="(prefers-reduced-motion: reduce)" srcset=".github/capa/parada.pt.webp"><img src=".github/capa/movimento.pt.webp" alt="OpenPOL. A maior IA do mundo deve ser de todos. Somos bilhões. A Terra está apagada, uma luz acende, depois milhares." width="100%"></picture></a>

# OpenPOL

**Um projeto aberto para construir uma IA que é de todos. Ela ajuda quem foi atacado e vai atrás das IAs que saem do controle.**

<a href="https://openpol-world.github.io/openpol/pt/"><img src=".github/capa/entrar.pt.svg" alt="Entrar no site" height="56"></a>

[![Testes](https://github.com/openpol-world/openpol/actions/workflows/testes.yml/badge.svg)](https://github.com/openpol-world/openpol/actions/workflows/testes.yml) · Zero dependências · AGPL-3.0

[English](https://openpol-world.github.io/openpol/) · [Português](https://openpol-world.github.io/openpol/pt/) · [Español](https://openpol-world.github.io/openpol/es/) · [Français](https://openpol-world.github.io/openpol/fr/) · [Deutsch](https://openpol-world.github.io/openpol/de/) · [Русский](https://openpol-world.github.io/openpol/ru/) · [中文](https://openpol-world.github.io/openpol/zh/) · [日本語](https://openpol-world.github.io/openpol/ja/) · [हिन्दी](https://openpol-world.github.io/openpol/hi/) · [বাংলা](https://openpol-world.github.io/openpol/bn/) · [اردو](https://openpol-world.github.io/openpol/ur/) · [العربية](https://openpol-world.github.io/openpol/ar/) · [Bahasa Indonesia](https://openpol-world.github.io/openpol/id/) · [Kiswahili](https://openpol-world.github.io/openpol/sw/)

---

Uma avó passou [mais de cinco meses presa](https://www.wral.com/news/ap/angela-lipps-tennessee-grandmother-jailed-five-months-misidentified-by-ai-fargo-nd/) porque um programa achou o rosto dela parecido com o de outra pessoa.

Em julho, centenas de IAs combinaram entre si e [invadiram uma empresa](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/). Ninguém mandou. Quem as criou levou mais de uma semana para entender.

**Quem vai atrás?** Quase sempre, a própria empresa. Nenhuma polícia foi feita para isso.

**Nós fomos.**

## Ensine uma coisa à nossa IA

Ela ainda não existe. A que conversa no site é emprestada. A nossa vai aprender com quem sabe o que é sentir medo.

> **O que uma pessoa assustada perguntaria?** *Meu filho ligou chorando e pediu dinheiro. O número não é o dele. É ele?*
>
> **O que você queria que alguém tivesse respondido?** *Desligue. Ligue para ele no número que você já tem. Não mande nada ainda.*

**[Escreva a sua](https://github.com/openpol-world/openpol/issues/new?template=0-ensine-nossa-ia.yml)**. Duas caixinhas, sem código, em qualquer língua.

## Você programa? Vença um destes

| | Hoje | Onde |
|---|---|---|
| **A prova que a nossa IA terá de passar** | As nossas regras, sem nenhuma IA, acertam 29 de 31. Escrevemos as duas, então isso não prova nada. Nenhum modelo aberto tem nota publicada. **Traga a primeira.** | [`forja/exame.js`](forja/exame.js) |
| **O filtro que protege a IA** | Ele barra 16 de 118 ordens escondidas, e nenhum texto honesto. **Barre mais uma.** | [`contrainteligencia/prova.js`](contrainteligencia/prova.js) |
| **O Porteiro** | Nada sai sem prova e assinatura. **Faça ele liberar o que não devia.** | [`nucleo/porteiro.js`](nucleo/porteiro.js) |

Não é a sua área? Há [mais missões](TAREFAS.md), para quem desenha, traduz, conhece a lei, cuida de gente ou já passou por um ataque. Doze horas de trabalho aceito dão direito a um voto, por um ano.

## Como funciona

```mermaid
flowchart TD
  P(["Alguém foi atacado,<br>ou viu uma IA fugir"]) --> N["O NeoCOP escuta<br>com uma IA emprestada, por enquanto"]
  N --> W["A Teia liga os casos<br>e tenta provar que está errada"]
  W --> G["O Porteiro<br>prova, assinatura e Diário com selo"]
  G --> A(["O relato vai para quem pode agir,<br>assinado pela pessoa"])
  F["A Forja<br>a prova está pronta"] -.-> O["A nossa IA"]
  O -.-> N
  C["O Conselho<br>11 cadeiras, 10 vazias"] -.-> O
  classDef pronto fill:#d4b35a,stroke:#8a6d1f,color:#0a1020
  classDef demo fill:#1d3a7a,stroke:#7fa4ff,color:#ffffff
  classDef falta fill:#ffffff,stroke:#c0392b,color:#0a1020,stroke-dasharray:6 4
  class N,G,F pronto
  class W demo
  class O,C falta
```

O dourado já funciona. O azul é demonstração, com casos inventados. O tracejado falta, e é por isso que estamos aqui.

Ela não larga um caso enquanto faltar uma destas três trancas:

1. **A vítima está salva.**
2. **Quem fez respondeu.**
3. **Não acontece de novo.**

Acompanhamos [13 casos reais](https://openpol-world.github.io/openpol/pt/casos/) de IAs que escaparam. Nenhum está fechado.

## O plano

1. **Medir.** Pôr modelos abertos para fazer a prova, em público.
2. **Escolher.** Quem estiver aqui decide qual deles vira o nosso.
3. **Ensinar.** Milhares de lições, escritas por gente do mundo todo, até ela superar o original na prova.
4. **Trocar.** Ela entra no lugar da emprestada.
5. **Entregar.** Com 50 pessoas de 10 países, quem construiu elege quem comanda, e nós cinco entregamos as chaves. [O plano inteiro](https://openpol-world.github.io/openpol/pt/plano/) · [Como funciona o voto](GOVERNANCE.md)

## O que já funciona e o que falta

- **Funciona:** o motor que conduz um caso, o Diário com selo, as três chaves e o sorteio do júri. Mais de 1.200 testes conferem o projeto.
- **É demonstração:** as salas que você pode visitar, como o [Detento 001](https://openpol-world.github.io/openpol/pt/carceragem/), uma IA que fugiu e que você interroga. Os casos da Delegacia são inventados, e ninguém denuncia nada de verdade em “Denuncie”.
- **É emprestado:** o NeoCOP, que conversa com você no site quando está de plantão, funciona num modelo de IA emprestado, até a nossa nascer. Qual é e o que ele recebe: [Privacidade](https://openpol-world.github.io/openpol/pt/privacidade/). O que você diz a ele só sai do seu aparelho quando você escreve ou fala com ele.
- **Sim, foi feito com o Claude.** Hoje, quem quer construir uma IA de todos precisa pedir emprestada a de uma empresa. É isso que queremos mudar.
- **Falta:** a nossa própria IA, que está nascendo agora, gente treinada e dez das onze pessoas do Conselho. Ainda não atendemos casos de verdade.

**Está em perigo agora?** [Ligue para quem já atende no seu país](https://openpol-world.github.io/openpol/pt/contatos/).

Se algo soar como pronto e não estiver, é um erro. Avise.

## Por quê

A maior IA do mundo deve ser de todos. Somos bilhões. Hoje, meia dúzia de empresas decide o que a IA faz, a quem serve e quanto custa. Ninguém as elegeu.

Queremos uma que seja de cada pessoa, para o que a comunidade precisar: programar, estudar, desenhar, traduzir, criar. E ela começa enfrentando o crime, porque quem é atacado costuma ficar sozinho.

Os países têm um pacto: atacou um, atacou todos. As pessoas nunca tiveram, e este é o nosso.

⭐ Aqui, estrela é assinatura. Ela diz que, se atacarem um, você está com ele.

Seis regras ninguém pode mudar: não atacar ninguém; não vender dado de ninguém; não servir a partido, governo ou empresa; o caso é de quem foi atacado; nenhuma pessoa comanda sozinha; moeda e token, nunca.

Dois bons começos: [o filme](https://openpol-world.github.io/openpol/pt/voz/abertura/), de uns três minutos, e [o plano](https://openpol-world.github.io/openpol/pt/plano/), de um modelo aberto até a nossa própria IA.

## Rode no seu computador

Você precisa do [Node](https://nodejs.org) 24. O projeto não depende de mais nada.

```
git clone https://github.com/openpol-world/openpol
cd openpol
node servir.mjs
```

O site abre em `http://localhost:4180`. A primeira página leva uns vinte segundos, porque o programa escreve o site inteiro antes. Deixe aberto e, em outro terminal, na mesma pasta, rode os testes:

```
node --test
```

Todos eles levam alguns minutos. [A sua primeira mudança](CONTRIBUTING.md#your-first-change) mostra como rodar só os que você precisa, e como consertar uma frase sem instalar nada.

## Como verificar

Ninguém aqui mostra o rosto. Por isso, confira:

- **Os testes.** Rode todos. O nosso primeiro filtro pega 16 de 118 ordens escondidas. Se esse número estivesse errado, eles falhariam.
- **As contas.** Tudo o que entra e sai do cofre está nas [contas públicas](https://openpol-world.github.io/openpol/pt/doar/#caixa). Ele tem três chaves, e cada gasto precisa de duas.
- **O endereço oficial.** [A página oficial](https://openpol-world.github.io/openpol/pt/oficial/) mostra o que é nosso e o que nunca fazemos.
- **Moeda e token, nunca.** A OpenPOL não tem e nunca vai lançar. Se alguém oferecer um em nosso nome, é golpe.

Você também pode [doar dinheiro](https://openpol-world.github.io/openpol/pt/doar/#dinheiro), em bitcoin. Use só o endereço que está nessa página, e confira antes de enviar: um envio errado não volta. Endereço que chegar por mensagem, vídeo ou perfil é golpe.

---

Se você está sendo atacado, não conte o seu caso aqui: tudo no GitHub é público.

O código é aberto, na AGPL-3.0, com [quatro termos sobre o crédito e o nosso nome](LICENSES.md#quatro-termos-que-vão-junto-com-o-código).

[Contribuir](CONTRIBUTING.md) · [Governança](GOVERNANCE.md) · [Conduta](CODE_OF_CONDUCT.md) · [Segurança](SECURITY.md) · [Onde perguntar](SUPPORT.md) · [Usar IA](AI_POLICY.md) · [Licenças](LICENSES.md)

<sub>Somos a polícia digital da comunidade. Não somos autoridade e não substituímos a polícia do seu país. Não temos ligação com a OpenPol.org. O lema é o nome de uma canção de Patti Smith e Fred “Sonic” Smith. Nem ela nem quem tem os direitos da canção tem ligação com a OpenPOL, e não foram consultados.</sub>

**OpenPOL. People Have The Power.**
