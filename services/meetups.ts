import type {
  Meetup,
  MeetupPayload,
  MeetupsQuery,
  MeetupsResponse,
} from "@/types/meetup";

// Запити йдуть із сервера Next.js на адресу з process.env.API_URL (.env.local).
// Кожен передає токен: headers: { Authorization: `Bearer ${process.env.API_TOKEN}` }.
// За ним бекенд знає, які мітапи ваші.
// Тип тіла помилки: { message?: string }

// Задача 1. getMeetups(): Promise<MeetupsResponse> — GET /meetups
//   Задача 3: додайте параметр query: MeetupsQuery і передайте search і category,
//   задача 4 — page (лише ті, що задані, через URLSearchParams).

// Задача 2. getMeetupById(id: string): Promise<Meetup | null> — GET /meetups/:id
//   404 — поверніть null, інша неуспішна відповідь — помилка.

// Задача 5. createMeetup(payload: MeetupPayload): Promise<Meetup> — POST /meetups
//   неуспішна відповідь — помилка з message з тіла відповіді.

// Додаткова задача. deleteMeetup(id: string) — DELETE /meetups/:id

export type { Meetup, MeetupPayload, MeetupsQuery, MeetupsResponse };
