import React, { createContext, useReducer, useContext, useCallback } from 'react';
import { logger } from '../middleware/logger';

const NotificationContext = createContext();

const initialState = {
  notifications: [],
  loading: false,
  error: null
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_SUCCESS': {
      const readIds = JSON.parse(localStorage.getItem('readNotifications') || '[]');
      const notifications = action.payload.map(n => ({
        ...n,
        read: readIds.includes(n.id)
      }));
      return { ...state, loading: false, notifications };
    }
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'MARK_READ': {
      const readIds = JSON.parse(localStorage.getItem('readNotifications') || '[]');
      if (!readIds.includes(action.payload)) {
        readIds.push(action.payload);
        localStorage.setItem('readNotifications', JSON.stringify(readIds));
      }
      return {
        ...state,
        notifications: state.notifications.map(n => 
          n.id === action.payload ? { ...n, read: true } : n
        )
      };
    }
    case 'DISMISS':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload)
      };
    case 'MARK_ALL_READ': {
      const readIds = JSON.parse(localStorage.getItem('readNotifications') || '[]');
      state.notifications.forEach(n => {
        if (!readIds.includes(n.id)) readIds.push(n.id);
      });
      localStorage.setItem('readNotifications', JSON.stringify(readIds));
      return {
        ...state,
        notifications: state.notifications.map(n => ({ ...n, read: true }))
      };
    }
    default:
      return state;
  }
};

export const NotificationProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Helper dispatch that also logs state changes
  const dispatchWithLog = useCallback((action) => {
    logger.debug('state', `Dispatched action: ${action.type}`);
    dispatch(action);
  }, [dispatch]);

  return (
    <NotificationContext.Provider value={{ state, dispatch: dispatchWithLog }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotificationContext = () => useContext(NotificationContext);
