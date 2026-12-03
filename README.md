# Javad Mammadaliyev — Portfolio

My personal portfolio showcasing my work in full-stack development and applied AI, alongside my experience, education, and technical skills. I'm a Computer Science student at the University of Calgary, expecting to graduate in May 2028.

[Visit the portfolio](https://eventfulogee4.github.io/)

## Features

- Selected projects: **Aither**, **EngMaster**, and **UniFind**.
- Experience and leadership, education, and a categorized technical toolkit.
- Downloadable résumé and direct email, LinkedIn, and GitHub links.
- Responsive layouts for phones, tablets, laptops, and wide desktop monitors. Above a 1,500px viewport width, content, typography, artwork, and spacing scale up while paragraph widths remain bounded for readability.
- Custom project illustrations, animated orbital artwork, and scroll-triggered transitions.
- Keyboard navigation, a skip-to-content link, visible focus states, and reduced-motion support.

## Built with

React 19, Vite 7, and plain CSS, with custom SVG and CSS artwork. ESLint is configured for code checks, and `gh-pages` handles GitHub Pages deployment.

## Run locally

Use Node.js **20.19+ within the 20.x release line, or 22.12+**, and npm, matching Vite's supported Node.js versions.

```bash
git clone https://github.com/EventFulOgee4/eventfulogee4.github.io.git
cd eventfulogee4.github.io
npm ci
npm run dev
```

Open the local URL printed by Vite. The portfolio is a static frontend and requires no API keys or environment variables to run.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server with hot reload. |
| `npm run build` | Create the production site in `dist/`. |
| `npm run preview` | Preview an existing production build locally. |
| `npm run lint` | Run the configured ESLint checks. |
| `npm run deploy` | Build the site and publish `dist/` to the `gh-pages` branch. |

## Editing the portfolio

The active page is rendered from `src/App.jsx` and styled by `src/index.css`.

| File | Contents |
| --- | --- |
| `src/App.jsx` | Portfolio content, project and skill data, navigation, and section interactions. |
| `src/index.css` | Global styling, responsive layouts, animations, and wide-screen adjustments. |
| `src/components/PortfolioArt.jsx` | Orbital illustration and project artwork. |
| `src/main.jsx` | React entry point and global stylesheet import. |
| `public/` | Static assets, including `Javad_Mammadaliyev_Resume.pdf`. |
| `index.html` | HTML shell and page metadata. |
| `vite.config.js` | Vite configuration and deployment base path. |

Other section components and their styles remain in `src/components/` and `src/styles/` from an earlier implementation; they are not used by the current `App.jsx`.

To update the résumé, replace `public/Javad_Mammadaliyev_Resume.pdf`, or update the résumé path in `src/App.jsx` if the filename changes.

## Deploy to GitHub Pages

With push access to the repository, run:

```bash
npm run deploy
```

The `predeploy` script runs the production build automatically. The deploy script then publishes the output to `gh-pages`.

In the repository's GitHub Pages settings, configure deployment from the **`gh-pages` branch** and its **root directory**. The current Vite `base: '/'` is configured for the account-level site at `eventfulogee4.github.io`. If you reuse this code for a project site hosted under a repository path, adjust `base` in `vite.config.js` accordingly.

## Contact

Suggestions and feedback are welcome!

- [Email](mailto:cavadmamedaliev@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/javad-mammadaliyev-a00700334/)
- [GitHub](https://github.com/EventFulOgee4)

## License

This project is available under the [MIT License](LICENSE.md).
