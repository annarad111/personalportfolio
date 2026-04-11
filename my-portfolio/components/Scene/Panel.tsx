"use client";
import styles from "./roomscene.module.scss";

type PanelProps = {
  isOpen: boolean;
  title: string;
  subtitle: string;
  list: string[];
  onClose: () => void;
};

export default function Panel({
  isOpen,
  title,
  subtitle,
  list,
  onClose,
}: PanelProps) {
  if (!isOpen) return null;
  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2>{title}</h2>
          <button className={styles.closeButton} onClick={onClose}>
            ×
          </button>
        </div>

        <div className={styles.panelContent}>
          <p>{subtitle}</p>

          <ul>
            {list.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
