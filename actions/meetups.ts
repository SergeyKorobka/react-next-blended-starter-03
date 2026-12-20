"use server";

// Задача 5. createMeetupAction(values: unknown)
//   - перевірка: meetupSchema.safeParse (schemas/meetups.ts);
//     невдача — { error: "Перевірте поля форми і спробуйте ще раз." }
//   - у try: createMeetup(toMeetupPayload(result.data)); помилку поверніть як { error }
//   - після try…catch: revalidatePath("/meetups") і redirect на сторінку нового мітапу

// Додаткова задача. deleteMeetupAction(id: string) — видалення, revalidatePath, redirect("/meetups")
