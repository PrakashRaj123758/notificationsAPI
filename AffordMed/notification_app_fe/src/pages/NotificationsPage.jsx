import React, { useEffect, useState } from 'react';
import { Box, Typography, CircularProgress, Alert, Pagination } from '@mui/material';
import { useNotifications } from '../hooks/useNotifications';
import { NotificationCard } from '../components/NotificationCard';
import { logger } from '../middleware/logger';

export const NotificationsPage = () => {
  const { notifications, loading, error, loadNotifications } = useNotifications();
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    logger.info('page', `All NotificationsPage mounted. Page: ${page}`);
    loadNotifications(itemsPerPage, page, null);
  }, [loadNotifications, page]);

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>
        All Notifications
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
          <CircularProgress />
        </Box>
      ) : notifications.length === 0 && !error ? (
        <Box sx={{ textAlign: 'center', p: 4, color: 'text.secondary' }}>
          <Typography>You're all caught up! No new notifications.</Typography>
        </Box>
      ) : (
        <Box>
          {notifications.map(notification => (
            <NotificationCard key={notification.id} notification={notification} />
          ))}
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination 
              count={5} // Assuming 5 pages total since API doesn't return total count
              page={page} 
              onChange={handlePageChange} 
              color="primary" 
            />
          </Box>
        </Box>
      )}
    </Box>
  );
};
