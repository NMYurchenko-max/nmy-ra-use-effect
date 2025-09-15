import React from 'react';
import type { UserSummary } from '../../../models/type';
import './User.css';

/**
 * Компонент для отображения одного пользователя в списке
 * @param user - объект пользователя с id и name
 * @param onClick - функция, вызываемая при клике на пользователя
 */
interface UserProps {
  user: UserSummary;
  onClick: (info: { id: number; name: string }) => void;
}

export const User: React.FC<UserProps> = ({ user, onClick }) => {
  const handleClick = () => {
    onClick({ id: user.id, name: user.name });
  };

  return (
    <li onClick={handleClick} className="user-item">
      {user.name}
    </li>
  );
};

export default User;
