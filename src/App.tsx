import React, { useState } from 'react';
import { ListUser, Details } from './components/entities';
import type { UserSummary } from './models/type';
import './App.css';

/**
 * Главный компонент приложения
 */
const App: React.FC = () => {
  const [selectedUser, setSelectedUser] = useState<UserSummary | null>(null);

  const handleUserSelect = (info: { id: number; name: string }) => {
    setSelectedUser(info);
  };

  return (
    <div className="app">
      <div className="app-layout">
        <div className="app-list">
          <ListUser onUserSelect={handleUserSelect} />
        </div>
        <div className="app-details">
          <Details info={selectedUser} />
        </div>
      </div>
    </div>
  );
};

export default App;
