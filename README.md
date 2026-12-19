# Dhanush K · Portfolio

A personal site built with the Next.js App Router, TypeScript and Tailwind CSS. Project illustrations are local SVG drawings. Geist and Geist Mono are bundled through Fontsource.

## Local development

Use Node.js 24 LTS or a compatible newer version with npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Stop the server with Control-C.

## Editing the site

- Update projects, repositories, photographs, journal entries, experience, education and email in `app/content.ts`. Each slug is also the public page URL.
- Edit Journey milestones in `app/journey.tsx`. Certificate previews live in `app/credentials/`.
- Update the sidebar, location, LinkedIn link and page metadata in `app/layout.tsx`. The introductory text lives in `app/page.tsx`.
- Add JPEGs to `app/photos/`, import them in `app/photos.ts` and include each album in `app/content.ts`. The first photograph is the cover.
- Adjust project illustrations in `app/art.tsx` and card styling in `app/style.css`.
- Before launch, review the journal drafts, current location, public contact address and project links.

## Production

Set `SITE_URL` to the full HTTPS origin of your custom domain in the hosting environment before building. It provides the base for Next.js metadata. Local development works without it.

```sh
npm ci
npm run check
npm run build
npm start
```

For managed hosting, import the repository as a Next.js project with the repository root as the project directory. Use the build script above. For self-hosting, run the Node.js server behind an HTTPS reverse proxy. The site uses Next.js image optimization.

Add the custom domain in the host's settings. Apply the DNS records provided by that host and verify HTTPS. Redirect the alternate hostname to the preferred domain. Check the home page, /about, /pi-labs, /riderflow and /?show=journey&view=list after deployment.
