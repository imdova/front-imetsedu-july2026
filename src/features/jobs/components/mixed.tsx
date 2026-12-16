import { Fragment } from "react";

/*
 * A run of Latin words is isolated as one unit: isolating word by word would
 * reverse "Sales Case" inside a right-to-left line.
 */
const LTR_RUN = /([A-Za-z][A-Za-z0-9'-]*(?: [A-Za-z][A-Za-z0-9'-]*)*|\d+(?:[,.:]\d+)*)/g;

/** Arabic copy with its English terms and numbers wrapped in <bdi>. */
export function Mixed({ children }: { children: string }) {
  return (
    <>
      {children.split(LTR_RUN).map((part, i) =>
        i % 2 ? <bdi key={i}>{part}</bdi> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}
