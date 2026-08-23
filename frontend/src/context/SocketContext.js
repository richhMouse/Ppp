import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';

const SocketContext = createContext(null);

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    // Connect to Socket.io server
    const socketInstance = io(process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000', {
      transports: ['websocket', 'polling']
    });

    socketInstance.on('connect', () => {
      console.log('Connected to Socket.io server');
      if (user?._id) {
        socketInstance.emit('join', user._id);
      }
    });

    // Listen for quiz completion notifications
    socketInstance.on('quiz-completed', (data) => {
      const notification = {
        id: Date.now(),
        type: 'quiz',
        message: `${data.userName} scored ${data.score}% on a quiz!`,
        timestamp: data.timestamp,
        read: false
      };
      setNotifications(prev => [notification, ...prev].slice(0, 10));
    });

    // Listen for leaderboard updates
    socketInstance.on('leaderboard-update', (data) => {
      setLeaderboard(data);
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, [user?._id]);

  const clearNotifications = () => {
    setNotifications([]);
  };

  const markAsRead = (id) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  return (
    <SocketContext.Provider value={{ 
      socket, 
      notifications, 
      leaderboard,
      clearNotifications,
      markAsRead 
    }}>
      {children}
    </SocketContext.Provider>
  );
};
