# Waiting for approval: one cashew film per type

Not on the sites yet. The build does not read this folder.

- `pages.patch`: the page change. Picking a type on the cashew page changes the film. Apply with `git apply waiting/cashew-films/pages.patch`.
- `media/`: the films and stills. Copy them into `media/` before building.

After approval: apply, copy, `npm run build`, run the checks in `tools/`, then delete this folder.
