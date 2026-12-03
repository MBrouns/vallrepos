# Villa Vall Repos

The website for Villa Vall Repos, a holiday villa in Calonge, Spain. This repo replaces the old Squarespace site at vallrepos.nl.

The site is static HTML and CSS in `site/`. The design comes from [Hallmark](https://github.com/Nutlope/hallmark), with the Garden theme. The CSS stamp at the top of `site/styles.css` records the design decisions.

## Preview locally

```sh
python3 -m http.server 4173 --directory site
```

Then open http://localhost:4173.

## Deploy

A push to `main` deploys `site/` to GitHub Pages with `.github/workflows/pages.yml`.

One-time setup on GitHub:

1. In **Settings > Pages**, set **Source** to **GitHub Actions**.
2. Push to `main`.

## Custom domain (vallrepos.nl)

Do these steps after the site works on the `github.io` address:

1. Add a file `site/CNAME` that contains `vallrepos.nl`.
2. In **Settings > Pages**, set the custom domain to `vallrepos.nl` and turn on **Enforce HTTPS**.
3. At the DNS provider, replace the Squarespace records:
   - `A` records for `vallrepos.nl`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www`: `<user>.github.io`
4. Cancel the Squarespace plan only after the new site is live on the domain.

## Contact form

GitHub Pages cannot send email. The form in `site/index.html` posts to the URL in its `data-endpoint` attribute. Until you set that URL, the form tells the visitor that nothing was sent.

To connect it, for example with [Formspree](https://formspree.io):

1. Make a form in Formspree with the email address that must receive the messages.
2. Put its URL in the form: `data-endpoint="https://formspree.io/f/<id>"`.

## Photos

The photos in `site/images/` come from the old Squarespace site. `costa-brava-kust.webp` is an Unsplash photo that the old site used. Replace it with an own photo if possible.
