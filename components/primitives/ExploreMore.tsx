"use client";

import { useState, type ReactNode } from "react";

type ExploreMoreProps = {
  /** Rows added on each click of the button (for now copies of the existing cards). */
  more: ReactNode;
  wrapClassName?: string;
  buttonClassName?: string;
};

export function ExploreMore({ more, wrapClassName, buttonClassName }: ExploreMoreProps) {
  const [pages, setPages] = useState(0);
  return (
    <>
      {Array.from({ length: pages }, (_, i) => (
        <div key={i}>{more}</div>
      ))}
      <div className={wrapClassName}>
        <button type="button" className={buttonClassName} onClick={() => setPages((n) => n + 1)}>
          Explore More
        </button>
      </div>
    </>
  );
}
