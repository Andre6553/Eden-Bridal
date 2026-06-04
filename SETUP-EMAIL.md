# Eden Bridal — free booking forms (Web3Forms)

All booking forms use **Web3Forms free plan** — always free, no Pro upgrades, no server setup.

## What you get in each email

- Customer name, email, message  
- **Dress requested** (dress name for gown enquiries)  
- **Dress photo link** — only when your site is on a public URL (not localhost)

Dress photos are **not attached** to the email (that requires a paid plan). You see the dress name in every enquiry; use the photo link when the site is live.

## Your key (already set)

Key is in `js/email-config.js`. It must match the inbox you verified at [web3forms.com](https://web3forms.com/).

To change the receiving email: log in to Web3Forms → your form → change destination email.

## Optional — photo link on your phone

After you publish the site (any free host: Vercel, Netlify, etc.), set in `js/email-config.js`:

```js
publicSiteUrl: "https://your-real-website.com",
```

Or leave it empty — the live site URL is detected automatically when customers use the public site.

## Limits (free plan)

- About **250 submissions per month**  
- Text fields only — **no file attachments**

That is enough for a bridal boutique.

## Test

1. Open any dress page on your site  
2. Fill in the form → Submit  
3. Check the Gmail inbox linked to Web3Forms  

No `vercel dev`, no Gmail app password, no paid features.
