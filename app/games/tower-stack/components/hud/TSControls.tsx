import ControlHints from "@/app/games/components/ControlHints";

export default function TSControls() {
  return (
    <ControlHints
      hints={[
        { keys: "Space / Enter / ↓", label: "drop slab" },
        { keys: "Enter", label: "stack again after a topple" },
      ]}
    >
      <span>or tap the stage</span>
    </ControlHints>
  );
}
