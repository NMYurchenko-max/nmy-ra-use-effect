import React, { useState, useEffect } from 'react';
import type { UserList, UserSummary } from '../../../models/type';
import { User } from '../User/User';
import usersData from '../../../dataSources/data/users.json';
import './ListUser.css';

/**
 * Компонент списка пользователей
 * @param onUserSelect - функция, вызываемая при выборе пользователя
 */
interface ListUserProps {
  onUserSelect: (info: UserSummary) => void;
}

export const ListUser: React.FC<ListUserProps> = ({ onUserSelect }) => {
  const [users, setUsers] = useState<UserList>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setUsers(usersData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return <div>Loading users...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h2>User List</h2>
      <ul className="user-list">
        {users.map((user) => (
          <User key={user.id} user={user} onClick={onUserSelect} />
        ))}
      </ul>
    </div>
  );
};

export default ListUser;
