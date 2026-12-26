/* Space, Enter and ArrowDown all start the game and drop the slab */
export const DROP_KEYS: readonly string[] = [" ", "Enter", "ArrowDown"];

export const isDropKey = (key: string): boolean => DROP_KEYS.includes(key);

/* after a topple, Enter starts a new run */
export const RESTART_KEY = "Enter";
