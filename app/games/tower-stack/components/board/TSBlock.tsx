import type { TSBlockProps } from "../../interfaces/TowerStackTypes";
import { BLOCK_HEIGHT, blockColor } from "../../utils/constants";

/* one slab of the tower, positioned by row from the stage floor */
export default function TSBlock({ block, row, moving = false }: TSBlockProps) {
  return (
    <div
      aria-hidden
      className={`absolute rounded-sm ring-1 ring-inset ring-black/25 ${
        moving ? "shadow-[0_0_12px_rgba(255,255,255,0.45)]" : ""
      }`}
      style={{
        left: block.x,
        width: block.width,
        bottom: row * BLOCK_HEIGHT,
        height: BLOCK_HEIGHT,
        backgroundColor: blockColor(row),
        backgroundImage:
          "linear-gradient(to bottom, rgba(255,255,255,0.28), rgba(0,0,0,0.12))",
      }}
    />
  );
}
