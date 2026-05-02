import React, { useEffect, useState } from 'react';
import { Box, Typography, CircularProgress, Alert, TextField, MenuItem, Stack } from '@mui/material';
import { useNotifications } from '../hooks/useNotifications';
import { NotificationCard } from '../components/NotificationCard';
import { logger } from '../middleware/logger';

export const PriorityNotificationsPage = () => {
  const { notifications, loading, error, loadNotifications } = useNotifications();
  const [limit, setLimit] = useState(5);
  const [filterType, setFilterType] = useState('All');

  useEffect(() => {
    logger.info('page', `PriorityNotificationsPage mounted. Limit: ${limit}, Type: ${filterType}`);
    const apiType = filterType === 'All' ? null : filterType;
    loadNotifications(limit, 1, apiType);
  }, [loadNotifications, limit, filterType]);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Priority Notifications
        </Typography>

        <Stack direction="row" spacing={2}>
          <TextField
            select
            label="Filter Type"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            size="small"
            sx={{ minWidth: 120 }}
          >
            <MenuItem value="All">All Types</MenuItem>
            <MenuItem value="Event">Event</MenuItem>
            <MenuItem value="Result">Result</MenuItem>
            <MenuItem value="Placement">Placement</MenuItem>
          </TextField>

          <TextField
            type="number"
            label="Top N"
            value={limit}
            onChange={(e) => setLimit(Math.max(5, parseInt(e.target.value) || 5))}
            size="small"
            sx={{ width: 80 }}
            InputProps={{ inputProps: { min: 5, max: 20 } }}
          />
        </Stack>
      </Box>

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
          <Typography>No priority notifications found matching criteria.</Typography>
        </Box>
      ) : (
        <Box>
          {notifications.map(notification => (
            <NotificationCard key={notification.id} notification={notification} />
          ))}
        </Box>
      )}
    </Box>
  );
};
