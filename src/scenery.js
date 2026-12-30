import { createExit as exit } from 'madness-classics/venue/scenery';

export { createVenueMeshes } from 'madness-classics/venue/scenery';

/** The meshes of a stop, the engine's, with every floor laid square. */
export function createVenueMeshes(GFX, built, venue) {
  for (const parts of Object.values(built.floors)) laySquare(parts);
  for (const key of ['sticky', 'ice']) if (built[key]) laySquare(built[key]);
  return venueMeshes(GFX, built, venue);
}

/** The way out of a track: the engine's frame with a lit sign, with this game's words on it. */
export const createExit = (GFX, venue, options = {}) => exit(GFX, venue, { signs: { exit: 'CUT', last: 'THE END' }, ...options });
