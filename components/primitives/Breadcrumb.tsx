import styles from "./Breadcrumb.module.css";

export type BreadcrumbItem = {
  label: string;
  href?: string; // omitted for the current (final) page
};

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
      <ol className={styles.list}>
        {items.map((item, i) => (
          <li key={item.label} className={styles.item}>
            {item.href ? (
              <a href={item.href}>{item.label}</a>
            ) : i === items.length - 1 ? (
              <span aria-current="page">{item.label}</span>
            ) : (
              <span className={styles.muted}>{item.label}</span>
            )}
            {i < items.length - 1 && (
              <span className={styles.separator} data-before-current={i === items.length - 2}>
                /
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
