import { useEffect } from 'react';
import { io } from 'socket.io-client';

let socket;

export function useBusSocket(onRefresh) {
  useEffect(() => {
    // Initialize socket connection
    socket = io(import.meta.env.VITE_API_URL);

    socket.on('connect', () => {
      console.log('Socket connected');
    });

    // Listen for refresh event
    socket.on('refreshBuses', () => {
      console.log('Received refresh event');
      if (onRefresh) onRefresh();
    });

    // Cleanup on unmount
    return () => {
      socket.disconnect();
    };
  }, [onRefresh]);

  return socket;
}
