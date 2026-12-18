# mcp-edge-gateway

## English

Practical, didactic summary with direct analogies and the essential commands to run it.

**mcp-edge-gateway**

Connects AIs to external tools at the edge.

Quick analogy: Building receptionist.

Repository: https://github.com/lucianodias-eng-suncode/mcp-edge-gateway

### What it does / Purpose

A stateless Model Context Protocol (MCP) server that runs at the edge on Cloudflare Workers, with no traditional server kept on 24/7. When an AI calls one of its tools, the gateway first checks the request (argument schema, allowed origin, bearer token when configured, and body size) and only then runs the tool, with very low latency and access control.

### Simple analogy

Imagine a very fast receptionist at the entrance of a building. When a robot (the AI) wants something inside (a database or an API), it does not wander the corridors alone: it asks the receptionist, who checks its badge and handles the request on the spot.

### How to run / Where and commands

- **Where:** Locally on your machine (Node.js 22+ and Wrangler) or published as a Cloudflare Worker.
- **Commands:**

```bash
git clone https://github.com/lucianodias-eng-suncode/mcp-edge-gateway
cd mcp-edge-gateway
npm ci
npm test             # run the tests
npm run dev          # run locally (http://localhost:8787)
npm run deploy       # publish to Cloudflare (needs your Cloudflare account)
```

---

## Français

Résumé pratique et didactique, avec des analogies directes et les commandes essentielles pour le lancer.

**mcp-edge-gateway**

Connecte les IA à des outils externes en périphérie (edge).

Analogie rapide : Le réceptionniste de l'immeuble.

Dépôt: https://github.com/lucianodias-eng-suncode/mcp-edge-gateway

### Ce que ça fait / Objectif

Un serveur Model Context Protocol (MCP) sans état, exécuté en périphérie sur Cloudflare Workers, sans serveur traditionnel allumé 24 h/24. Quand une IA appelle l'un de ses outils, la passerelle vérifie d'abord la requête (schéma des arguments, origine autorisée, jeton bearer s'il est configuré, taille du corps) et n'exécute l'outil qu'ensuite, avec une latence très faible et un contrôle d'accès.

### Analogie simple

Imaginez un réceptionniste très rapide à l'entrée d'un immeuble. Quand un robot (l'IA) veut quelque chose à l'intérieur (une base de données ou une API), il ne se promène pas seul dans les couloirs : il s'adresse au réceptionniste, qui vérifie son badge et traite la demande sur-le-champ.

### Comment l'exécuter / Où et commandes

- **Où :** En local sur votre machine (Node.js 22+ et Wrangler) ou publié comme Cloudflare Worker.
- **Commandes :**

```bash
git clone https://github.com/lucianodias-eng-suncode/mcp-edge-gateway
cd mcp-edge-gateway
npm ci
npm test             # lancer les tests
npm run dev          # lancer en local (http://localhost:8787)
npm run deploy       # publier sur Cloudflare (compte Cloudflare requis)
```

---

## Português (Brasil)

Resumo prático e didático, com analogias diretas e os comandos essenciais para colocar para rodar.

**mcp-edge-gateway**

Conecta IAs a ferramentas externas na borda.

Analogia didática rápida: Recepcionista do prédio.

Repositório: https://github.com/lucianodias-eng-suncode/mcp-edge-gateway

### O que faz / Propósito

Um servidor MCP (Model Context Protocol) sem estado, que roda na borda da rede, no Cloudflare Workers, sem precisar de servidor tradicional ligado 24h. Quando uma IA chama uma das ferramentas, o gateway primeiro confere a requisição (formato dos argumentos, origem permitida, token bearer quando configurado e tamanho do corpo) e só então executa a ferramenta, com baixíssima latência e controle de acesso.

### Analogia simples

Imagine uma recepcionista super rápida na entrada de um prédio. Quando um robô (a IA) quer falar com alguém lá dentro (um banco de dados ou API), ele não sai andando pelos corredores sozinho: ele pede para a recepcionista, que confere o crachá dele e resolve o pedido na hora.

### Como rodar / Onde e comandos

- **Onde:** Localmente na sua máquina (Node.js 22+ e Wrangler) ou publicado como Cloudflare Worker.
- **Comandos:**

```bash
git clone https://github.com/lucianodias-eng-suncode/mcp-edge-gateway
cd mcp-edge-gateway
npm ci
npm test             # roda os testes
npm run dev          # roda localmente (http://localhost:8787)
npm run deploy       # publica na Cloudflare (precisa da sua conta Cloudflare)
```

---

## Lëtzebuergesch

Praktesch an didaktesch Zesummefaassung, mat direkten Analogien an de wichtegste Befehler fir et ze starten.

**mcp-edge-gateway**

Verbënnt KIen mat externen Tools um Rand (Edge).

Séier didaktesch Analogie: Receptionistin vum Gebai.

Repository: https://github.com/lucianodias-eng-suncode/mcp-edge-gateway

### Wat et mécht / Zweck

Ee statelosen Model-Context-Protocol-(MCP-)Server, deen um Rand vun der Cloudflare-Infrastruktur (Workers) leeft, ouni dass e klassesche Server 24 Stonnen um Dag muss lafen. Wann eng KI ee vu senge Tools ufrëtt, kontrolléiert de Gateway fir d'éischt d'Ufro (Schema vun den Argumenter, erlaabten Urspronk, Bearer-Token wann konfiguréiert, a Gréisst vum Kierper) an féiert d'Tool eréischt dono aus, mat ganz geréngger Latenz an Zougangskontroll.

### Einfach Analogie

Stellt Iech eng ganz séier Receptionistin um Entrée vun engem Gebai vir. Wann e Roboter (d'KI) eppes vun dobanne wëll (eng Datebank oder eng API), geet en net eleng duerch d'Gäng: hie freet d'Receptionistin, déi säi Badge kontrolléiert an d'Ufro direkt erleedegt.

### Wéi et leeft / Wou a Befehler

- **Wou:** Lokal op Ärem Computer (Node.js 22+ a Wrangler) oder als Cloudflare Worker publizéiert.
- **Befehler:**

```bash
git clone https://github.com/lucianodias-eng-suncode/mcp-edge-gateway
cd mcp-edge-gateway
npm ci
npm test             # d'Tester lafe loossen
npm run dev          # lokal starten (http://localhost:8787)
npm run deploy       # op Cloudflare publizéieren (Cloudflare-Kont néideg)
```
