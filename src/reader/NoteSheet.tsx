import { useState } from "react";
import type { NoteData } from "../book/types";
import { Inline } from "../page/Inline";
import { IconNext, IconPrev } from "./Icons";
import { Sheet } from "./Sheet";

interface Props {
  notes: NoteData[];
  /** The note to open first. */
  startId: number;
  onClose: () => void;
}

/** Reading notes in a bottom sheet. Step through every note of the chapter with the arrows. */
export function NoteSheet({ notes, startId, onClose }: Props) {
  const first = Math.max(0, notes.findIndex((n) => n.id === startId));
  const [at, setAt] = useState(first);
  const note = notes[at];
  if (!note) return null;
  return (
    <Sheet label="Reading note" onClose={onClose} header={`Note ${note.id}`}>
      <div className="rd-note">
        <p className="rd-note__term">{note.term}</p>
        <p className="rd-note__text">
          <Inline text={note.text} />
        </p>
        <div className="rd-note__nav">
          <button type="button" className="rd-icon-btn" disabled={at === 0} onClick={() => setAt(at - 1)} aria-label="Previous note">
            <IconPrev />
          </button>
          <span>
            {at + 1} of {notes.length}
          </span>
          <button type="button" className="rd-icon-btn" disabled={at === notes.length - 1} onClick={() => setAt(at + 1)} aria-label="Next note">
            <IconNext />
          </button>
        </div>
      </div>
    </Sheet>
  );
}
