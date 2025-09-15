/*
* Полный пользователь для карточки деталей 
*/
export type User  = {
  id: number;
  name: string;
  avatar?: string;
  details?: UserDetails;
};

/*
* Детальная информация о пользователе — для карточки 
*/
export type UserDetails = {
  /** Неформальные поля — что есть в JSON, то и отрисуем */
  firstName?: string;
  lastName?: string;
  email?: string;
  age?: number;
  gender?: string;
  city?: string;
  country?: string;
  address?: string;
  phone?: string;
  company?: string;
  position?: string;
};

/*
* Короткая сводка о пользователе — для списка 
*/
export type UserSummary = {
  id: number;
  name: string;
};

/*
* Список для левой колонки — это массив сводок 
*/
export type UserList = UserSummary[];

