


















































































































// src/components/layout/Sidebar.js
import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Toolbar,
  IconButton,
  Box,
  Avatar,
  Typography,
  Badge,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  AccountBalance as DealsIcon,
  People as ContactsIcon,
  Business as CompaniesIcon,
  EventNote as ActivitiesIcon,
  Assessment as ReportsIcon,
  Settings as SettingsIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Notifications as NotificationsIcon,
  ExitToApp as LogoutIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 280;

const Sidebar = ({ open, toggleDrawer }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    { text: 'Deals', icon: <DealsIcon />, path: '/deals' },
    { text: 'Contacts', icon: <ContactsIcon />, path: '/contacts' },
    { text: 'Companies', icon: <CompaniesIcon />, path: '/companies' },
    { text: 'Activities', icon: <ActivitiesIcon />, path: '/activities' },
    { text: 'Reports', icon: <ReportsIcon />, path: '/reports' },
    { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: open ? drawerWidth : 60,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: open ? drawerWidth : 60,
          boxSizing: 'border-box',
          borderRight: '1px solid rgba(0, 0, 0, 0.12)',
          transition: 'width 0.3s ease',
          overflowX: 'hidden',
        },
      }}
      open={open}
    >
      {/* Logo Section */}
      <Toolbar sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2 }}>
        {open && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar 
              sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}
              src="/logo.png"
            >
              CRM
            </Avatar>
            <Typography variant="h6" noWrap fontWeight="bold">
              Sales CRM
            </Typography>
          </Box>
        )}
        <IconButton onClick={toggleDrawer} size="small">
          {open ? <ChevronLeftIcon /> : <ChevronRightIcon />}
        </IconButton>
      </Toolbar>
      <Divider />

      {/* User Profile Section */}
      {open && (
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Badge
            overlap="circular"
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            badgeContent={
              <Box sx={{ width: 12, height: 12, bgcolor: '#4caf50', borderRadius: '50%', border: '2px solid white' }} />
            }
          >
            <Avatar
              sx={{ width: 56, height: 56 }}
              src="https://i.pravatar.cc/150?img=1"
            />
          </Badge>
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">
              John Doe
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Administrator
            </Typography>
          </Box>
        </Box>
      )}

      <Divider />

      {/* Navigation Menu */}
      <List sx={{ flexGrow: 1 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path || 
                          (item.path === '/dashboard' && location.pathname === '/');
          
          return (
            <ListItem
              key={item.text}
              button
              onClick={() => handleNavigation(item.path)}
              sx={{
                mb: 1,
                mx: 1,
                borderRadius: 2,
                bgcolor: isActive ? 'primary.main' : 'transparent',
                color: isActive ? 'white' : 'text.primary',
                '&:hover': {
                  bgcolor: isActive ? 'primary.dark' : 'action.hover',
                },
                justifyContent: open ? 'flex-start' : 'center',
                minHeight: 48,
                px: open ? 3 : 2,
              }}
            >
              <ListItemIcon sx={{ 
                color: isActive ? 'white' : 'action.active',
                minWidth: open ? 40 : 'auto',
              }}>
                {item.icon}
              </ListItemIcon>
              {open && <ListItemText primary={item.text} />}
            </ListItem>
          );
        })}
      </List>

      <Divider />

      {/* Bottom Section */}
      <List>
        {open && (
          <ListItem button sx={{ mb: 1, mx: 1, borderRadius: 2 }}>
            <ListItemIcon>
              <NotificationsIcon />
            </ListItemIcon>
            <ListItemText primary="Notifications" />
            <Badge badgeContent={3} color="error" />
          </ListItem>
        )}
        
        <ListItem
          button
          onClick={handleLogout}
          sx={{
            mb: 1,
            mx: 1,
            borderRadius: 2,
            color: 'error.main',
            '&:hover': {
              bgcolor: 'error.light',
            },
            justifyContent: open ? 'flex-start' : 'center',
            minHeight: 48,
            px: open ? 3 : 2,
          }}
        >
          <ListItemIcon sx={{ color: 'inherit' }}>
            <LogoutIcon />
          </ListItemIcon>
          {open && <ListItemText primary="Logout" />}
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;