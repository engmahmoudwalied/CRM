// src/components/dashboard/LeadFunnel.js
import React from 'react';
import { Paper, Typography, Box, LinearProgress } from '@mui/material';
import { TrendingUp } from '@mui/icons-material';

const LeadFunnel = () => {
  const stages = [
    { stage: 'Lead', count: 2500, color: '#2196f3', conversion: '100%' },
    { stage: 'MQL', count: 1200, color: '#4caf50', conversion: '48%' },
    { stage: 'SQL', count: 800, color: '#ff9800', conversion: '67%' },
    { stage: 'Opportunity', count: 450, color: '#9c27b0', conversion: '56%' },
    { stage: 'Customer', count: 180, color: '#2e7d32', conversion: '40%' },
  ];

  const totalLeads = stages.reduce((sum, stage) => sum + stage.count, 0);

  return (
    <Paper sx={{ p: 3, height: '100%' }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Lead Funnel
      </Typography>
      <Typography variant="body2" color="textSecondary" gutterBottom>
        Total leads: {totalLeads.toLocaleString()}
      </Typography>

      <Box sx={{ mt: 3 }}>
        {stages.map((item, index) => (
          <Box key={index} sx={{ mb: 2 }}>
            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography variant="body2" fontWeight="medium">
                {item.stage}
              </Typography>
              <Box display="flex" gap={1}>
                <Typography variant="body2" fontWeight="bold">
                  {item.count.toLocaleString()}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  ({item.conversion})
                </Typography>
              </Box>
            </Box>
            <LinearProgress
              variant="determinate"
              value={(item.count / totalLeads) * 100}
              sx={{
                height: 8,
                borderRadius: 4,
                backgroundColor: `${item.color}20`,
                '& .MuiLinearProgress-bar': {
                  backgroundColor: item.color,
                  borderRadius: 4,
                },
              }}
            />
          </Box>
        ))}
      </Box>

      <Box sx={{ mt: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
        <TrendingUp color="success" fontSize="small" />
        <Typography variant="caption" color="textSecondary">
          <strong>18%</strong> increase in lead conversion this month
        </Typography>
      </Box>
    </Paper>
  );
};

export default LeadFunnel;