# sabrina-personal-page

Personal portfolio of **Sabrina Cesar**, a designer focused on UX Research and a Graphic Design student. The site presents her background, the tools she works with and three UX/UI case studies. The content is in Brazilian Portuguese.

It is a single static page written in plain **HTML, CSS and JavaScript**, with no frameworks, dependencies or build step. The layout follows the original Figma portfolio (`portfólio`, 2026) and adds animations and interactive details on top of it.

## Sections

| Section | Contents |
| --- | --- |
| **Hero** | "Portfólio" title inside Figma-style selection boxes, with multiplayer cursors ("2026", "Sabrina", "você") |
| **Sobre** | Introduction ("Olá,"), photo and contact links (LinkedIn, Behance, Instagram, e-mail) |
| **Trajetória** | Education (Universidade Cruzeiro do Sul, Google UX on Coursera) and experience (Reis Revisional, V4 Company) |
| **Marquee** | Skills strip: UX Research, Design Thinking, Prototipação, Design System, Arquitetura da Informação, Testes de Usabilidade |
| **Softwares** | Figma, Sketch, Miro, Maze, Hotjar, Google Analytics |
| **Projetos** | Case studies: *Educa — Gestão Universitária*, *SportStream* and *Planejamento de Viagens* |
| **Footer** | "Obrigada!" sign-off, social links and back-to-top link |

## Interactions and animations

- **Hero intro:** the selection boxes draw themselves in, the text fades in and the cursors slide into place.
- **Cursors that follow the mouse:** the "você" cursor follows the pointer inside the hero, and the green cursor follows it inside the softwares card. Each one glides back to its resting spot when the pointer leaves.
- **Scroll reveals:** content fades and slides in as it enters the viewport. "Projetos" and "Obrigada!" are revealed with a handwriting-style wipe.
- **Infinite marquee:** the skills list is cloned to fill any screen width and loops without a gap. It speeds up and changes direction with scrolling, and pauses on hover.
- **Project mockups:** they tilt in 3D as the pointer moves over them.
- **Decorative shapes:** the flower, gear and star rotate with scroll, and the sparkles twinkle.
- **Navigation:**
  - a scroll progress bar runs along the top
  - the header gets a frosted background after scrolling and highlights the link of the section in view
  - on small screens the links open as a full-screen menu
- **Small touches:**
  - a button copies the e-mail address and confirms with a toast
  - the year in the header and footer comes from `new Date().getFullYear()`

### Accessibility

- With **reduced motion** turned on in system settings, animations are disabled and content shows immediately.
- Mouse-only effects (cursor following, tilt) run only on devices with a fine pointer.
- The page includes a skip link, visible focus styles, alt text on images, and `aria-hidden` on decorative elements.
- The layout is responsive from 320px phones to wide desktops.

## Project structure

```
.
├── index.html          # all page content and markup
├── css/
│   └── style.css       # design tokens, layout, components, animations, breakpoints
├── js/
│   └── main.js         # reveals, scroll effects, marquee, cursor follow, tilt, menu, copy e-mail
└── assets/
    └── img/            # portrait, project mockups and tool icons (WebP)
```

## Running locally

There is nothing to install. Open `index.html` in a browser, or serve the folder with any static server:

```bash
# Python
python3 -m http.server 8000

# or Node
npx serve .
```

Then visit <http://localhost:8000>. With `npx serve`, use the address it prints, which is usually port 3000.

To publish it, upload the folder as-is to any static host, such as GitHub Pages, Netlify, Vercel or Cloudflare Pages.

## Customizing

- **Content:** edit the text directly in `index.html`. Each section is marked with a comment such as `<!-- ============ PROJETO 1: EDUCA ============ -->`.
- **Colors and fonts:** change the CSS variables in `:root` at the top of `css/style.css` (`--yellow`, `--pink`, `--blue`, `--font-script`, and so on).
- **Hero layout:** each selection box and cursor is positioned with inline CSS variables in design units of a 625-unit-wide stage:
  - `--x` and `--y` set its position
  - `--w` and `--h` set its size
  - `--fs` sets the font size
  - `--tx` and `--ty` nudge the text inside the box
  - `--d` sets its animation delay
- **Adding a project:** copy one of the `<article class="project …">` blocks, then swap the image, text and tags.
- **Marquee speed:** change `BASE_SPEED` (pixels per second) in `js/main.js`.

## Credits

- Design and content: Sabrina Cesar
- Fonts: [Pinyon Script](https://fonts.google.com/specimen/Pinyon+Script), [Jacquard 12](https://fonts.google.com/specimen/Jacquard+12) and [Lexend](https://fonts.google.com/specimen/Lexend), all from Google Fonts
- Tool logos belong to their respective owners.
