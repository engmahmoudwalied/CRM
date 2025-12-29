import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
    AppBar,
    Toolbar,
    IconButton,
    Typography,
    Box,
    Menu,
    MenuItem,
    Avatar,
    Tooltip,
    Select,
    FormControl,
    InputLabel,
} from '@mui/material';
import {
    Menu as MenuIcon,
    Notifications as NotificationsIcon,
    Language as LanguageIcon,
} from '@mui/icons-material';

// Header Component
const Header = ({ onMenuClick }) => {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState(null);
    
    // Get user from localStorage or your auth service
    const getUser = () => {
        try {
            const userStr = localStorage.getItem('user');
            return userStr ? JSON.parse(userStr) : null;
        } catch (error) {
            console.error('Error getting user:', error);
            return null;
        }
    };
    
    const user = getUser();

    const handleLanguageChange = (event) => {
        const lang = event.target.value;
        i18n.changeLanguage(lang);
        localStorage.setItem('language', lang);
        // Optional: You can reload the page or update state
        window.location.reload();
    };

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        // Clear user data from localStorage
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        localStorage.removeItem('auth_token');
        
        // Clear any other stored data
        sessionStorage.clear();
        
        // Navigate to login
        navigate('/login');
        
        // Optional: Refresh to clear any cached state
        window.location.reload();
    };

    // Get user initials for avatar
    const getUserInitial = () => {
        if (!user) return 'U';
        
        // Try to get first character from Arabic name
        if (user.first_name_ar) {
            return user.first_name_ar.charAt(0);
        }
        
        // Try English name
        if (user.first_name_en) {
            return user.first_name_en.charAt(0);
        }
        
        // Try email
        if (user.email) {
            return user.email.charAt(0).toUpperCase();
        }
        
        return 'U';
    };

    // Get user display name
    const getUserDisplayName = () => {
        if (!user) return '';
        
        // If user has full_name_ar property
        if (user.full_name_ar) {
            return user.full_name_ar;
        }
        
        // Construct Arabic name from components
        if (user.first_name_ar && user.family_name_ar) {
            return `${user.first_name_ar} ${user.family_name_ar}`;
        }
        
        // Construct English name
        if (user.first_name_en && user.last_name_en) {
            return `${user.first_name_en} ${user.last_name_en}`;
        }
        
        // Fallback to email
        return user.email || '';
    };

    return (
        <AppBar 
            position="fixed" 
            sx={{ 
                zIndex: (theme) => theme.zIndex.drawer + 1,
                backgroundColor: '#1976d2',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
        >
            <Toolbar>
                {/* Menu Button */}
                <IconButton
                    color="inherit"
                    edge="start"
                    onClick={onMenuClick}
                    sx={{ 
                        mr: 2,
                        display: { xs: 'block', md: 'none' }
                    }}
                    aria-label="menu"
                >
                    <MenuIcon />
                </IconButton>
                
                {/* App Name/Logo */}
                <Typography 
                    variant="h6" 
                    noWrap 
                    component="div" 
                    sx={{ 
                        flexGrow: 1,
                        fontWeight: 'bold',
                        fontSize: { xs: '1rem', sm: '1.25rem', md: '1.5rem' }
                    }}
                >
                    {t('app_name', 'نظام إدارة العملاء')}
                </Typography>
                
                {/* Right Side Controls */}
                <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 2,
                    direction: i18n.language === 'ar' ? 'rtl' : 'ltr'
                }}>
                    {/* Language Selector */}
                    <FormControl 
                        size="small" 
                        sx={{ 
                            minWidth: 120, 
                            backgroundColor: 'rgba(255, 255, 255, 0.9)',
                            borderRadius: 1,
                            '& .MuiOutlinedInput-notchedOutline': {
                                border: 'none'
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                border: 'none'
                            },
                            '& .Mui-focused .MuiOutlinedInput-notchedOutline': {
                                border: 'none'
                            }
                        }}
                    >
                        <InputLabel 
                            id="language-select-label"
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 0.5
                            }}
                        >
                            <LanguageIcon sx={{ fontSize: 18 }} />
                            <span style={{ fontSize: '0.875rem' }}>
                                {i18n.language === 'ar' ? 'اللغة' : 'Language'}
                            </span>
                        </InputLabel>
                        <Select
                            labelId="language-select-label"
                            value={i18n.language || 'ar'}
                            onChange={handleLanguageChange}
                            label="Language"
                            sx={{ 
                                height: 40,
                                color: '#333',
                                '& .MuiSelect-select': {
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 0.5
                                }
                            }}
                        >
                            <MenuItem value="ar">
                                <span style={{ 
                                    fontFamily: "'Noto Sans Arabic', 'Cairo', sans-serif",
                                    fontSize: '0.9rem'
                                }}>
                                    العربية
                                </span>
                            </MenuItem>
                            <MenuItem value="en">
                                <span style={{ fontSize: '0.9rem' }}>English</span>
                            </MenuItem>
                        </Select>
                    </FormControl>
                    
                    {/* Notifications */}
                    <Tooltip title={t('notifications', 'الإشعارات')}>
                        <IconButton color="inherit" aria-label="notifications">
                            <NotificationsIcon />
                            {/* Notification badge */}
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: 8,
                                    right: 8,
                                    backgroundColor: '#f44336',
                                    color: 'white',
                                    borderRadius: '50%',
                                    width: 16,
                                    height: 16,
                                    fontSize: '0.7rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                3
                            </Box>
                        </IconButton>
                    </Tooltip>
                    
                    {/* User Profile */}
                    <Tooltip title={getUserDisplayName()}>
                        <IconButton 
                            onClick={handleMenuOpen} 
                            sx={{ p: 0 }}
                            aria-label="user menu"
                        >
                            <Avatar 
                                sx={{ 
                                    bgcolor: 'secondary.main',
                                    width: 40,
                                    height: 40,
                                    border: '2px solid white'
                                }}
                            >
                                {getUserInitial()}
                            </Avatar>
                        </IconButton>
                    </Tooltip>
                    
                    {/* User Menu Dropdown */}
                    <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleMenuClose}
                        anchorOrigin={{
                            vertical: 'bottom',
                            horizontal: 'right',
                        }}
                        transformOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                        }}
                        PaperProps={{
                            sx: {
                                mt: 1.5,
                                minWidth: 180,
                                borderRadius: 2,
                                boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                                '& .MuiMenuItem-root': {
                                    fontSize: '0.9rem',
                                    py: 1.5,
                                    px: 2,
                                    gap: 1.5
                                }
                            }
                        }}
                    >
                        <MenuItem 
                            onClick={() => {
                                handleMenuClose();
                                navigate('/profile');
                            }}
                            sx={{
                                '&:hover': {
                                    backgroundColor: 'rgba(25, 118, 210, 0.08)'
                                }
                            }}
                        >
                            <Box sx={{ 
                                width: 24, 
                                height: 24, 
                                borderRadius: '50%',
                                backgroundColor: 'rgba(25, 118, 210, 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mr: 1
                            }}>
                                <span style={{ fontSize: '0.8rem' }}>👤</span>
                            </Box>
                            {t('profile', 'الملف الشخصي')}
                        </MenuItem>
                        
                        <MenuItem 
                            onClick={() => {
                                handleMenuClose();
                                navigate('/settings');
                            }}
                            sx={{
                                '&:hover': {
                                    backgroundColor: 'rgba(25, 118, 210, 0.08)'
                                }
                            }}
                        >
                            <Box sx={{ 
                                width: 24, 
                                height: 24, 
                                borderRadius: '50%',
                                backgroundColor: 'rgba(25, 118, 210, 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mr: 1
                            }}>
                                <span style={{ fontSize: '0.8rem' }}>⚙️</span>
                            </Box>
                            {t('settings', 'الإعدادات')}
                        </MenuItem>
                        
                        <MenuItem 
                            onClick={() => {
                                handleMenuClose();
                                navigate('/help');
                            }}
                            sx={{
                                '&:hover': {
                                    backgroundColor: 'rgba(25, 118, 210, 0.08)'
                                }
                            }}
                        >
                            <Box sx={{ 
                                width: 24, 
                                height: 24, 
                                borderRadius: '50%',
                                backgroundColor: 'rgba(25, 118, 210, 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mr: 1
                            }}>
                                <span style={{ fontSize: '0.8rem' }}>❓</span>
                            </Box>
                            {t('help', 'المساعدة')}
                        </MenuItem>
                        
                        <Box sx={{ 
                            height: 1, 
                            backgroundColor: 'rgba(0,0,0,0.1)', 
                            my: 0.5 
                        }} />
                        
                        <MenuItem 
                            onClick={() => {
                                handleMenuClose();
                                handleLogout();
                            }}
                            sx={{
                                color: '#d32f2f',
                                '&:hover': {
                                    backgroundColor: 'rgba(211, 47, 47, 0.08)'
                                }
                            }}
                        >
                            <Box sx={{ 
                                width: 24, 
                                height: 24, 
                                borderRadius: '50%',
                                backgroundColor: 'rgba(211, 47, 47, 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mr: 1
                            }}>
                                <span style={{ fontSize: '0.8rem' }}>🚪</span>
                            </Box>
                            {t('logout', 'تسجيل الخروج')}
                        </MenuItem>
                    </Menu>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;