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

`site/CNAME` holds `vallrepos.nl`, and the Pages settings use it as the custom domain. The DNS is at TransIP.

To move the domain from Squarespace to GitHub Pages:

1. At TransIP, replace the four Squarespace `A` records for `vallrepos.nl` with the GitHub Pages addresses: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
2. Change the `CNAME` record for `www` from `ext-cust.squarespace.com.` to `mbrouns.github.io.`.
3. Wait until **Settings > Pages** shows the DNS check as passed and the certificate as issued. Then turn on **Enforce HTTPS**.
4. Cancel the Squarespace plan only after the new site is live on the domain.

## Contact form

GitHub Pages cannot send email. The form in `site/index.html` posts to [Formspree](https://formspree.io) (form `mgaywaqw`, free plan, 50 messages a month). Formspree sends each message to the email address of the Formspree account.

The URL is in two attributes of the form: `data-endpoint` (used by `site/main.js`) and `action` (used when JavaScript is off). If you change the form service, change both.

## Photos

The photos in `site/images/` come from the old Squarespace site. `costa-brava-kust.webp` is an Unsplash photo that the old site used. Replace it with an own photo if possible.
