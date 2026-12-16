"use client";

import * as React from "react";

/** Insert / edit / remove / duplicate / reorder the steps of a drip flow. */
export function useFlowSteps<K extends string, S extends { id: string; type: K }>(
  initial: S[],
  /** Builds a blank step of a type, with a fresh id. */
  create: (type: K) => S,
  onChange: () => void,
) {
  const [steps, setSteps] = React.useState<S[]>(initial);
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  const insertAt = (index: number, type: K) => {
    const step = create(type);
    setSteps((s) => [...s.slice(0, index), step, ...s.slice(index)]);
    setSelectedId(step.id);
    onChange();
  };
  const update = (id: string, patch: Partial<S>) => {
    setSteps((s) => s.map((st) => (st.id === id ? ({ ...st, ...patch } as S) : st)));
    onChange();
  };
  const remove = (id: string) => {
    setSteps((s) => s.filter((st) => st.id !== id));
    setSelectedId((sel) => (sel === id ? null : sel));
    onChange();
  };
  const duplicate = (id: string) => {
    setSteps((s) => {
      const i = s.findIndex((st) => st.id === id);
      if (i < 0) return s;
      const copy = { ...s[i], id: create(s[i].type).id } as S;
      return [...s.slice(0, i + 1), copy, ...s.slice(i + 1)];
    });
    onChange();
  };
  const move = (id: string, dir: -1 | 1) => {
    setSteps((s) => {
      const i = s.findIndex((st) => st.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= s.length) return s;
      const next = [...s];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
    onChange();
  };

  const selected = steps.find((s) => s.id === selectedId) ?? null;

  return { steps, selected, selectedId, setSelectedId, insertAt, update, remove, duplicate, move };
}
