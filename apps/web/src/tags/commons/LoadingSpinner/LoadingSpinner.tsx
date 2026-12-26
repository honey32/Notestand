import styles from './LoadingSpinner.module.scss';

/** @public */
export function LoadingSpinner({ contained = false }: { contained?: boolean }) {
  const className = contained
    ? `${styles.loading_spinner} ${styles.contained}`
    : styles.loading_spinner;
  return (
    <div className={className}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className={styles.loading_spinner_dot}></div>
      ))}
    </div>
  );
}
