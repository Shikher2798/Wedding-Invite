# Khushi & Shikher — Wedding Invitation

A single-page wedding invitation website built with plain HTML, CSS and JavaScript. It needs no framework, build step, backend or package installation.

## Event details

**Wedding ceremony**
- Date: Saturday, 20 February 2027, 7:00 PM
- Venue: The Sapphire Grand, near IT Park, Ved Vyas Puri - Phase 1, Ansal's Sushant City, Meerut, Uttar Pradesh
- Map: https://maps.app.goo.gl/inCxXJKfewf8ibTu8

**Reception**
- Date: Monday, 22 February 2027, 7:00 PM
- Venue: Shree Garden, Adarsh Nagar, Roorkee
- Map: https://maps.app.goo.gl/kqjKQZ36gctZSbSz5

**Family coordinators**
- Sanjeev Goyal (Father): +91 89543 96548
- Prakher Goyal (Brother): +91 84397 04034

## Project files

```
index.html   The invitation page (structure and text)
style.css    All styling
script.js    The translations, countdown, music and button logic
couple.png   The couple's photo shown in "The couple" section
music.mp3   Background music (plays only after a visitor taps the music button)
preview.jpg  Image shown when the link is shared on social media
README.md    This file
```

## Making changes

- **Text and details:** edit the `T.en` dictionary near the top of `script.js`. The keys match the `data-i18n` attributes in `index.html`.
- **Wedding and reception dates:** the countdown target is set in the `var target` line in `script.js`. Change it to a new date in `YYYY-MM-DDTHH:MM:SS+05:30` format.
- **Photo:** replace `couple.png` with a new file of the same name, or change the `src` of the `<img>` tag in `index.html`.
- **Music:** replace `music.mp3`. Keep the same file name, or change `AUDIO_SRC` in `script.js`.

## Publish with GitHub Pages

1. Create a public repository on GitHub.
2. Upload `index.html`, `style.css`, `script.js`, `couple.png`, `music.mp3`, `preview.jpg` and `README.md` to the repository root, so `index.html` sits at the top level of the repository.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select branch `main` and folder `/ (root)`, then click **Save**.
5. Wait a minute or two. The site will be available at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Notes

- The page opens with a curtain animation. Visitors tap **Open invitation** to reveal it.
- The "Save the Date" and "Share on WhatsApp" buttons use the wedding details above.
- The page loads the Cormorant Garamond, Montserrat and Noto Devanagari fonts, plus the Tailwind CSS script, from the internet, so an internet connection is needed for it to look as intended.
