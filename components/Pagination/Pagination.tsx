import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./Pagination.module.css";

// Задача 4. Пропси page, totalPages, filters. «Назад»/«Далі» — Link на /meetups з тими самими
// фільтрами й іншим page (для першої сторінки page в адресі немає).
// Недоступна кнопка — <a className="button" role="link" aria-disabled="true"> без href.
export function Pagination() {
  return (
    <nav className={styles.pagination} aria-label="Сторінки">
      <a className="button" role="link" aria-disabled="true">
        <ChevronLeft size={18} aria-hidden />
        Назад
      </a>
      <p className={styles.info}>
        <strong>1</strong> / 4
      </p>
      <Link className="button" href="/meetups?page=2">
        Далі
        <ChevronRight size={18} aria-hidden />
      </Link>
    </nav>
  );
}
