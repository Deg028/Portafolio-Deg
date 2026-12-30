---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/proyectos/[slug].astro"]
---

# Surface brief: portfolio home + project pages

Scope: `src/pages/index.astro` (home) and `src/pages/proyectos/[slug].astro` (one page per project). Mode: Experience. Audience and claims: see PRODUCT.md (recruiters; only confirmed facts).

Job: a recruiter sees every project at once, opens one, understands what it proves, and reaches contact or CV.

Proof on hand: 3 projects with real screenshots (Retro Beats image is a placeholder graphic, flagged for the owner). No case-study text yet: project pages render problem/challenge/learned only when present in projects.json.

Constraints: static Astro, works without JS (cartridges are links), dev-only admin panel keeps working with new optional fields, light + dark themes, reduced motion honored, content visible in print.

User steer on the chosen card (verbatim): "Cambiale a unos colores mas retro y los proyectos hazlos como si fueran cartuchos de videojuegos de nintendo switch, agregale animacion y transicion cuando se mueva en el cursor". Translation: retro console palette; projects drawn as original game-card cartridges (the small rectangular card silhouette with notch and contact strip), with no Nintendo marks, logos or trade dress; pointer-driven motion and transitions.

Open decisions: real name (owner: "Deg" only for now); CV file (slot shown as pending); "Demuestra" lines are authored from the project descriptions and should be confirmed by the owner.

## Direction contract

THESIS: The portfolio is an original save-game manager. Each project is a game cartridge slotted into a memory card; the visitor selects one and opens it like a saved game. It refuses the developer-portfolio default: greeting hero, typed role, terminal window, equal card grid.

OWN-WORLD: Warm console plastic ground (#cfc6b4) with a recessed plum card bay (#3a3046) ruled into block cells. Cartridges are game-card silhouettes with a corner notch, grip ridges and a contact strip, each carrying a printed label (real screenshot, title, stack) in its own retro label color: mustard #e3a72f, teal #2d7d6f, brick red #c0432f. Ink #221f2a. One hot color, #ff5a1f, marks only the selected cartridge. Silkscreen for display at 28px and up, Chivo for text, Chivo Mono for data labels. Dark theme: the same console at night, plum-charcoal ground and lit labels.

STORY: In one glance the recruiter sees who Deg is (strip) and every project (cartridges). They point at or select a cartridge, the preview shows the real screenshot and what the project proves, and they open its page or jump to contact. They leave remembering one project and how to reach Deg.

FIRST VIEWPORT: Profile strip across the top: pixel portrait sprite, "Deg", "Desarrollador full stack · 2+ años · Disponible para empleo", nav Proyectos / Sobre mí / Contacto, CV (pendiente), theme switch. Below, at 1440: left about 42% is the cartridge bay "Ranura 1" (cartridges in a 3-column grid, free dashed slots, capacity bar "3 de 15 bloques usados"); right about 58% is the preview of the selected cartridge: Silkscreen title, big screenshot, registered spec row Tipo / Stack / Demuestra, actions "Abrir partida" (primary), "Demo ↗", "Código ↗". Phone: strip, then cartridges two per row; each opens its page.

FORM: "Tarjeta de memoria", candidate 4 of the round-2 grounded list (re-roll 1), seed:b65d0096dc47ada7. Signature interaction: cartridges tilt toward the pointer with a moving label glare; selecting seats the cartridge and wipes the preview in; opening runs a cross-document view transition from the cartridge label to the project page's screenshot.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
