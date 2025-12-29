// src/components/deals/DealStats.jsx
import React from 'react';
import { Grid, Paper, Typography, Box, LinearProgress } from '@mui/material';
import {
  AttachMoney as MoneyIcon,
  TrendingUp as TrendingUpIcon,
  Assessment as PipelineIcon,
  Schedule as TimelineIcon
} from '@mui/icons-material';

const DealStats = ({ deals }) => {
  const calculateStats = () => {
    const totalValue = deals.reduce((sum, deal) => sum + deal.value, 0);
    const closedWon = deals.filter(d => d.stage === 'closed_won');
    const closedWonValue = closedWon.reduce((sum, deal) => sum + deal.value, 0);
    const winRate = deals.length > 0 ? (closedWon.length / deals.length) * 100 : 0;
    const avgDealSize = deals.length > 0 ? totalValue / deals.length : 0;

    const stageCounts = {
      lead: deals.filter(d => d.stage === 'lead').length,
      qualified: deals.filter(d => d.stage === 'qualified').length,
      proposal: deals.filter(d => d.stage === 'proposal').length,
      negotiation: deals.filter(d => d.stage === 'negotiation').length,
      closed_won: closedWon.length,
      closed_lost: deals.filter(d => d.stage === 'closed_lost').length
    };

    return {
      totalValue,
      closedWonValue,
      winRate,
      avgDealSize,
      stageCounts,
      totalDeals: deals.length
    };
  };

  const stats = calculateStats();

  const StatCard = ({ title, value, icon: Icon, color, subtitle }) => (
    <Paper sx={{ p: 3, height: '100%' }}>
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box>
          <Typography variant="h4" component="div" gutterBottom>
            {typeof value === 'number' && value >= 1000 
              ? `$${(value / 1000).toFixed(1)}K`
              : typeof value === 'number' && value < 1
              ? `${value.toFixed(1)}%`
              : value}
          </Typography>
          <Typography variant="body2" color="textSecondary" gutterBottom>
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="caption" color="textSecondary">
              {subtitle}
            </Typography>
          )}
        </Box>
        <Icon sx={{ fontSize: 40, color: color || 'primary.main', opacity: 0.8 }} />
      </Box>
    </Paper>
  );

  const StageProgress = ({ stage, count, total }) => {
    const percentage = total > 0 ? (count / total) * 100 : 0;
    const stageColors = {
      lead: 'info',
      qualified: 'primary',
      proposal: 'warning',
      negotiation: 'secondary',
      closed_won: 'success',
      closed_lost: 'error'
    };

    return (
      <Box sx={{ mb: 2 }}>
        <Box display="flex" justifyContent="space-between" mb={1}>
          <Typography variant="body2">
            {stage.replace('_', ' ').toUpperCase()}
          </Typography>
          <Typography variant="body2">
            {count} ({percentage.toFixed(0)}%)
          </Typography>
        </Box>
        <LinearProgress
          variant="determinate"
          value={percentage}
          color={stageColors[stage]}
          sx={{ height: 8, borderRadius: 4 }}
        />
      </Box>
    );
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={3}>
        <StatCard
          title="Total Pipeline"
          value={stats.totalValue}
          icon={MoneyIcon}
          color="#1976d2"
          subtitle={`${stats.totalDeals} deals`}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <StatCard
          title="Closed Won"
          value={stats.closedWonValue}
          icon={TrendingUpIcon}
          color="#2e7d32"
          subtitle={`${stats.stageCounts.closed_won} deals`}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <StatCard
          title="Win Rate"
          value={stats.winRate}
          icon={PipelineIcon}
          color="#ed6c02"
          subtitle={`${stats.stageCounts.closed_won} of ${stats.totalDeals}`}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <StatCard
          title="Avg Deal Size"
          value={stats.avgDealSize}
          icon={TimelineIcon}
          color="#9c27b0"
          subtitle="Per deal"
        />
      </Grid>

      {/* Pipeline Stages */}
      <Grid item xs={12}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Pipeline Stages
          </Typography>
          {Object.entries(stats.stageCounts).map(([stage, count]) => (
            <StageProgress
              key={stage}
              stage={stage}
              count={count}
              total={stats.totalDeals}
            />
          ))}
        </Paper>
      </Grid>
    </Grid>
  );
};

export default DealStats;