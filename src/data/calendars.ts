import type { CalendarEntry, CalendarLocale } from '../types/movie'

/** English / international Christmas & holiday calendar (from the viral Dec list). */
export const enCalendar: CalendarEntry[] = [
  { day: 1, tmdbQuery: 'The Holiday', year: 2006, displayTitle: { en: 'The Holiday', ru: 'Отпуск по обмену' } },
  { day: 2, tmdbQuery: "Bridget Jones's Diary", year: 2001, displayTitle: { en: "Bridget Jones's Diary", ru: 'Дневник Бриджит Джонс' } },
  { day: 3, tmdbQuery: 'New in Town', year: 2009, displayTitle: { en: 'New in Town', ru: 'Замерзшая из Майами' } },
  { day: 4, tmdbQuery: 'That Christmas', year: 2024, displayTitle: { en: 'That Christmas', ru: 'То Рождество' } },
  { day: 5, tmdbQuery: 'Sleepless in Seattle', year: 1993, displayTitle: { en: 'Sleepless in Seattle', ru: 'Неспящие в Сиэтле' } },
  { day: 6, tmdbQuery: 'Office Christmas Party', year: 2016, displayTitle: { en: 'Office Christmas Party', ru: 'Новогодний корпоратив' } },
  { day: 7, tmdbQuery: 'Four Christmases', year: 2008, displayTitle: { en: 'Four Christmases', ru: 'Четыре Рождества' } },
  { day: 8, tmdbQuery: 'The Princess Switch', year: 2018, displayTitle: { en: 'The Princess Switch', ru: 'На месте принцессы' } },
  { day: 9, tmdbQuery: 'Serendipity', year: 2001, displayTitle: { en: 'Serendipity', ru: 'Интуиция' } },
  { day: 10, tmdbQuery: 'Love Hard', year: 2021, displayTitle: { en: 'Love Hard', ru: 'Неуловимый аромат любви' } },
  { day: 11, tmdbQuery: 'Surviving Christmas', year: 2004, displayTitle: { en: 'Surviving Christmas', ru: 'Пережить Рождество' } },
  { day: 12, tmdbQuery: 'Love the Coopers', year: 2015, displayTitle: { en: 'Love the Coopers', ru: 'Любите Куперов' } },
  { day: 13, tmdbQuery: 'A Christmas Carol', year: 2009, displayTitle: { en: 'A Christmas Carol', ru: 'Рождественская история' } },
  { day: 14, tmdbQuery: 'The Family Man', year: 2000, displayTitle: { en: 'The Family Man', ru: 'Семьянин' } },
  { day: 15, tmdbQuery: 'Klaus', year: 2019, displayTitle: { en: 'Klaus', ru: 'Клаус' } },
  { day: 16, tmdbQuery: 'While You Were Sleeping', year: 1995, displayTitle: { en: 'While You Were Sleeping', ru: 'Пока ты спал' } },
  { day: 17, tmdbQuery: 'Red One', year: 2024, displayTitle: { en: 'Red One', ru: 'Миссия Красный' } },
  { day: 18, tmdbQuery: 'The Christmas Menu', year: 2020, displayTitle: { en: 'A Christmas Menu', ru: 'Рождественское меню' } },
  { day: 19, tmdbQuery: "Astrid Lindgren's Christmas Stories", displayTitle: { en: "Astrid Lindgren's Christmas Stories", ru: 'Рождественские истории Астрид Линдгрен' } },
  { day: 20, tmdbQuery: 'The Christmas Chronicles', year: 2018, displayTitle: { en: 'The Christmas Chronicles', ru: 'Рождественские хроники' } },
  { day: 21, tmdbQuery: 'Scrooge A Christmas Carol', year: 2022, displayTitle: { en: 'Scrooge: A Christmas Carol', ru: 'Скрудж' } },
  { day: 22, tmdbQuery: "You've Got Mail", year: 1998, displayTitle: { en: "You've Got Mail", ru: 'Вам письмо' } },
  { day: 23, tmdbQuery: 'Love Actually', year: 2003, displayTitle: { en: 'Love Actually', ru: 'Реальная любовь' } },
  { day: 24, tmdbQuery: 'The Grinch', year: 2018, displayTitle: { en: 'The Grinch', ru: 'Гринч' } },
  { day: 25, tmdbQuery: 'Holidate', year: 2020, displayTitle: { en: 'Holidate', ru: 'Пара на Рождество' } },
  { day: 26, tmdbQuery: 'Last Christmas', year: 2019, displayTitle: { en: 'Last Christmas', ru: 'Рождество на двоих' } },
  { day: 27, tmdbQuery: 'Same Time Next Year', year: 1978, displayTitle: { en: 'Same Time, Next Year', ru: 'Через год в то же время' } },
  { day: 28, tmdbQuery: 'Home Alone', year: 1990, displayTitle: { en: 'Home Alone', ru: 'Один дома' } },
  { day: 29, tmdbQuery: 'Home Alone 2 Lost in New York', year: 1992, displayTitle: { en: 'Home Alone 2: Lost in New York', ru: 'Один дома 2: Затерянные в Нью-Йорке' } },
  { day: 30, tmdbQuery: "New Year's Eve", year: 2011, displayTitle: { en: "New Year's Eve", ru: 'Новый год' } },
  { day: 31, tmdbQuery: 'The Irony of Fate or Enjoy Your Bath', year: 1975, displayTitle: { en: 'The Irony of Fate', ru: 'Ирония судьбы, или С лёгким паром!' } },
]

/**
 * Russian New Year calendar (user-curated).
 * Irony of Fate is reserved for Dec 31 only.
 */
export const ruCalendar: CalendarEntry[] = [
  { day: 1, tmdbQuery: 'Ivan Vasilievich Changes Profession', year: 1973, displayTitle: { en: 'Ivan Vasilievich: Back to the Future', ru: 'Иван Васильевич меняет профессию' } },
  { day: 2, tmdbQuery: 'Carnival Night', year: 1956, displayTitle: { en: 'Carnival Night', ru: 'Карнавальная ночь' } },
  { day: 3, tmdbQuery: 'Gentlemen of Fortune', year: 1971, displayTitle: { en: 'Gentlemen of Fortune', ru: 'Джентльмены удачи' } },
  { day: 4, tmdbQuery: 'Office Romance', year: 1977, displayTitle: { en: 'Office Romance', ru: 'Служебный роман' } },
  { day: 5, tmdbQuery: 'The Diamond Arm', year: 1968, displayTitle: { en: 'The Diamond Arm', ru: 'Бриллиантовая рука' } },
  { day: 6, tmdbQuery: 'Magicians Charodei', year: 1982, displayTitle: { en: 'Magicians', ru: 'Чародеи' } },
  { day: 7, tmdbQuery: 'Evenings on a Farm Near Dikanka', year: 1961, displayTitle: { en: 'Evenings on a Farm Near Dikanka', ru: 'Вечера на хуторе близ Диканьки' } },
  { day: 8, tmdbQuery: 'Last Year\'s Snow Was Falling', year: 1983, displayTitle: { en: "Last Year's Snow Was Falling", ru: 'Падал прошлогодний снег' } },
  { day: 9, tmdbQuery: 'Morozko', year: 1964, displayTitle: { en: 'Morozko', ru: 'Морозко' } },
  { day: 10, tmdbQuery: 'Come Look at Me', year: 2000, displayTitle: { en: 'Come Look at Me', ru: 'Приходи на меня посмотреть' } },
  { day: 11, tmdbQuery: 'The Kazan Orphan', year: 1997, displayTitle: { en: 'The Kazan Orphan', ru: 'Сирота казанская' } },
  { day: 12, tmdbQuery: 'Yolki', year: 2010, displayTitle: { en: 'Yolki', ru: 'Ёлки' } },
  { day: 13, tmdbQuery: 'Yolki 2', year: 2011, displayTitle: { en: 'Yolki 2', ru: 'Ёлки 2' } },
  { day: 14, tmdbQuery: 'Yolki 3', year: 2013, displayTitle: { en: 'Yolki 3', ru: 'Ёлки 3' } },
  { day: 15, tmdbQuery: 'Yolki 13', year: 2026, displayTitle: { en: 'Yolki 13', ru: 'Ёлки 13' } },
  { day: 16, tmdbQuery: 'What Men Talk About', year: 2010, displayTitle: { en: 'What Men Talk About', ru: 'О чём говорят мужчины' } },
  { day: 17, tmdbQuery: 'New Year\'s Tariff', year: 2008, displayTitle: { en: "New Year's Rate", ru: 'Тариф Новогодний' } },
  { day: 18, tmdbQuery: 'Silver Skates', year: 2020, displayTitle: { en: 'Silver Skates', ru: 'Серебряные коньки' } },
  { day: 19, tmdbQuery: 'The Magic Fish Wish Upon a Pike', year: 2023, displayTitle: { en: 'Wish Upon a Pike', ru: 'По щучьему велению' } },
  { day: 20, tmdbQuery: 'Cheburashka', year: 2022, displayTitle: { en: 'Cheburashka', ru: 'Чебурашка' } },
  { day: 21, tmdbQuery: 'The Wizard of the Emerald City', year: 2024, displayTitle: { en: 'The Wizard of the Emerald City', ru: 'Волшебник Изумрудного города. Дорога из жёлтого кирпича' } },
  { day: 22, tmdbQuery: 'Kolotun and the Magic Kingdom', year: 2026, displayTitle: { en: 'Kolotun and the Magic Kingdom', ru: 'Колотун и волшебное королевство' } },
  { day: 23, tmdbQuery: 'Ivan Tsarevich and the Grey Wolf', year: 2011, displayTitle: { en: 'Ivan Tsarevich & the Grey Wolf', ru: 'Иван Царевич и Серый Волк' } },
  { day: 24, tmdbQuery: 'Three Heroes and the Swan Geese', year: 2026, displayTitle: { en: 'Three Heroes and the Swan-Geese', ru: 'Три богатыря и гуси-лебеди' } },
  { day: 25, tmdbQuery: 'Ivan Vasilievich Changes Everything', year: 2023, displayTitle: { en: 'Ivan Vasilievich Changes Everything', ru: 'Иван Васильевич меняет всё' } },
  { day: 26, tmdbQuery: 'Baba Yaga Saves New Year', year: 2023, displayTitle: { en: 'Baba Yaga Saves New Year', ru: 'Баба Яга спасает Новый год' } },
  { day: 27, tmdbQuery: 'New Year Chef', year: 2022, displayTitle: { en: 'New Year Chef', ru: 'Новогодний шеф' } },
  { day: 28, tmdbQuery: 'Chuk and Gek Big Adventure', year: 2022, displayTitle: { en: 'Chuk and Gek: A Great Adventure', ru: 'Чук и Гек. Большое приключение' } },
  { day: 29, tmdbQuery: 'The Messenger Boy', year: 1986, displayTitle: { en: 'Courier', ru: 'Курьер' } },
  { day: 30, tmdbQuery: 'Very Fairy Tale Affairs', year: 2026, displayTitle: { en: 'Very Fairy Tale Affairs', ru: 'Очень сказочные дела' } },
  { day: 31, tmdbQuery: 'The Irony of Fate or Enjoy Your Bath', year: 1975, displayTitle: { en: 'The Irony of Fate', ru: 'Ирония судьбы, или С лёгким паром!' } },
]

export function getCalendar(locale: CalendarLocale): CalendarEntry[] {
  return locale === 'ru' ? ruCalendar : enCalendar
}
