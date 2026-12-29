<p align="center">
  <img src="autotype-icon.png" alt="AutoType icon" width="64">
</p>

<h1 align="center">AutoType product site</h1>

<p align="center">Explore AutoType for Windows in English or Chinese and find the product policies.</p>

<p align="center">
  <a href="index.html"><img src="https://img.shields.io/badge/HTML5-BD401E?style=flat&amp;logo=html5&amp;logoColor=white" alt="HTML5"></a>
  <a href="styles.css"><img src="https://img.shields.io/badge/CSS-5545AA?style=flat&amp;logo=css&amp;logoColor=white" alt="CSS"></a>
  <a href="script.js"><img src="https://img.shields.io/badge/JavaScript-364154?style=flat&amp;logo=javascript&amp;logoColor=white" alt="JavaScript"></a>
  <a href=".nojekyll"><img src="https://img.shields.io/badge/GitHub%20Pages-343840?style=flat&amp;logo=githubpages&amp;logoColor=white" alt="GitHub Pages"></a>
</p>

<p align="center">
  <a href="https://dyxiguajun.github.io/autotype-site/">Live site</a> ·
  <a href="#preview-a-change">Local preview</a> ·
  <a href="https://dyxiguajun.github.io/autotype-site/privacy.html">Privacy</a> ·
  <a href="https://dyxiguajun.github.io/autotype-site/terms.html">Terms</a> ·
  <a href="https://dyxiguajun.github.io/autotype-site/acceptable-use.html">Acceptable use</a> ·
  <a href="https://dyxiguajun.github.io/autotype-site/refund.html">Refunds</a> ·
  <a href="#built-with">Built with</a>
</p>

<p align="center">
  <a href="https://dyxiguajun.github.io/autotype-site/"><img src="docs/images/home.webp" alt="AutoType landing page with a language switch, product illustration and links to plans and support" width="840"></a>
  <br><sub>English landing page · Select <strong>中文</strong> in the header to switch languages.</sub>
</p>

## Preview a change

This repository contains the product page, policy pages, and the assets GitHub Pages serves. Open `index.html` directly or serve the repository root over HTTP.

```sh
python3 -m http.server --bind 127.0.0.1 8000
```

Open <http://127.0.0.1:8000/>. The language switch changes the landing page only. The policy pages show English text and a Chinese summary on the same page. When editing `index.html`, check both languages in the preview.

To preview the custom error page, open <http://127.0.0.1:8000/404.html> directly. Python’s server shows its own error page for missing URLs. Run `node --test tests/404.test.js` to check that the home link and assets resolve from nested URLs on GitHub Pages and in local previews.

## Built with

| Feature | Implementation |
| --- | --- |
| Product page | [HTML](index.html) contains both languages. [CSS](styles.css) adapts the layout to smaller screens. |
| Language switch | [JavaScript](script.js) reads the saved preference and updates the visible labels. |
| Static hosting | [GitHub Pages](.nojekyll) serves the files directly. The [404 test](tests/404.test.js) checks links from nested URLs. |

## Publishing

GitHub Pages serves the root of `main` directly. HTML, CSS, and JavaScript are ready to serve as checked in.

## License

[MIT + NO CLAUDE (MITNC-1.0)](LICENSE) covers the original website source code in this repository. It does not license the AutoType application, brand assets, or policy texts. The [Terms of Use](terms.html) for the product are unchanged.
