# ARA 1361 — Guía de Cocina Regional

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1361 logo">

> Historias y rutas por los sabores regionales.

Cuenta historias y arma rutas de cocina regional: ordena paradas de sabor en capítulos, suma tiempo y distancia, revisa la estación en una fecha de referencia fija y narra el viaje.

## Qué hace

- Núcleo real y comprobable — nada de marcador
- Interfaz web trilingüe (EN/PT/ES) con selector y preferencia guardada; inglés al abrir
- API JSON local y CLI con demo determinista sin conexión
- Gráfico SVG determinista generado por el propio programa

## Demo (salida real)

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

## Cómo ejecutar

```sh
make check
./bin/ara1361 demo
./bin/ara1361 route exemplo/roteiro.json
./bin/ara1361 serve   # http://127.0.0.1:13610
```

Luego abre la dirección local impresa por `serve`. Comandos: `demo`, `route <archivo.json>`, `grafico`, `serve`, `--version`.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1361","porta":13610}`
- `GET /api/demo`
- `POST /api/route` with the same JSON shape as `exemplo/roteiro.json`

## Pruebas

```sh
make check
```

## Privacidad

Funciona solo en `127.0.0.1`, solo biblioteca estándar, cero dependencias, sin red externa, sin CDN, sin telemetría. Tus datos nunca salen de tu máquina.

## Límites honestos

Las puntuaciones y resúmenes son heurísticas simples sobre los datos que aportas; no sustituyen a un profesional, un organismo oficial ni fuentes primarias. Los datos de la demo son ficticios y fijos.

## Licencia

MIT © 2026 allyxzs
