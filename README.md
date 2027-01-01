# Arthaat अर्थात

**Level up your English, आपल्या मराठीतून!**

Arthaat is a free website for Marathi speakers who already know English and want to speak and write it at an advanced level. You understand each idea in Marathi, then use it in English.

**Start here: [arthaat.pages.dev](https://arthaat.pages.dev)**

[![The Arthaat start page: two people talking under a tree, one with the letter अ and one with the letter A](docs/start-page.png)](https://arthaat.pages.dev)

## Why I made it

Most advanced English is taught in English, so it misses the touch of the mother tongue. A fine point of grammar or tone often becomes clear the moment someone explains it in Marathi. Arthaat starts from that strength.

The aim is one skill: take any thought you have in Marathi and say it in English, plainly, with polish, or with wit.

## What's inside

There are 60 lessons in 14 chapters, at about half an hour a day. Grammar comes first, and each chapter builds on the ones before it. Then you use it all in real situations.

| Part | Chapters |
|---|---|
| **Build your sentence** वाक्य घडवा | 1. Sentences and questions<br>2. Tenses<br>3. Can, should, must, might |
| **Be exact** नेमकं सांगा | 4. A, an, the and quantities<br>5. Describing and comparing<br>6. Prepositions and verb patterns |
| **Say more in one sentence** एका वाक्यात जास्त सांगा | 7. Passive and reported speech<br>8. Joining sentences<br>9. Emphasis and punctuation |
| **Write and speak with people** लोकांशी संवाद | 10. Emails and writing<br>11. Interviews, meetings and calls<br>12. Tone |
| **Enjoy it and be witty** मजा घ्या, मजा आणा | 13. Following serials and songs<br>14. Style and humour |

The look is inspired by the Marathi school textbooks many of us grew up with. All the drawings are original, and Arthaat isn't connected with Balbharati.

## Tell me what you think

Found a mistake, or a line that's hard to follow? Use the feedback form on any page of [the website](https://arthaat.pages.dev), or open an issue here.

## Run it on your computer

You need [Node.js](https://nodejs.org). There's nothing else to install.

```
git clone https://github.com/spidyspy700/Arthaat.git
cd Arthaat
npm start
```

Then open <http://localhost:8090>. To run the tests, use `npm test`.

The site is plain HTML, CSS and JavaScript, with no framework.

| Folder | What it holds |
|---|---|
| `lessons/` | The lessons, one JSON file each. Most are built from the text files in `lessons/source/`, so edit those instead. |
| `js/`, `css/`, `fonts/` | The website |
| `server/` | The small worker that saves feedback |
| `tools/` | Scripts that build and check the lessons and the site |
| `tests/` | The tests |
| `docs/` | Design notes, plans and the guide to writing lessons |

The fonts, Noto Serif Devanagari and Tiro, are under the SIL Open Font License. Their licences are in `fonts/`.
