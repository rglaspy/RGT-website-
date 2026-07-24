# RGT LLC Website

A complete static website for RGT LLC.

## Files

- `index.html` — main website
- `styles.css` — design and mobile layout
- `script.js` — menu and quote email form
- `assets/logo.svg` — RGT LLC logo
- `assets/favicon.svg` — browser icon
- `render.yaml` — optional Render configuration

## Uploading to GitHub from iPhone

1. Open your empty GitHub repository.
2. Tap **uploading an existing file**.
3. Upload the files and the `assets` folder contents.
4. Tap **Commit changes**.

Important: GitHub does not automatically unpack ZIP files inside a repository. Unzip this package in the iPhone Files app first, then upload the individual files.

## Deploying on Render

1. Log into Render.
2. Select **New +** → **Static Site**.
3. Connect your GitHub account.
4. Select the RGT website repository.
5. Use these settings:
   - Build Command: leave blank
   - Publish Directory: `.`
6. Click **Create Static Site**.

## Custom Domain

After the site is live on Render, add `rgtllc.net` and `www.rgtllc.net` under the site's Custom Domains settings. Render will show the DNS records to add in Cloudflare.

## Editing Contact Information

The current contact email is:

`leaston.rgt@gmail.com`

Search for that email in `index.html` and `script.js` if you want to replace it later.
