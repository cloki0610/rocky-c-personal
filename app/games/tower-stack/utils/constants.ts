/* stage height in world pixels; the width lives in game.ts with the rules */
export const STAGE_HEIGHT = 480;
export const BLOCK_HEIGHT = 24;
/* the camera keeps the moving slab this many rows above the stage floor */
export const CAMERA_ROW = 10;
/* seconds for the camera to follow the tower up one row */
export const CAMERA_DURATION_S = 0.25;
/* seconds for a cut piece to fall off the stage */
export const DEBRIS_DURATION_S = 0.9;
/* how far below its row a cut piece falls before vanishing */
export const DEBRIS_FALL = STAGE_HEIGHT;

/* each row shifts the block hue so the tower reads as a gradient */
export const blockColor = (row: number): string =>
  `hsl(${(190 + row * 11) % 360} 70% 58%)`;
