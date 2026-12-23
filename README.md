# Puzzles Digital

One page site, published by GitHub Pages every time `main` changes.

- `_data/copy.yml`: all the words, prices and the booking link
- `.pages.yml`: sets up the editor at [app.pagescms.org](https://app.pagescms.org), also reachable at puzzlesdigital.com/edit
- `index.html`: the layout, which pulls its words from `copy.yml`
- `style.css`: all the styling, with the colours listed at the top
- `script.js`: crossword, puzzle drawing and carousel

To preview on a computer: `gem install jekyll -v "~> 3.10"`, then `jekyll serve`.

The layout was checked with the [Hallmark](https://github.com/Nutlope/hallmark) and [unslop](https://github.com/heydamir/unslop) design guides. The puzzle drawing is original and follows the drawing rules of [Hairline](https://github.com/lucasmarkes/hairline).
