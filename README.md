# Biennale Québec website (work in progress)

Live at https://facaelectrica.github.io/biennale-site/ (GitHub Pages, branch `main`, root folder). No build step: `index.html`, `guests.js` and `img/` are served as they are.

This repository is the only working copy. The earlier claude.ai artifact "Biennale website redesign" is retired.

## Version number
The footer shows a version label (`<span class="ver">v#</span>` in `index.html`). Bump it by one on every publish so reviewers can tell the page has updated.

Later, the custom domain artsinteractifs.com can be pointed here (Settings > Pages > Custom domain).

## French version
`fr/index.html` is the French page (switch in the header). Guest wording in French lives in `guests.fr.js`, which overrides the text in `guests.js` (links, images and years stay in `guests.js`). Any text change on the English page needs the same change on the French page. Bump the version label on both pages.

## Program page
`program.html` (English) and `fr/programmation.html` (French) show the two public days: Thursday June 17 at Le Diamant (In Conversation, In Focus) and Friday June 18 (Studio Sessions). A "Getting there" section lists Le Diamant (with its spaces), Polymorph Games and Beenox, each with an address, a Google Maps embed and a Directions link. The VIP dinner, VIP cocktail and guest-only days are left out on purpose. Each session is a list item in `<ol class="sched">`; edit both pages together.
