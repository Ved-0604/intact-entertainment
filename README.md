# Intact Events & Entertainment

We book live artists and arrange sound and lighting for weddings, concerts and private events. For availability, call **+91 98272 96012** with your event date, city, venue and preferred act.

[Instagram](https://www.instagram.com/intactentertainment/) · [Website by Ved Sharma](https://www.linkedin.com/in/ved-sharma-a52783290/)

## Artists

The home page features Karandeep Singh Mattou, Adhiroha The Band, Adidev Sufi Band, Shivani, Trilok, Rohan Pathak, DVJ Mohit, Malhar and Mangal Fere. Choose **Get Details** on a slide to open the artist’s Instagram profile.

## Project layout

```text
intact_main_website/
├── index.html
└── assets/
    ├── css/       Site layout and floating visitor counter
    ├── fonts/     Cormorant Garamond and its license
    ├── images/
    │   ├── artists/
    │   ├── brand/
    │   └── events/
    └── js/
        ├── artists.js     Artist names, quotes and profile links
        ├── crest.js       Canvas animation
        ├── slideshow.js   Playback, navigation and artist details
        └── visitors.js    Visit tracking and counter positioning
```

## Local development

Run these commands from the repository root. The site has no build step.

```sh
node scripts/check.mjs
python3 -m http.server 8000 --directory intact_main_website
```

Open [localhost:8000](http://localhost:8000). The counter shows Offline over HTTP. On HTTPS, Abacus estimates visits using browser storage. Switching devices or clearing storage can count a returning visitor again.

## Updating the lineup

Edit the records in `assets/js/artists.js` inside the site folder. A vertical bar in a name marks a line break. Keep the portraits in the same order in `index.html`. Run the check again and review the slides, menu and artist details on desktop and mobile.

## Deployment

Review changes on a feature branch before merging into main. Netlify reads the publish directory from [netlify.toml](netlify.toml). For a manual preview from a linked checkout, run `netlify deploy --dir=intact_main_website`. Add `--prod` only for an approved release.

Cormorant Garamond is distributed under the [SIL Open Font License](intact_main_website/assets/fonts/OFL.txt).
