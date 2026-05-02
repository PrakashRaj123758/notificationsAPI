import React from 'react';
import { Card, CardContent, Typography, IconButton, Box, Chip } from '@mui/material';
import { CheckCircle as CheckCircleIcon, Info as InfoIcon, Warning as WarningIcon, Close as CloseIcon } from '@mui/icons-material';
import { useNotifications } from '../hooks/useNotifications';

export const NotificationCard = ({ notification }) => {
  const { markAsRead, dismiss } = useNotifications();
  const { id, type, message, title, read, timestamp } = notification;

  const getIcon = () => {
    switch(type) {
      case 'result': return <CheckCircleIcon color="success" />;
      case 'placement': return <WarningIcon color="warning" />;
      case 'event': return <InfoIcon color="info" />;
      default: return <InfoIcon color="primary" />;
    }
  };

  const timeAgo = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateStr = new Date(timestamp).toLocaleDateString();

  return (
    <Card 
      sx={{ 
        mb: 2, 
        borderLeft: read ? '4px solid transparent' : '4px solid #ee5622',
        opacity: read ? 0.7 : 1,
        transition: 'all 0.2s',
        '&:hover': { opacity: 1, transform: 'translateY(-2px)' }
      }}
    >
      <CardContent sx={{ pb: '16px !important', display: 'flex', gap: 2, alignItems: 'flex-start' }}>
        <Box sx={{ mt: 0.5 }}>{getIcon()}</Box>
        <Box sx={{ flexGrow: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="subtitle1" fontWeight={read ? 500 : 700}>
              {title}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {dateStr} {timeAgo}
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            {message}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            {!read && (
              <Chip 
                label="Mark Read" 
                size="small" 
                color="primary" 
                variant="outlined" 
                onClick={() => markAsRead(id)} 
                clickable
              />
            )}
            {read && (
              <Chip label="Viewed" size="small" variant="outlined" />
            )}
          </Box>
        </Box>
        <IconButton size="small" onClick={() => dismiss(id)} aria-label="dismiss">
          <CloseIcon fontSize="small" />
        </IconButton>
      </CardContent>
    </Card>
  );
};
