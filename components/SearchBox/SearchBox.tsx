import { Search } from "lucide-react";
import styles from "./SearchBox.module.css";

export function SearchBox() {
  return (
    <div className={styles.box}>
      <Search className={styles.icon} size={18} aria-hidden />
      <input
        className={`input ${styles.input}`}
        type="search"
        placeholder="Пошук за назвою, наприклад React"
        aria-label="Пошук мітапів"
      />
    </div>
  );
}
