// src/components/dashboard/TeamPerformance.js
import React from 'react';
import {
  Paper,
  Typography,
  Box,
  LinearProgress,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Chip,
} from '@mui/material';
import { TrendingUp } from '@mui/icons-material';

const TeamPerformance = () => {
  const team = [
    {
      id: 1,
      name: 'John Doe',
      role: 'Sales Manager',
      deals: 42,
      revenue: 450000,
      target: 85,
      avatar: 'https://i.pravatar.cc/150?img=6',
      growth: 12.5,
    },
    {
      id: 2,
      name: 'Sarah Smith',
      role: 'Account Executive',
      deals: 38,
      revenue: 380000,
      target: 92,
      avatar: 'https://i.pravatar.cc/150?img=7',
      growth: 8.3,
    },
    {
      id: 3,
      name: 'Mike Wilson',
      role: 'Business Dev',
      deals: 31,
      revenue: 315000,
      target: 78,
      avatar: 'https://i.pravatar.cc/150?img=8',
      growth: 15.7,
    },
    {
      id: 4,
      name: 'Emily Brown',
      role: 'Sales Rep',
      deals: 28,
      revenue: 265000,
      target: 88,
      avatar: 'https://i.pravatar.cc/150?img=9',
      growth: 5.2,
    },
  ];

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Team Performance
      </Typography>
      <Typography variant="body2" color="textSecondary" gutterBottom>
        Monthly performance overview
      </Typography>

      <List>
        {team.map((member) => (
          <ListItem
            key={member.id}
            sx={{
              py: 1.5,
              borderBottom: '1px solid',
              borderColor: 'divider',
              '&:last-child': { borderBottom: 'none' },
            }}
          >
            <ListItemAvatar>
              <Avatar src={member.avatar} />
            </ListItemAvatar>
            <ListItemText
              primary={
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="body2" fontWeight="medium">
                      {member.name}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      {member.role}
                    </Typography>
                  </Box>
                  <Chip
                    label={`${member.growth}%`}
                    size="small"
                    icon={<TrendingUp fontSize="small" />}
                    sx={{
                      backgroundColor: 'rgba(46, 125, 50, 0.1)',
                      color: '#2e7d32',
                    }}
                  />
                </Box>
              }
              secondary={
                <Box sx={{ mt: 1 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <Typography variant="caption" color="textSecondary">
                      Target Achievement
                    </Typography>
                    <Typography variant="body2" fontWeight="bold">
                      {member.target}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={member.target}
                    sx={{
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: '#e0e0e0',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: member.target >= 90 
                          ? '#4caf50' 
                          : member.target >= 75 
                          ? '#ff9800' 
                          : '#f44336',
                        borderRadius: 3,
                      },
                    }}
                  />
                  <Box display="flex" justifyContent="space-between" mt={1}>
                    <Typography variant="caption">
                      {member.deals} deals
                    </Typography>
                    <Typography variant="caption" fontWeight="bold">
                      ${member.revenue.toLocaleString()}
                    </Typography>
                  </Box>
                </Box>
              }
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default TeamPerformance;