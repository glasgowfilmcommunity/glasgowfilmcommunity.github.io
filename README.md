# Glasgow Film Community website

Static website designed for GitHub Pages. No installation, build command, API key or database is required.

## Publish
1. Extract the ZIP on your computer.
2. Open https://github.com/glasgowfilmcommunity/glasgowfilmcommunity.github.io
3. Choose **Add file > Upload files**. Drag the extracted files and the `assets` folder into the upload area, not the ZIP or its enclosing folder. Replacing the existing index.html and README.md is intentional.
4. Commit to `main` if allowed, or create a branch and merge a pull request.
5. In Settings > Pages, verify Deploy from a branch, `main`, `/ (root)`. Check Actions for a successful deployment.
6. Visit https://glasgowfilmcommunity.github.io/

## Edit community details
Open `config.js` in GitHub, click the pencil, edit the quoted values and commit. All pages share these settings. Empty values keep safe placeholders or link to the contact page rather than a fictitious profile.

- WhatsApp: use an approved public invite URL; remember that a public link can be copied and shared by anyone. Consider admin approval for new joiners.
- Instagram: paste the complete profile URL.
- Email: use a dedicated public community email address, not a personal address unless approved.
- Calendar: use a separate community calendar; in Google Calendar Settings and sharing, make it public (only if approved), find Integrate calendar, and copy the public calendar URL and the `src` URL from its embed code. Paste them into `calendarPublic` and `calendarEmbed`. The website has a click-to-load calendar for privacy. Public events must not contain private phone numbers, email addresses or attendee data.
- Admin profiles and gallery: upload photos into `assets/`, set `photo` to the relative path (e.g. `assets/admin-anna.jpg`), and fill in names and descriptions. Obtain permission before posting photographs, names or quotes. Replace or remove placeholder admin entries to match the real team.
- Film diary and testimonials: add entries to the example arrays in `config.js`.

The brand logo is the provided original, resized for the web. The cinema hero is a cropped illustrative image from the earlier AI-generated design mock-up, not a photograph of a verified real venue. Replace it with a licensed or community-owned image whenever desired. No sample events or invented people are presented as real.

## Files
`index.html`, `events.html`, `new-here.html`, `admins.html`, `community.html`, `contact.html` are the six pages. `styles.css` controls appearance; `script.js` handles navigation, settings, gallery and calendar. All paths are relative. To preview locally, open index.html in your browser after extracting the entire folder.
