import { useEffect, useCallback } from 'react';
import { useNotificationContext } from '../state/notificationStore';
import { fetchNotifications } from '../api/notificationApi';
import { logger } from '../middleware/logger';

export const useNotifications = () => {
  const { state, dispatch } = useNotificationContext();

  const loadNotifications = useCallback(async (limit = null, page = null, notificationType = null) => {
    dispatch({ type: 'FETCH_START' });
    logger.info('api', `Fetching notifications (limit: ${limit}, page: ${page}, type: ${notificationType})`);
    try {
      const data = await fetchNotifications(limit, page, notificationType);
      dispatch({ type: 'FETCH_SUCCESS', payload: data });
      logger.info('hook', 'Successfully fetched notifications');
    } catch (error) {
      dispatch({ type: 'FETCH_ERROR', payload: error.message });
      logger.error('api', `Failed to fetch notifications: ${error.message}`);
    }
  }, [dispatch]);

  const markAsRead = useCallback((id) => {
    dispatch({ type: 'MARK_READ', payload: id });
    logger.info('component', `Marked notification ${id} as read`);
  }, [dispatch]);

  const dismiss = useCallback((id) => {
    dispatch({ type: 'DISMISS', payload: id });
    logger.info('component', `Dismissed notification ${id}`);
  }, [dispatch]);
  
  const markAllAsRead = useCallback(() => {
    dispatch({ type: 'MARK_ALL_READ' });
    logger.info('component', 'Marked all notifications as read');
  }, [dispatch]);

  return {
    ...state,
    loadNotifications,
    markAsRead,
    dismiss,
    markAllAsRead,
    unreadCount: state.notifications.filter(n => !n.read).length
  };
};
