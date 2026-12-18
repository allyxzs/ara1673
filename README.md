<p align="center"><img src="assets/logo.svg" width="120" alt="ara1673 logo"></p>

# ara1673 — Pollinator Garden Lab

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

> Pollinators and flowering calendar laboratory — local, private, trilingual.

## What it does

Local-first pollinators and flowering calendar laboratory. Dark premium dashboard with a flower visitation web hero, trilingual EN/PT/ES interface (English by default, choice saved), zero dependencies, standard library only.

- Records: **Visits/hour** × **Bloom months**, with totals, average, top record and share.
- Built-in calculator: **Pollinator support index** (pts).
- Deterministic offline demo (fictional data, reference date 2026-12-18).

![print](assets/print.png)

![chart](assets/grafico.svg)

## Quick start

```sh
make check
make demo
make serve
```

Open http://127.0.0.1:16730 after `make serve`. CLI: `demo`, `analyze exemplo/items.json`, `grafico [path]`, `serve`, `--version`, `--lang en|pt|es`.

## Example (real demo output)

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

`GET /api/health`, `GET /api/demo`, `POST /api/analyze` with `{"items":[{"name":"x","value":1,"secondary":2}]}`.

## Tests

`make check` runs the full test suite (including trilingual checks), regenerates the chart and diffs it, and runs demo + analyze on the example.

## Privacy

Runs only on 127.0.0.1. No cloud, no telemetry, no external requests; your data never leaves this machine.

## Honest limits

Visitation varies with weather and time of day; repeat observations before drawing conclusions.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
