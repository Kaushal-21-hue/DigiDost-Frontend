import { useState, useCallback } from 'react';

export const useNotification = () => {
  const [notification, setNotification] = useState('');

  const showNotification = useCallback((message, duration = 3000) => {
    setNotification(message);
    setTimeout(() => setNotification(''), duration);
  }, []);

  const clearNotification = useCallback(() => {
    setNotification('');
  }, []);

  return {
    notification,
    showNotification,
    clearNotification
  };
};