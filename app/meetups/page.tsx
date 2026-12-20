import styles from "./page.module.css";

// Задача 1. Сторінка /meetups: заголовок і <Suspense> з MessagePanel «Завантажуємо мітапи…»,
// а всередині — async-компонент, який отримує мітапи й рендерить MeetupList.
// Порожній список — MessagePanel «Нічого не знайдено» (тексти — у ТЗ).
// Задачі 3–4: SearchBox, CategoryFilter, «Знайдено мітапів: N» і Pagination.

export default function MeetupsPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Афіша IT-мітапів</h1>
    </div>
  );
}
