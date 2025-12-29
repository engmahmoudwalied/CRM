// src/components/dashboard/QuickActions.js
import React from 'react';
import {
  Paper,
  Typography,
  Box,
  Grid,
  IconButton,
  Button,
} from '@mui/material';
import {
  Add as AddIcon,
  Email as EmailIcon,
  CalendarToday as CalendarIcon,
  Assessment as ReportIcon,
  People as PeopleIcon,
  Settings as SettingsIcon,
  Download as DownloadIcon,
  Share as ShareIcon,
} from '@mui/icons-material';

const QuickActions = () => {
  const actions = [
    { icon: <AddIcon />, label: 'New Deal', color: '#1976d2' },
    { icon: <EmailIcon />, label: 'Send Email', color: '#d32f2f' },
    { icon: <CalendarIcon />, label: 'Schedule', color: '#ed6c02' },
    { icon: <ReportIcon />, label: 'Generate Report', color: '#9c27b0' },
    { icon: <PeopleIcon />, label: 'Add Contact', color: '#0288d1' },
    { icon: <SettingsIcon />, label: 'Settings', color: '#546e7a' },
  ];

  const quickReports = [
    { title: 'Monthly Sales', date: 'Nov 15, 2024', size: '2.4 MB' },
    { title: 'Lead Analysis', date: 'Nov 10, 2024', size: '1.8 MB' },
    { title: 'Team Performance', date: 'Nov 5, 2024', size: '3.2 MB' },
  ];

  return (
    <Paper sx={{ p: 3, height: '100%' }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Quick Actions
      </Typography>
      <Typography variant="body2" color="textSecondary" gutterBottom>
        Common tasks and shortcuts
      </Typography>

      <Grid container spacing={1} sx={{ mt: 2, mb: 3 }}>
        {actions.map((action, index) => (
          <Grid item xs={4} key={index}>
            <IconButton
              sx={{
                flexDirection: 'column',
                width: '100%',
                py: 2,
                borderRadius: 2,
                border: `1px solid ${action.color}20`,
                '&:hover': {
                  backgroundColor: `${action.color}10`,
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <Box sx={{ color: action.color, fontSize: 24, mb: 1 }}>
                {action.icon}
              </Box>
              <Typography variant="caption" sx={{ color: action.color }}>
                {action.label}
              </Typography>
            </IconButton>
          </Grid>
        ))}
      </Grid>

      <Box>
        <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
          Recent Reports
        </Typography>
        <Box sx={{ mt: 1 }}>
          {quickReports.map((report, index) => (
            <Box
              key={index}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                py: 1,
                borderBottom: index !== quickReports.length - 1 ? '1px solid' : 'none',
                borderColor: 'divider',
              }}
            >
              <Box>
                <Typography variant="body2" fontWeight="medium">
                  {report.title}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  {report.date} • {report.size}
                </Typography>
              </Box>
              <Box>
                <IconButton size="small">
                  <DownloadIcon fontSize="small" />
                </IconButton>
                <IconButton size="small">
                  <ShareIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 3 }}
        startIcon={<AddIcon />}
      >
        Create New Report
      </Button>
    </Paper>
  );
};

export default QuickActions;