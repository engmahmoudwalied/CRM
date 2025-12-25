import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    Drawer,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Divider,
    Toolbar,
    Box,
} from '@mui/material';
import {
    Dashboard as DashboardIcon,
    Business as BusinessIcon,
    Contacts as ContactsIcon,
    Handshake as HandshakeIcon,
    BarChart as BarChartIcon,
    CalendarMonth as CalendarIcon,
    Settings as SettingsIcon,
} from '@mui/icons-material';

const drawerWidth = 240;

interface SidebarProps {
    open: boolean;
    onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        { text: t('dashboard'), icon: <DashboardIcon />, path: '/' },
        { text: t('companies'), icon: <BusinessIcon />, path: '/companies' },
        { text: t('contacts'), icon: <ContactsIcon />, path: '/contacts' },
        { text: t('deals'), icon: <HandshakeIcon />, path: '/deals' },
        { text: t('reports'), icon: <BarChartIcon />, path: '/reports' },
        { text: t('calendar'), icon: <CalendarIcon />, path: '/calendar' },
        { text: t('settings'), icon: <SettingsIcon />, path: '/settings' },
    ];

    const isActive = (path: string) => {
        return location.pathname === path;
    };

    return (
        <Drawer
            variant="temporary"
            open={open}
            onClose={onClose}
            ModalProps={{
                keepMounted: true,
            }}
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: drawerWidth,
                    boxSizing: 'border-box',
                },
            }}
        >
            <Toolbar />
            <Box sx={{ overflow: 'auto' }}>
                <List>
                    {menuItems.map((item) => (
                        <ListItem
                            button
                            key={item.text}
                            onClick={() => {
                                navigate(item.path);
                                onClose();
                            }}
                            selected={isActive(item.path)}
                            sx={{
                                '&.Mui-selected': {
                                    backgroundColor: 'primary.main',
                                    color: 'white',
                                    '&:hover': {
                                        backgroundColor: 'primary.dark',
                                    },
                                },
                            }}
                        >
                            <ListItemIcon sx={{ color: isActive(item.path) ? 'white' : 'inherit' }}>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText primary={item.text} />
                        </ListItem>
                    ))}
                </List>
                <Divider />
            </Box>
        </Drawer>
    );
};

export default Sidebar;