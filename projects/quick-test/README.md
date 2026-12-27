# quick-test

**QuizMaster** – a quiz app (multiplication, division, USA and Europe geography).
Quizzes are JSON files; every file becomes its own page.

- **URL:** https://quick-test.tsb-enterprise.com
- **Prod port:** 8100
- **Config:** full config in `astro.config.mjs` (not `getBaseConfig`, same settings).

## Run

```bash
SITE_NAME=quick-test npm run dev     # from the repo root
SITE_NAME=quick-test npm run build   # -> storage/quick-test/
```

## Pages

| Route | Content |
|-------|---------|
| `/` | Landing. |
| `/tests` | List of all quizzes (`import.meta.glob('../data/*.json')`). |
| `/tests/[slug]` | One quiz; `slug` = JSON file name without `.json`. |

## Components (Vue)

- `TestRunner.vue` – runs a quiz (`client:load`): steps through questions, checks answers, counts the score.
- `QuestionRenderer.vue` – renders one question by `type`.
- `ResultView.vue` – final result.
- `TestCard.vue` – quiz card in the list.

All logic runs in the browser; results are not saved or sent anywhere.

## Quiz format (`src/data/<slug>.json`)

```json
{
  "id": "multiplication-basic",
  "title": "Multiplication (1–5)",
  "questions": [
    { "id": 1, "type": "single", "text": "2 × 2 = ?",
      "answers": [{ "id": "a", "text": "2" }, { "id": "b", "text": "4" }],
      "correct": "b" },
    { "id": 2, "type": "input", "text": "7 × 3 = ?", "correct": "21" }
  ]
}
```

- `type: "single"` – choose one of `answers`; `correct` is the answer `id`.
- `type: "input"` – free text; `correct` is the expected value.
- Optional `image` – path in `public/`, e.g. `/img/test/states/….webp`.

**Adding a quiz:** put a new JSON file into `src/data/`. No code changes needed.

## Generators

`src/generate_usa_state_quiz.js` and `src/generate_europe_quiz.js` build large geography quizzes
(wrong answers are neighbouring states/countries) and print JSON to stdout:

```bash
node src/generate_usa_state_quiz.js > src/data/usa-50.json
```

Map images: `public/img/test/states/`, `public/img/test/europe/` – WebP, up to 800 px on the long side
converted from Wikimedia SVG maps (`magick -background none map.svg -resize "800x800>" -quality 85 map.webp`).
