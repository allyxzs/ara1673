<p align="center"><img src="assets/logo.svg" width="120" alt="ara1673 logo"></p>

# ara1673 — Laboratorio de Jardín de Polinizadores

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

> Laboratorio de polinizadores y calendario de floración — local, private, trilingual.

## Qué hace

Laboratorio de polinizadores y calendario de floración local y privado. Panel oscuro premium con héroe «flower visitation web», interfaz trilingüe EN/PT/ES (inglés por defecto, elección guardada), cero dependencias, solo biblioteca estándar.

- Records: **Visits/hour** × **Bloom months**, with totals, average, top record and share.
- Built-in calculator: **Pollinator support index** (pts).
- Deterministic offline demo (fictional data, reference date 2026-12-18).

![print](assets/print.png)

![chart](assets/grafico.svg)

## Cómo ejecutarlo

```sh
make check
make demo
make serve
```

Abre http://127.0.0.1:16730 tras `make serve`. CLI: `demo`, `analyze exemplo/items.json`, `grafico [ruta]`, `serve`, `--version`, `--lang en|pt|es`.

## Ejemplo (salida real de la demo)

```json
{
  "agent": "ara1673",
  "name": "Pollinator Garden Lab",
  "reference_date": "2026-12-18",
  "items": [
    {
      "name": "Native bees",
      "value": 26,
      "secondary": 8
    },
    {
      "name": "Butterflies",
      "value": 14,
      "secondary": 7
    },
    {
      "name": "Hummingbirds",
      "value": 9,
      "secondary": 10
    },
    {
      "name": "Hoverflies",
      "value": 18,
      "secondary": 6
    },
    {
      "name": "Beetles",
      "value": 7,
      "secondary": 5
    },
    {
      "name": "Moths",
      "value": 11,
      "secondary": 6
    }
  ],
  "summary": {
    "agent": "ara1673",
    "count": 6,
    "total": 85,
    "average": 14.17,
    "top": "Native bees",
    "top_value": 26,
    "top_share_pct": 30.6,
    "secondary_average": 7.0,
    "reference_date": "2026-12-18"
  }
}
```

## API

`GET /api/health`, `GET /api/demo`, `POST /api/analyze` con `{"items":[{"name":"x","value":1,"secondary":2}]}`.

## Pruebas

`make check` ejecuta todas las pruebas (incluidas las trilingües), regenera el gráfico y verifica el diff, y corre demo + analyze en el ejemplo.

## Privacidad

Funciona solo en 127.0.0.1. Sin nube, sin telemetría, sin peticiones externas; tus datos no salen de esta máquina.

## Límites honestos

La visita varía con el clima y la hora; repite las observaciones antes de concluir.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
