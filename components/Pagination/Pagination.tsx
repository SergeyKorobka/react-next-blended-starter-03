import Link from "next/link";
import styles from "./Pagination.module.css";

export function Pagination() {
  return (
    <nav className={styles.pagination} aria-label="Сторінки">
      <button type="button" className="button" disabled>
        Назад
      </button>
      <p className={styles.info}>
        <strong>1</strong> / 2
      </p>
      <Link className="button" href="/meetups?page=2">
        Далі
      </Link>
    </nav>
  );
}
