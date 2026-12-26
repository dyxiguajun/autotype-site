<p align="center">
  <img src="autotype-icon.png" alt="AutoType icon" width="64">
</p>

<h1 align="center">AutoType product site</h1>

<p align="center">The public website for AutoType, a Windows typing utility.</p>

<p align="center">
  <a href="https://dyxiguajun.github.io/autotype-site/">Live site</a> ·
  <a href="https://dyxiguajun.github.io/autotype-site/privacy.html">Privacy</a> ·
  <a href="https://dyxiguajun.github.io/autotype-site/terms.html">Terms</a> ·
  <a href="https://dyxiguajun.github.io/autotype-site/acceptable-use.html">Acceptable use</a> ·
  <a href="https://dyxiguajun.github.io/autotype-site/refund.html">Refunds</a>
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

Open <http://127.0.0.1:8000/>. When editing landing-page copy, check the English and Chinese text in `index.html` and switch between them in the preview.

To preview the custom error page, open <http://127.0.0.1:8000/404.html> directly. Python’s server shows its own error page for missing URLs. Run `node --test tests/404.test.js` to check that the home link and assets resolve from nested URLs on GitHub Pages and in local previews.

## Publishing

GitHub Pages serves the root of `main` directly. HTML, CSS, and JavaScript are ready to serve as checked in.

## License

[MIT + NO CLAUDE (MITNC-1.0)](LICENSE) covers the original website source code in this repository. It does not license the AutoType application, brand assets, or policy texts. The [Terms of Use](terms.html) for the product are unchanged.
