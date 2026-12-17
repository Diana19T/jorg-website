import { ROUTES } from "@/components/routes";
import styles from "./CollectionSection.module.css";

type CollectionSectionProps = {
  heading: string;
  headingColor: string;
  body: string;
  bodyColor: string;
  bodyWidth: number;
  buttonLabel?: string;
  buttonHref?: string;
  /** phone layout: narrower heading so it wraps like the mobile design */
  mobileHeadingWidth?: number;
};

export function CollectionSection({
  heading,
  headingColor,
  body,
  bodyColor,
  bodyWidth,
  buttonLabel,
  buttonHref = ROUTES.product,
  mobileHeadingWidth,
}: CollectionSectionProps) {
  return (
    <div className={styles.section} data-has-button={Boolean(buttonLabel)}>
      <h2
        className={styles.heading}
        style={{ color: headingColor, ...(mobileHeadingWidth ? { ["--m-heading-width" as string]: `${mobileHeadingWidth}px` } : {}) }}
      >
        {heading}
      </h2>
      <p className={styles.body} style={{ color: bodyColor, width: bodyWidth }}>
        {body}
      </p>
      {buttonLabel && (
        <a href={buttonHref} className={styles.button} style={{ color: headingColor }}>
          {buttonLabel}
        </a>
      )}
    </div>
  );
}
