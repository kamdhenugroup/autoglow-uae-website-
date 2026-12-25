# AutoGlow UAE CMS

Payload CMS for autoglow.ae, at cms.autoglow.ae. It runs on the company server next to the website.

- Data: SQLite at `DATABASE_URL`, uploads in `MEDIA_DIR` (both outside this folder, under `/www/cms-data/autoglow-ae`).
- Port: 127.0.0.1:3005 (`npm start`). Nginx serves cms.autoglow.ae from it.
- Content: home, services overview, gallery, contact, services, pages (About, GlanzPro, Privacy, Terms), articles, studios, redirects, and the English/Arabic texts of the menu and footer.
- Each page is stored as sections. A section keeps the website's layout (hidden) plus the texts, links, pictures and lists that fill it, so editors change words and lists while the design stays exactly the same.
- After a save the CMS calls the website's `/api/revalidate` with the shared `REVALIDATE_SECRET`, and the changed pages update within seconds.
- First fill: `NODE_ENV=production npm run payload -- run scripts/import-seed.ts` imports `../cms-seed/*.json` (the content taken from the website code). It skips anything already there.
- Schema changes go through migrations (`npx payload migrate:create name`); they run automatically when the server starts.
