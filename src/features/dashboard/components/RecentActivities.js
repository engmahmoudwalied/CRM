// src/components/dashboard/RecentActivities.js
import React from 'react';
import {
  Paper,
  Typography,
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Chip,
} from '@mui/material';
import {
  Add as AddIcon,
  CheckCircle as CheckIcon,
  Email as EmailIcon,
  Call as CallIcon,
  MeetingRoom as MeetingIcon,
} from '@mui/icons-material';

const RecentActivities = () => {
  const activities = [
    {
      id: 1,
      type: 'deal_closed',
      description: 'Closed enterprise deal with TechCorp',
      user: 'John Doe',
      time: '2 hours ago',
      icon: <CheckIcon color="success" />,
      color: '#2e7d32',
    },
    {
      id: 2,
      type: 'email_sent',
      description: 'Sent proposal to Global Retail',
      user: 'Sarah Smith',
      time: '4 hours ago',
      icon: <EmailIcon color="info" />,
      color: '#0288d1',
    },
    {
      id: 3,
      type: 'call_made',
      description: 'Follow-up call with MediCare',
      user: 'Mike Wilson',
      time: '1 day ago',
      icon: <CallIcon color="warning" />,
      color: '#ed6c02',
    },
    {
      id: 4,
      type: 'meeting_scheduled',
      description: 'Demo scheduled with StartUp Inc',
      user: 'Emily Brown',
      time: '2 days ago',
      icon: <MeetingIcon color="secondary" />,
      color: '#9c27b0',
    },
    {
      id: 5,
      type: 'deal_added',
      description: 'New lead from Tech Conference',
      user: 'Alex Chen',
      time: '3 days ago',
      icon: <AddIcon color="primary" />,
      color: '#1976d2',
    },
  ];

  return (
    <Paper sx={{ p: 3, height: '100%' }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Recent Activities
      </Typography>
      <Typography variant="body2" color="textSecondary" gutterBottom>
        Latest team activities
      </Typography>

      <List sx={{ mt: 2, maxHeight: 280, overflow: 'auto' }}>
        {activities.map((activity) => (
          <ListItem
            key={activity.id}
            sx={{
              py: 1.5,
              borderBottom: '1px solid',
              borderColor: 'divider',
              '&:last-child': { borderBottom: 'none' },
            }}
          >
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: `${activity.color}20`, width: 36, height: 36 }}>
                {activity.icon}
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={
                <Typography variant="body2" fontWeight="medium">
                  {activity.description}
                </Typography>
              }
              secondary={
                <Box display="flex" justifyContent="space-between" alignItems="center" mt={0.5}>
                  <Typography variant="caption" color="textSecondary">
                    {activity.user}
                  </Typography>
                  <Chip
                    label={activity.time}
                    size="small"
                    sx={{ height: 20, fontSize: '0.7rem' }}
                  />
                </Box>
              }
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default RecentActivities;