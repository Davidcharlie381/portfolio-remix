import { useState } from "react";

const focusAreas = ["onchain products", "useful tools", "web experiences"];

export default function RoleCycler() {
  const [activeFocus, setActiveFocus] = useState(0);

  function cycleFocus() {
    setActiveFocus((current) => (current + 1) % focusAreas.length);
  }

  return (
    <button
      type="button"
      onClick={cycleFocus}
      aria-label="Change the kind of work I build"
      className="focus-cycle group inline-flex items-center gap-3 rounded-full border border-foreground/15 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
    >
      <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
      <span aria-live="polite">{focusAreas[activeFocus]}</span>
      <span className="text-muted transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span>
    </button>
  );
}
