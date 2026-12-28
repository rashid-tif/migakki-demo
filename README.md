# Migakki Skin & Hair Clinic: website

A one-page site in plain HTML, CSS and JavaScript. There is no framework, no build step and nothing to install.

## Files

```
index.html       all the content and text
css/style.css    all the styling
js/main.js       all the interactions
art/             images (WebP)
```

## Run it on your computer

Open a terminal in this folder and run:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Any other static server works too.

## Put it live

Upload the whole folder to any host (Hostinger, cPanel, Netlify, Vercel, S3). Keep the folder structure as it is. `index.html` must sit at the root.

If it replaces the current migakki.com, keep the existing `/services`, `/blog`, `/doctors`, `/virtual-tour`, `/about`, `/contact`, `/privacy` and `/terms` pages, because this page links to them.

## Sections, in order

| Section | id in `index.html` | What it does |
|---|---|---|
| Opening | `top` | Visitor rubs the dust off the painting. It plays by itself if nobody touches it. |
| Stories | `stories` | Xerf, hair transplant, acne, after pregnancy, skin and health. For her / For him. |
| Treatments | `yours` | Tap a point on the painting to see treatments. |
| Ages | `ages` | Teens, women, pre-menopause, men. |
| Clinic tour | `clinic` | Nine rooms. Drag to look, tap the pearl to move on. |
| How we work | `doctors` | Diagnose, treat, maintain. |
| Doctor | `team` | Dr. Zeba Basheer. |
| Founders | `founders` | Two quotes. |
| Journal | `journal` | Links to blog posts. |
| Booking | `book` | Builds a message from the choices. |

To remove a section, delete its `<section>` in `index.html`, and its links in the menu. `ages`, `team`, `founders` and `journal` can be deleted on their own. `top`, `stories`, `yours`, `clinic`, `doctors` and `book` also have code in `main.js`, so remove their commented block there too, or the script will stop with an error.

## Still to do before launch

1. **Connect the form.** The booking form does not send anything to a server. "Email this request" opens the visitor's mail app with the message filled in, addressed to support@migakki.in. To store leads, send the form to your backend, CRM or WhatsApp API. The message is built in the `msg()` function near the end of `main.js`.
2. **Xerf page.** migakki.com has no Xerf page yet, so the Xerf story has no "read more" link. Add one inside the Xerf panel in `index.html` when the page exists.
3. **Medical check.** Have a doctor at the clinic approve the treatment text, above all Xerf and "Skin and health".
4. **Analytics and SEO.** Add your analytics tag, a favicon, a social share image and the canonical URL in `<head>`.

## Changing things

- **Colours:** the variables at the top of `style.css`. `--ink` is the text colour and `--jade` is the green.
- **Story text:** search `id="stories"` in `index.html`. Each story has one block for her (class `f`) and one for him (class `m`).
- **Treatment lists:** the `AR` array at the top of `main.js`.
- **Clinic rooms:** the `TOUR` array at the top of `main.js`, plus the matching images `art/t-*.webp`.

## Browsers

Made for current Chrome, Safari, Edge and Firefox, on phone and desktop. Visitors who have "reduce motion" switched on see the finished state without the animations.

## Credits

- **Fonts:** Newsreader and Anek Latin, loaded from Google Fonts (SIL Open Font License).
- **Paintings:** works by Vermeer, Ingres, Rossetti, Lawrence, Antonello da Messina, Bouguereau, Vigée Le Brun, Van Dyck, Michelangelo and others. The paintings are in the public domain; the pictures come from museum open-access collections and Wikimedia Commons.
- **Clinic, doctor and founder photos, and the logo:** Migakki.

# migakki-demo
