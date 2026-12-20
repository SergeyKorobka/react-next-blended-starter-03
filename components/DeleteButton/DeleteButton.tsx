import { Trash2 } from "lucide-react";

// Додаткова задача. Клієнтська кнопка: викликає deleteMeetupAction(meetupId);
// поки дія виконується — disabled і текст «Видаляємо…».
export function DeleteButton() {
  return (
    <button className="button buttonDanger" type="button">
      <Trash2 size={18} aria-hidden />
      Видалити мітап
    </button>
  );
}
