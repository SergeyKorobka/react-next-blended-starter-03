import clsx from "clsx";
import type { Category } from "@/types/meetup";
import styles from "./CategoryFilter.module.css";

type CategoryFilterProps = {
  categories: Category[];
};

export function CategoryFilter({ categories }: CategoryFilterProps) {
  return (
    <div className={styles.filter}>
      <button type="button" className={clsx(styles.chip, styles.active)}>
        Усі
      </button>
      {categories.map((category) => (
        <button key={category.id} type="button" className={styles.chip}>
          {category.name}
        </button>
      ))}
    </div>
  );
}
