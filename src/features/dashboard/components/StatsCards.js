// src/components/dashboard/StatsCards.js
import React from 'react';
import { Grid, Paper, Typography, Box, Chip } from '@mui/material';
import { TrendingUp, TrendingDown } from '@mui/icons-material';

const StatsCards = ({ stats }) => {
  const formatValue = (stat) => {
    let value = stat.value;
    if (stat.prefix) value = stat.prefix + value;
    if (stat.suffix) value = value + stat.suffix;
    return value;
  };

  return (
    <Grid container spacing={3}>
      {stats.map((stat) => (
        <Grid item xs={12} sm={6} md={4} lg={2} key={stat.id}>
          <Paper
            sx={{
              p: 3,
              height: '100%',
              position: 'relative',
              overflow: 'hidden',
              border: `1px solid ${stat.color}20`,
              '&:hover': {
                transform: 'translateY(-4px)',
                transition: 'transform 0.3s ease',
                boxShadow: `0 8px 32px ${stat.color}20`,
              },
            }}
          >
            <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
              <Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  {stat.title}
                </Typography>
                <Typography variant="h4" component="div" fontWeight="bold" sx={{ color: stat.color }}>
                  {formatValue(stat)}
                </Typography>
              </Box>
              <Box sx={{ fontSize: 24 }}>{stat.icon}</Box>
            </Box>
            
            <Box display="flex" alignItems="center" gap={1}>
              {stat.change >= 0 ? (
                <TrendingUp sx={{ color: '#2e7d32', fontSize: 16 }} />
              ) : (
                <TrendingDown sx={{ color: '#d32f2f', fontSize: 16 }} />
              )}
              <Chip
                label={`${stat.change >= 0 ? '+' : ''}${stat.change}%`}
                size="small"
                sx={{
                  backgroundColor: stat.change >= 0 
                    ? 'rgba(46, 125, 50, 0.1)' 
                    : 'rgba(211, 47, 47, 0.1)',
                  color: stat.change >= 0 ? '#2e7d32' : '#d32f2f',
                  fontWeight: 'bold',
                  fontSize: '0.75rem',
                  height: 20,
                }}
              />
              <Typography variant="caption" color="textSecondary" sx={{ ml: 'auto' }}>
                vs last month
              </Typography>
            </Box>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
};

export default StatsCards;