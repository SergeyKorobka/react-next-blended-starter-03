import clsx from "clsx";
import styles from "./CategoryFilter.module.css";

// Задача 3. Клієнтський компонент: пропс categories, активна категорія — параметр category
// в адресі (nuqs, опції shallow: false і history: "push"). «Усі» прибирає параметр.
// Вибір категорії скидає page.
export function CategoryFilter() {
  return (
    <div className={styles.filter} role="group" aria-label="Категорії">
      <button
        type="button"
        className={clsx(styles.chip, styles.active)}
        aria-pressed={true}
      >
        Усі
      </button>
      <button type="button" className={styles.chip} aria-pressed={false}>
        Frontend
      </button>
    </div>
  );
}
