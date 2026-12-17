# ARA 1361 — Guia de Culinária Regional

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1361 logo">

> Histórias e roteiros pelos sabores regionais.

Conta histórias e monta roteiros de culinária regional: ordena paradas de sabor em capítulos, soma tempo e distância, confere a estação numa data de referência fixa e narra a jornada.

## O que faz

- Núcleo real e testável — nada de placeholder
- Interface web trilíngue (EN/PT/ES) com seletor e preferência salva; inglês ao abrir
- API JSON local e CLI com demo determinística offline
- Gráfico SVG determinístico gerado pelo próprio programa

## Demo (saída real)

```text
ARA 1361 Regional Culinary Guide — demo (fixed fictional data, reference 2026-12-17)
Route: 5 stops · 330 min · 100.7 km · 4 in season · full-day tasting
- Chapter 1: in Belo Horizonte market, Pão de queijo tells of mining-era cheese stores. Cassava starch met cured cheese when wheat was scarce. It is in season on the reference date.
- Chapter 2: in Vitória clay-pot kitchens, Moqueca capixaba tells of fishing families. The black clay pot carries the sea to the table without dendê. It is in season on the reference date.
- Chapter 3: in Salvador street corner, Acarajé tells of Afro-Brazilian ritual food. Baianas fry black-eyed pea cakes in dendê as offering and livelihood. It is in season on the reference date.
- Chapter 4: in Belém dockside stalls, Tacacá tells of Amazonian river trade. Tucupi and jambu numb the tongue the way the river numbs the map. Off season on the reference date — ask what replaced it.
- Chapter 5: in Morretes old town, Barreado tells of slow clay-pot cooking. Beef sealed with cassava paste cooks for hours, carnival-slow. It is in season on the reference date.
```

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Como rodar

```sh
make check
./bin/ara1361 demo
./bin/ara1361 route exemplo/roteiro.json
./bin/ara1361 serve   # http://127.0.0.1:13610
```

Depois abra o endereço local impresso pelo `serve`. Comandos: `demo`, `route <arquivo.json>`, `grafico`, `serve`, `--version`.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1361","porta":13610}`
- `GET /api/demo`
- `POST /api/route` with the same JSON shape as `exemplo/roteiro.json`

## Testes

```sh
make check
```

## Privacidade

Roda só em `127.0.0.1`, só biblioteca padrão, zero dependências, sem rede externa, sem CDN, sem telemetria. Seus dados nunca saem da sua máquina.

## Limites honestos

Pontuações e resumos são heurísticas simples sobre os dados que você fornece; não substituem profissional, órgão oficial nem fontes primárias. Os dados da demo são fictícios e fixos.

## Licença

MIT © 2026 allyxzs
