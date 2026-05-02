import React from 'react';
import { AppBar, Toolbar, Typography, Badge, IconButton, Box, Button } from '@mui/material';
import { Notifications as NotificationsIcon, DarkMode, LightMode, DoneAll } from '@mui/icons-material';
import { useNotifications } from '../hooks/useNotifications';
import { Link, useLocation } from 'react-router-dom';

export const Header = ({ toggleTheme, mode }) => {
  const { unreadCount, markAllAsRead } = useNotifications();
  const location = useLocation();

  return (
    <AppBar position="static" color="inherit" elevation={1}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ fontWeight: 700, display: 'flex', alignItems: 'center' }}>
          AffordMed
          <Badge badgeContent={unreadCount} color="primary" sx={{ ml: 2 }}>
            <NotificationsIcon color="action" />
          </Badge>
        </Typography>

        <Box sx={{ flexGrow: 1, display: 'flex', gap: 2, ml: 4 }}>
          <Button 
            component={Link} 
            to="/" 
            color={location.pathname === '/' ? 'primary' : 'inherit'}
          >
            All Notifications
          </Button>
          <Button 
            component={Link} 
            to="/priority" 
            color={location.pathname === '/priority' ? 'primary' : 'inherit'}
          >
            Priority
          </Button>
        </Box>

        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          {unreadCount > 0 && (
            <Button 
              variant="contained" 
              size="small" 
              startIcon={<DoneAll />}
              onClick={markAllAsRead}
              sx={{ display: { xs: 'none', sm: 'flex' } }}
            >
              Mark All Read
            </Button>
          )}
          <IconButton onClick={toggleTheme} color="inherit">
            {mode === 'light' ? <DarkMode /> : <LightMode />}
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
