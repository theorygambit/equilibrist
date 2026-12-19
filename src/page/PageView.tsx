import type { Block, TableData } from "../book/types";
import { BOOK_AUTHOR, BOOK_BASED_ON, BOOK_EDITION, BOOK_SOURCE, BOOK_SUBTITLE, BOOK_TITLE } from "../book/chapters";
import type { PageEntry } from "../book/types";
import { Figure } from "../figures/Figures";
import { Inline } from "./Inline";

const two = (n: number) => String(n).padStart(2, "0");

/** A table of data. Cells marked with the diamond are the stable outcomes. */
function DataTable({ table, caption }: { table: TableData; caption: string }) {
  const rowHead = table.rowHead !== false;
  const marked = (r: number, c: number) => table.mark?.some(([mr, mc]) => mr === r && mc === c);
  return (
    <div className="tbl-wrap">
      <table className="tbl">
        <caption className="sr">{caption}</caption>
        <thead>
          <tr>
            {table.head.map((h, i) => (
              <th key={i} scope="col">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) =>
                rowHead && c === 0 ? (
                  <th key={c} scope="row">{cell}</th>
                ) : (
                  <td key={c} className={marked(r, c) ? "is-stable" : undefined}>
                    {marked(r, c) && <i className="tbl-diamond" aria-hidden="true" />}
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Blocks({ blocks, onNote }: { blocks: Block[]; onNote: (id: number) => void }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case "p":
            return (
              <p key={i} className="pg-p">
                <Inline text={b.text} onNote={onNote} />
              </p>
            );
          case "pair":
            return (
              <div key={i} className="pg-pair">
                {[b.a, b.b].map((col, k) => (
                  <section key={k}>
                    <h2>
                      <b>{two(k + 1)}</b> {col.label}
                    </h2>
                    <p>
                      <Inline text={col.text} onNote={onNote} />
                    </p>
                  </section>
                ))}
              </div>
            );
          case "exhibit":
            return (
              <figure key={i} className="pg-exhibit">
                <figcaption>
                  <span>
                    <b>Exhibit {two(b.n)}</b> <i aria-hidden="true">/</i> {b.title}
                  </span>
                  <em>{b.tag}</em>
                </figcaption>
                {b.figure && (
                  <div className="pg-fig">
                    <Figure id={b.figure} />
                  </div>
                )}
                {b.table && <DataTable table={b.table} caption={`Exhibit ${b.n}: ${b.title}`} />}
              </figure>
            );
          case "figure":
            return (
              <figure key={i} className="pg-exhibit pg-exhibit--bare">
                <div className="pg-fig">
                  <Figure id={b.figure} />
                </div>
                {b.caption && <figcaption className="pg-cap">{b.caption}</figcaption>}
              </figure>
            );
          case "takeaway":
          case "try":
          case "question":
            return (
              <aside key={i} className={`pg-call pg-call--${b.t}`}>
                <h2>{b.t === "takeaway" ? "The takeaway" : b.t === "try" ? "Try it" : "The question to take with you"}</h2>
                <p>
                  <Inline text={b.text} onNote={onNote} />
                </p>
              </aside>
            );
        }
      })}
    </>
  );
}

/** One page of the book. */
export function PageView({ entry, onNote }: { entry: PageEntry; onNote: (id: number) => void }) {
  const { data } = entry;

  if (entry.kind === "cover") {
    return (
      <article className="pg pg--cover" data-page={entry.key}>
        <header className="pg-run">
          <span>{BOOK_EDITION}</span>
        </header>
        <div className="pg-cover-body">
          <h1 className="pg-cover-title">{BOOK_TITLE}</h1>
          <p className="pg-cover-sub">{BOOK_SUBTITLE}</p>
          <p className="pg-cover-author">After {BOOK_AUTHOR}’s <em>{BOOK_BASED_ON}</em></p>
        </div>
        <footer className="pg-cover-foot">
          <span>{BOOK_SOURCE}</span>
          <span>6 November 2000</span>
        </footer>
      </article>
    );
  }

  const chapter = entry.chapter;
  const run = (
    <header className="pg-run">
      <span>{BOOK_TITLE}</span>
      <span>
        {chapter ? `Chapter ${two(chapter.number)}` : "Closing"} <i aria-hidden="true">/</i> {two(entry.page)} of {two(entry.of)}
      </span>
    </header>
  );

  if (data.kind === "closing") {
    return (
      <article className="pg pg--opener pg--closing" data-page={entry.key}>
        {run}
        <div className="pg-opener-body">
          <h1 className="pg-title pg-title--xl">{data.title}</h1>
          {data.blocks.map((b, k) => (b.t === "p" ? <p key={k} className="pg-p pg-closing-p">{b.text}</p> : null))}
        </div>
        <footer className="pg-opener-foot">
          <small>A reading companion to</small>
          <strong className="pg-closing-book">{BOOK_BASED_ON}</strong>
          <span>{BOOK_AUTHOR}</span>
          <small>{BOOK_SOURCE}</small>
        </footer>
      </article>
    );
  }

  if (data.kind === "opener") {
    return (
      <article className="pg pg--opener" data-page={entry.key}>
        {run}
        <div className="pg-opener-body">
          <span className="pg-chapter-no">Chapter {two(chapter!.number)}</span>
          <h1 className={`pg-title pg-title--xl${data.title.split(" ").some((w) => w.length > 11) ? " pg-title--long" : ""}`}>{data.title}</h1>
          <p className="pg-deck">{data.deck}</p>
        </div>
        <footer className="pg-opener-foot">
          <strong>{BOOK_EDITION}</strong>
          <span>{data.credit ?? `Based on ${BOOK_AUTHOR}’s November 2000 draft`}</span>
          <small>{data.source}</small>
        </footer>
      </article>
    );
  }

  const notes = chapter?.data?.notes ?? [];
  return (
    <article className="pg" data-page={entry.key} data-notes={notes.length}>
      {run}
      <h1 className="pg-title">{data.title}</h1>
      <p className="pg-deck">{data.deck}</p>
      <div className="pg-body">
        <Blocks blocks={data.blocks} onNote={onNote} />
      </div>
      <footer className="pg-foot">
        <span>After {BOOK_AUTHOR}</span>
        <span>{data.source}</span>
      </footer>
    </article>
  );
}
