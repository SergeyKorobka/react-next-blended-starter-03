import { Search } from "lucide-react";
import styles from "./SearchBox.module.css";

// Задача 3. Клієнтський компонент: значення поля — параметр search в адресі (nuqs, useQueryState),
// оновлення адреси з debounce(300), опція shallow: false. Під час пошуку скидайте page.
export function SearchBox() {
  return (
    <div className={styles.box}>
      <label className="visually-hidden" htmlFor="meetup-search">
        Пошук мітапів
      </label>
      <Search className={styles.icon} size={18} aria-hidden />
      <input
        className={`input ${styles.input}`}
        id="meetup-search"
        type="search"
        placeholder="Пошук за назвою, наприклад React"
      />
    </div>
  );
}
