import { Fragment, type ReactNode } from "react";

/**
 * Tiny markup used in the dictionaries:
 *   *text*  → highlighted (<em>, gradient)
 *   |       → line break
 */
export interface RichSegment {
  text: string;
  highlight: boolean;
}

export function parseRich(source: string): RichSegment[][] {
  return source.split("|").map((line) =>
    line
      .split("*")
      .map((text, index) => ({ text, highlight: index % 2 === 1 }))
      .filter((segment) => segment.text.length > 0),
  );
}

export function RichText({ text }: { text: string }): ReactNode {
  return parseRich(text).map((line, lineIndex) => (
    <Fragment key={lineIndex}>
      {lineIndex > 0 && <br />}
      {line.map((segment, i) => (segment.highlight ? <em key={i}>{segment.text}</em> : <Fragment key={i}>{segment.text}</Fragment>))}
    </Fragment>
  ));
}
