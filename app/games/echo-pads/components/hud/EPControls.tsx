import ControlHints from "@/app/games/components/ControlHints";
import { PADS, PAD_STYLES } from "../../utils/constants";

export default function EPControls() {
  return (
    <ControlHints
      hints={[
        ...PADS.map((pad) => ({
          keys: PAD_STYLES[pad].keys,
          label: PAD_STYLES[pad].name.toLowerCase(),
        })),
        { keys: "Space / Enter", label: "start" },
        { keys: "Enter", label: "play again" },
      ]}
    >
      <span>or tap the pads</span>
    </ControlHints>
  );
}
