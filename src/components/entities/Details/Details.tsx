import React, { useState, useEffect } from 'react';
import type { UserDetails, UserSummary } from '../../../models/type';
import './Details.css';

// Import all JSON files statically using Vite's import.meta.glob
const jsonModules = import.meta.glob('../../../dataSources/data/*.json') as Record<string, () => Promise<{ details: UserDetails }>>;

/**
 * Компонент деталей пользователя
 * @param info - объект с id и name пользователя
 */
interface DetailsProps {
  info: UserSummary | null;
}

export const Details: React.FC<DetailsProps> = ({ info }) => {
  const [details, setDetails] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!info) {
      setDetails(null);
      return;
    }

    const fetchDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        // Find the matching import function for the JSON file based on info.id
        const importPath = `../../../dataSources/data/${info.id}.json`;
        const importer = jsonModules[importPath];
        if (!importer) {
          throw new Error(`Data file not found for id ${info.id}`);
        }
        const data = await importer();
        setDetails(data.details);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [info]);

  if (!info) {
    return <div>Select a user to see details</div>;
  }

  if (loading) {
    return <div>Loading details...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!details) {
    return <div>No details available</div>;
  }

  return (
    <div>
      <h2>{info.name}</h2>
      <img src="https://i.pravatar.cc/300" alt={info.name} className="user-avatar" />
      <p>City: {details.city}</p>
      <p>Company: {details.company}</p>
      <p>Position: {details.position}</p>
    </div>
  );
};

export default Details;
