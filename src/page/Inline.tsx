import { Fragment, type ReactNode } from "react";

interface Props {
  text: string;
  /** Called with a note number when a marker is tapped. When missing, markers are not shown. */
  onNote?: (id: number) => void;
}

/** Turns **bold**, *italic*, a_{i} subscripts and {n} note markers into elements. */
export function Inline({ text, onNote }: Props) {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\{(\d+)\}|_\{([^}]+)\}/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(<Fragment key={k++}>{text.slice(last, m.index)}</Fragment>);
    if (m[1] !== undefined) out.push(<strong key={k++}>{m[1]}</strong>);
    else if (m[2] !== undefined) out.push(<em key={k++}>{m[2]}</em>);
    else if (m[4] !== undefined) out.push(<sub key={k++}>{m[4]}</sub>);
    else if (onNote) {
      const id = Number(m[3]);
      out.push(
        <button key={k++} type="button" className="note-mark" onClick={() => onNote(id)} aria-label={`Open note ${id}`}>
          {id}
        </button>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(<Fragment key={k++}>{text.slice(last)}</Fragment>);
  return <>{out}</>;
}
