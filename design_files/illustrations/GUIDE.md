# Illustration guide

How EcoHubs draws illustrations for the website, so every new one looks like it came from the same hand. Based on the cut-paper dividers made for the RCOS presentations (copies in [`reference/`](./reference/)).

## When to use an illustration

- **For things that don't exist yet, or can't be photographed:** EcoHub One, the EcoHubs Network, an idea such as "a rule written down".
- **Not for real people, places or events.** Those get photos. An illustration never stands in for a member or a community that exists.
- **Always say it's an illustration** in the caption when it shows a place ("Illustration. EcoHub One doesn't exist yet.").

## The style: cut paper

Each shape looks like a piece of colored paper cut by hand and laid on an ivory sheet.

- **Flat shapes, no outlines.** Edges come from one color meeting another. The two dashed motifs below are the only strokes.
- **Layers cast a small shadow.** A raised piece gets a copy of itself 6 units lower, in `#0b2e24` at 14–18% opacity, drawn underneath. This is the only depth effect. No gradients, glows, blur or 3D.
- **Soft, slightly uneven forms.** Hills, leaves and paths are curves, not circles and straight lines. Houses are the exception: a plain pentagon with a door and one or two windows.
- **No texture, no text.** Text in a drawing can't be translated and turns to mush when scaled down.
- **Few pieces.** If a shape doesn't read at 320 px wide, remove it.

## Palette

Paper colors, used for illustrations only. Stay inside this list.

| Role                       | Color     | Notes                                                    |
| -------------------------- | --------- | -------------------------------------------------------- |
| Paper (background)         | `#f5f2ea` | `ecohubs-ivory`                                          |
| Distant land               | `#e4e6d8` | Hills far away; barely darker than the paper             |
| Forest                     | `#1f4d38` | Terrace walls, dark houses, darkest leaves               |
| Fern                       | `#3d6b4f` | Middle leaves, second walls                              |
| Sage                       | `#7fa27c` | Terrace tops, light leaves                               |
| Pale sage                  | `#c9d8bf` | Fields, the ground the network sits on                   |
| Sand                       | `#d9b392` | House walls, trunks, paths                               |
| Clay                       | `#c48f6c` | Doors, roofs on sand houses, shaded sand                 |
| Ochre                      | `#d9a441` | **Accent.** Crops, one leaf, one lit window. Two or three small pieces per drawing, never a large area |
| Shadow                     | `#0b2e24` | `ecohubs-deep`, only at 14–18% opacity for paper shadows |

## Motifs and what they mean

Keep the meaning fixed so drawings can be read together across the site.

| Motif                          | Means                                                                 |
| ------------------------------ | --------------------------------------------------------------------- |
| A terraced hill                | One community: a place shaped by the people who live there            |
| Houses                         | People living there. Mix sand and forest houses                       |
| Garden plots with sprouts      | Food grown on the land                                                |
| A tree                         | Time, roots, something that lasts                                     |
| A dashed path between places   | The network. A dashed path always means the network, on every page    |
| An empty dashed outline        | A place, not a connection: room for a community that hasn't joined or started yet. Only ever drawn as a closed shape on the ground, so it can't be read as a path |
| A seedling                     | A beginning                                                           |

No people in place illustrations for now: small figures quickly look like stock art, and they invite the question "who is that?".

## Composition

- **16:9, `viewBox="0 0 1600 900"`**, unless the slot is a different shape. Draw for the slot, don't crop a drawing made for another one.
- **Keep the main subject in the middle 70%.** Slots have rounded corners and may be cropped slightly on small screens.
- **Leave paper showing.** At least a third of the area stays plain ivory.
- **Ground in the lower half, sky above.** A pale sun disk (`#efdcae`) is allowed; birds, clouds and sparkles are not.
- **Check it at 320 px wide.** That is roughly what a phone shows.

## Files and code

- Hand-written SVG in `src/lib/assets/illustrations/`, one file per drawing, named for what it shows (`ecohub-one.svg`).
- Use it as an `<img>` with real `alt` text describing the scene, `loading="lazy"`, and `width`/`height` set to the viewBox so the layout doesn't jump.
- Group shapes by layer (`<g id="far-hills">`, `<g id="terraces">`) so the next person can find their way around.
- Reuse a shape with `<use>` rather than copying the path.
- Keep each file under 20 KB.

## Don't

- Gradients, glow, drop-shadow filters, blur, noise texture
- Outlines or icon-style strokes. The exceptions are the dashed network path and the dashed outline of an empty place, both described under Motifs
- Isometric or 3D perspective
- Text, logos, emoji
- More ochre than the accents above
- Real places, real buildings or anyone who could be mistaken for a member
