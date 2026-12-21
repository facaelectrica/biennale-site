# Biennale Québec website (work in progress)

Live at https://facaelectrica.github.io/biennale-site/ (GitHub Pages, branch `main`, root folder). No build step: `index.html`, `guests.js` and `img/` are served as they are.

This repository is the only working copy. The earlier claude.ai artifact "Biennale website redesign" is retired.

## Version number
The footer shows a version label (`<span class="ver">v#</span>` in `index.html`). Bump it by one on every publish so reviewers can tell the page has updated.

Later, the custom domain artsinteractifs.com can be pointed here (Settings > Pages > Custom domain).

## French version
`fr/index.html` is the French page (switch in the header). Guest wording in French lives in `guests.fr.js`, which overrides the text in `guests.js` (links, images and years stay in `guests.js`). Any text change on the English page needs the same change on the French page. Bump the version label on every page.

## Portuguese version
`pt/index.html` and `pt/programa.html` are the European Portuguese (pt-PT) pages, with guest wording in `guests.pt.js`. They work like the French ones: any text change on the English pages needs the same change in French and Portuguese, and the version label is bumped on all six pages. The EN / FR / PT switch in each header links to the same page in the other languages.

## Program page
`program.html` (English), `fr/programmation.html` (French) and `pt/programa.html` (Portuguese) show the two public days: Thursday June 17 at Le Diamant (In Conversation, In Focus) and Friday June 18 (Studio Sessions). A "Getting there" section lists Le Diamant (with its spaces), Polymorph Games and Beenox, each with an address, a Google Maps embed and a Directions link. The VIP dinner, VIP cocktail and guest-only days are left out on purpose. Each session is a list item in `<ol class="sched">`; edit all three pages together.
