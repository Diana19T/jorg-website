"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { useSlideIn } from "@/components/primitives/useSlideIn";
import styles from "./SizeGuide.module.css";

/** JORG size, internal diameter / circumference (mm), Europe, USA / Canada */
const SIZE_CHART: [string, string, string, string][] = [
  ["4", "14.1 / 44.2", "44", "3"],
  ["5", "14.3 / 44.8", "45", "3 1/4"],
  ["6", "14.7 / 46.1", "46", "3 3/4"],
  ["7", "14.9 / 46.8", "47", "4"],
  ["8", "15.3 / 48.0", "48", "4 1/2"],
  ["9", "15.7 / 49.3", "49", "5"],
  ["10", "15.9 / 50.0", "50", "5 1/4"],
  ["11", "16.3 / 51.2", "51", "5 3/4"],
  ["12", "16.5 / 51.9", "52", "6"],
  ["13", "16.9 / 53.1", "53", "6 1/2"],
  ["14", "17.3 / 54.4", "54", "7"],
  ["15", "17.5 / 55.1", "55", "7 1/4"],
  ["16", "17.9 / 56.3", "56", "7 3/4"],
];

type SizeGuideProps = {
  open: boolean;
  onClose: () => void;
  size: string | null;
  onSelect: (size: string) => void;
};

/** "Size guide" panel: slides over the page like the bag, with the dimmed background. */
export function SizeGuide({ open, onClose, size, onSelect }: SizeGuideProps) {
  const { mounted, shown } = useSlideIn(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!mounted) return null;

  // Rendered into <body> so no sticky / clipped ancestor on the page can move or cover it.
  return createPortal(
    <>
      <div className={styles.overlay} data-shown={shown} onClick={onClose} aria-hidden="true" />
      <aside className={styles.panel} data-shown={shown} role="dialog" aria-modal="true" aria-labelledby="size-guide-title">
        <div className={styles.head}>
          <p className={styles.headTitle}>Size guide</p>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M1 1l10 10M11 1 1 11" stroke="#1d1d1d" strokeWidth="1.2" />
            </svg>
          </button>
        </div>

        <div className={styles.body}>
          <h2 id="size-guide-title" className={styles.title}>
            How to find your ring size
          </h2>
          <p className={styles.text}>
            To find your ring size accurately, we recommend measuring your finger at the end of the day, when it is
            neither too warm nor too cold. Remember that sizes can differ slightly between your hands, so if you plan to
            wear your JORG ring on your right hand, measure that hand.
          </p>


          <h3 className={styles.subtitle}>Measuring your finger</h3>
          <ol className={styles.steps}>
            <li>Use a piece of string, ribbon, a strip of paper or a tape measure.</li>
            <li>Wrap it around the base of your finger and mark the point where the ends meet.</li>
            <li>Lay the string or paper flat and measure its length in millimetres (mm).</li>
            <li>Use the table below to find your ring size.</li>
          </ol>

          <h3 className={styles.subtitle}>Using a ring you already own</h3>
          <ol className={styles.steps}>
            <li>Choose a ring that fits the finger well.</li>
            <li>Measure its internal diameter in millimetres (mm).</li>
            <li>Use the table below to find the matching size in millimetres (mm).</li>
          </ol>

          <h3 className={styles.subtitle}>Helpful tips</h3>
          <ul className={styles.tips}>
            <li>Measure your finger at the end of the day.</li>
            <li>Don&apos;t measure your finger when it is hot or cold.</li>
            <li>Remember that your two hands differ slightly in size.</li>
            <li>Make sure the size you choose leaves enough room for the ring to slide easily over the whole finger.</li>
          </ul>

          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col" colSpan={2}>
                  JORG size
                </th>
                <th scope="col">
                  Internal diameter /<br />
                  circumference (mm)
                </th>
                <th scope="col">Europe</th>
                <th scope="col">
                  USA /<br />
                  Canada
                </th>
              </tr>
            </thead>
            <tbody>
              {SIZE_CHART.map(([jorg, mm, eu, us]) => (
                <tr key={jorg} data-selected={size === jorg}>
                  <td className={styles.checkCell}>
                    <input
                      type="checkbox"
                      className={styles.check}
                      checked={size === jorg}
                      onChange={() => onSelect(jorg)}
                      aria-label={`Choose size ${jorg}`}
                    />
                  </td>
                  <td>{jorg}</td>
                  <td>{mm}</td>
                  <td>{eu}</td>
                  <td>{us}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </aside>
    </>,
    document.body,
  );
}
