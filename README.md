# Interview Moments

Real offensive security interview questions, told as short comic episodes.

**Live site:** https://cookies307.github.io/interview-moments/

> **Language note:** the site content (questions, episodes and takeaways) is written in **Arabic** (Egyptian dialect), with technical terms kept in English. An English translation is available through the language toggle on every page. This repository, its documentation and its code are in English.

## What is this?

A collection of questions that were actually asked in offensive security interviews, with no company names and no dates, reworded in a general way and turned into comic episodes:

- 74 episodes: 62 technical questions in 13 topics (Networks & Protocols first, ordered from easy to hard) and 12 HR questions
- Each episode has four panels: the question, a confident but wrong answer, the awkward silence, and a short takeaway
- The home page can filter episodes by job position and by topic
- A language toggle (**EN | عربي**) switches the whole site between Arabic (default) and English. The choice is remembered in the browser

The goal is to help anyone preparing for an interview in this field practice on real questions in a light, fun way.

## Submit a question

Had a real offensive security interview? Share the questions you were asked:

1. **Email your proof first.** Send proof that the interview really happened (an interview invite email, a WhatsApp message, or similar) to **00xc00kie@gmail.com**, with the position in the subject line. Hide company names and sensitive details. Proof is checked privately and never published.
2. **Fill in the [submission form](https://github.com/Cookies307/interview-moments/issues/new?template=submit-questions.yml)** with the position and all the questions from that interview.

Submissions are reviewed every **Tuesday**. If the proof checks out, the questions become new episodes; if not, the submission is closed. All submissions are cleared after each weekly update.

## Tech stack

- [Astro](https://astro.build) static site (no server, no database)
- Deployed to GitHub Pages with GitHub Actions

## Project structure

```
.
├── .github/workflows/deploy.yml   # build and deploy to GitHub Pages on every push to main
├── .github/ISSUE_TEMPLATE/        # the question submission form
├── public/                        # static assets (favicon, character images)
├── src/
│   ├── components/                # Episode and episode list components
│   ├── data/
│   │   ├── episodes.json          # Arabic episodes, topics and series info (the original content)
│   │   ├── episodes.en.json       # English translation of the episodes, keyed by episode number
│   │   └── positions.json         # which job positions each question was asked for
│   ├── layouts/Base.astro         # page layout and styles
│   ├── lib/                       # data helpers, text rendering and the two-language UI strings (i18n.ts)
│   └── pages/                     # home, topic, position and episode pages
├── astro.config.mjs
└── package.json
```

## Run locally

Requires Node.js 18.20+ (22 recommended).

```bash
npm install
npm run dev       # dev server at http://localhost:4321
npm run build     # static output in dist/
npm run preview   # preview the production build
```

The site uses relative links only, so the built `dist/` folder also works when opened straight from disk or served from a sub-path.

## Deployment

Every push to `main` runs the workflow in `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. In the repository settings, Pages is set to use **GitHub Actions** as its source.

## Languages

Every page contains both languages. A small script in `src/layouts/Base.astro` shows the selected one, switches the page direction (right-to-left for Arabic, left-to-right for English) and stores the choice in `localStorage`. Arabic is the default. To change English wording, edit `src/data/episodes.en.json` (episodes) or `src/lib/i18n.ts` (buttons and labels).
