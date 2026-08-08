# Hosted setup intake

Fill this out and send it back to get your forms backend, your site hosting, or both set up. Delete whatever doesn't apply. Anything left blank gets a sensible default.

## 1. What do you want hosted?

Pick one:

- [ ] **Forms only.** My site stays where it is; I just want a working form backend.
- [ ] **Site only.** Host my static site; I don't need forms yet.
- [ ] **Both.** Host my site with working forms.

## 2. About your site

- Site / business name:
- Domain (e.g. example.com):
- Who manages the domain's DNS (Cloudflare, Namecheap, GoDaddy, not sure):
- Contact email for you (setup questions and confirmations go here):

## 3. Forms (skip if "site only")

Where should each lead go the moment it's submitted? Check all that apply and fill in the value:

- [ ] **Email me.** Address(es):
- [ ] **GoHighLevel.** Inbound-webhook workflow URL (Automation → Workflow → Inbound Webhook trigger → copy URL):
- [ ] **Google Sheet.** Apps Script web-app URL (ask if you need the 3-line script):
- [ ] **Some other CRM / Zapier / Make.** Webhook URL:

- Thank-you page path on your site (default `/thank-you`):

If your site is hosted elsewhere (forms-only setup), also:

- Your site's exact origin, scheme included (e.g. `https://www.example.com`):

## 4. Site hosting (skip if "forms only")

However is easiest:

- [ ] Git repo URL (plus the build command if it isn't `npm run build`):
- [ ] I'll send a zip of the built output (the `dist/` folder)

- Does the domain currently point at another host that needs to keep working until cutover? (yes/no):

## 5. Anything else

Expected traffic, extra forms beyond a contact form, deadlines, or anything unusual:

---

### What happens next

You get back: your live URL and/or a one-line form embed for your pages, a private key for downloading your own lead history, and (for site hosting on your own domain) the single DNS record to set. Leads are stored on the hosting server and forwarded to the destinations you chose above.
