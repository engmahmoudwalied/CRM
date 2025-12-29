// src/pages/Dashboard.js
import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Box,
  Typography,
  Paper,
  Button,
  IconButton,
  Chip,
  Menu,
  MenuItem,
  ToggleButton,
  ToggleButtonGroup,
  Alert,
} from '@mui/material';
import {
  Refresh as RefreshIcon,
  MoreVert as MoreVertIcon,
  FilterList as FilterIcon,
  Download as DownloadIcon,
} from '@mui/icons-material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import StatsCards from '../components/StatsCards';
import RevenueChart from '../components/RevenueChart';
import LeadFunnel from '../components/LeadFunnel';
import RecentActivities from '../components/RecentActivities';
import TopCustomers from '../components/TopCustomers';
import TeamPerformance from '../components/TeamPerformance';
import QuickActions from '../components/QuickActions';
import { dashboardService } from '../services/dashboardService';
import LoadingSpinner from '../../../shared/components/LoadingSpinner';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [metrics, setMetrics] = useState(null);
  const [revenueData, setRevenueData] = useState([]);
  const [dateRange, setDateRange] = useState({
    start: new Date(new Date().getFullYear(), new Date().getMonth() - 6, 1),
    end: new Date(),
  });
  const [viewMode, setViewMode] = useState('overview');
  const [anchorEl, setAnchorEl] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    fetchDashboardData();
  }, [dateRange, refreshKey]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [metricsResponse, revenueResponse] = await Promise.all([
        dashboardService.getMetrics(dateRange),
        dashboardService.getRevenueData(dateRange),
      ]);

      // Handle backend API response structure: { success: true, data: {...} }
      const metrics = metricsResponse.data || metricsResponse;
      const revenue = revenueResponse.data || revenueResponse || [];

      console.log('📊 Metrics:', metrics);
      console.log('💰 Revenue:', revenue);

      setMetrics(metrics);
      setRevenueData(revenue);
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  const handleDateChange = (field, date) => {
    if (date) {
      setDateRange(prev => ({ ...prev, [field]: date }));
    }
  };

  const handleViewModeChange = (event, newMode) => {
    if (newMode !== null) {
      setViewMode(newMode);
    }
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleExport = () => {
    dashboardService.exportDashboardData();
    handleMenuClose();
  };

  const statsCards = metrics ? [
    {
      id: '1',
      title: 'Total Revenue',
      value: metrics.total_revenue || metrics.totalRevenue || 0,
      change: 12.5,
      icon: '💰',
      color: '#4caf50',
      prefix: '$',
      suffix: 'K',
    },
    {
      id: '2',
      title: 'New Customers',
      value: metrics.total_contacts || metrics.newCustomers || 0,
      change: 8.2,
      icon: '👥',
      color: '#2196f3',
    },
    {
      id: '3',
      title: 'Active Deals',
      value: metrics.active_deals || metrics.activeDeals || 0,
      change: -3.1,
      icon: '📊',
      color: '#ff9800',
    },
    {
      id: '4',
      title: 'Conversion Rate',
      value: 32, // Mock value since API doesn't provide it
      change: 5.7,
      icon: '📈',
      color: '#9c27b0',
      suffix: '%',
    },
    {
      id: '5',
      title: 'Avg Deal Size',
      value: Math.round((metrics.total_revenue || 0) / (metrics.total_deals || 1)),
      change: 15.3,
      icon: '💎',
      color: '#f44336',
      prefix: '$',
      suffix: 'K',
    },
    {
      id: '6',
      title: 'Customer Satisfaction',
      value: 8.5, // Mock value since API doesn't provide it
      change: 2.4,
      icon: '⭐',
      color: '#00bcd4',
      suffix: '/10',
    },
  ] : [];

  if (loading && !metrics) {
    return <LoadingSpinner />;
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Container maxWidth="xl" sx={{ py: 3 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
            mb: 3 
          }}>
            <Box>
              <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
                CRM Dashboard
              </Typography>
              <Typography variant="body1" color="textSecondary">
                Welcome back! Here's what's happening with your business today.
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <ToggleButtonGroup
                value={viewMode}
                exclusive
                onChange={handleViewModeChange}
                size="small"
              >
                <ToggleButton value="overview">Overview</ToggleButton>
                <ToggleButton value="detailed">Detailed</ToggleButton>
              </ToggleButtonGroup>
              
              <Button
                variant="outlined"
                startIcon={<RefreshIcon />}
                onClick={handleRefresh}
              >
                Refresh
              </Button>
              
              <IconButton onClick={handleMenuOpen}>
                <MoreVertIcon />
              </IconButton>
              
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
              >
                <MenuItem onClick={handleExport}>
                  <DownloadIcon fontSize="small" sx={{ mr: 1 }} />
                  Export Data
                </MenuItem>
              </Menu>
            </Box>
          </Box>

          {/* Date Range Filter */}
          <Paper sx={{ p: 2, mb: 3 }}>
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 2,
              flexWrap: 'wrap' 
            }}>
              <FilterIcon color="action" />
              <Typography variant="subtitle2" sx={{ minWidth: 100 }}>
                Date Range:
              </Typography>
              <DatePicker
                label="Start Date"
                value={dateRange.start}
                onChange={(date) => handleDateChange('start', date)}
                slotProps={{ textField: { size: 'small' } }}
              />
              <Typography variant="body2">to</Typography>
              <DatePicker
                label="End Date"
                value={dateRange.end}
                onChange={(date) => handleDateChange('end', date)}
                slotProps={{ textField: { size: 'small' } }}
              />
              <Chip
                label="Last 7 days"
                onClick={() => {
                  const end = new Date();
                  const start = new Date();
                  start.setDate(end.getDate() - 7);
                  setDateRange({ start, end });
                }}
                variant="outlined"
              />
              <Chip
                label="Last 30 days"
                onClick={() => {
                  const end = new Date();
                  const start = new Date();
                  start.setDate(end.getDate() - 30);
                  setDateRange({ start, end });
                }}
                variant="outlined"
              />
              <Chip
                label="This Quarter"
                onClick={() => {
                  const now = new Date();
                  const quarter = Math.floor(now.getMonth() / 3);
                  const start = new Date(now.getFullYear(), quarter * 3, 1);
                  setDateRange({ start, end: now });
                }}
                variant="outlined"
              />
            </Box>
          </Paper>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Stats Cards */}
        <Box sx={{ mb: 4 }}>
          <StatsCards stats={statsCards} />
        </Box>

        {/* Main Dashboard Content */}
        <Grid container spacing={3}>
          {/* Left Column */}
          <Grid item xs={12} lg={8}>
            {/* Revenue Chart */}
            <Grid item xs={12} sx={{ mb: 3 }}>
              <RevenueChart data={revenueData} />
            </Grid>

            {/* Bottom Left Grid */}
            <Grid container spacing={3}>
              {/* Lead Funnel */}
              <Grid item xs={12} md={6}>
                <LeadFunnel />
              </Grid>

              {/* Recent Activities */}
              <Grid item xs={12} md={6}>
                <RecentActivities />
              </Grid>
            </Grid>
          </Grid>

          {/* Right Column */}
          <Grid item xs={12} lg={4}>
            {/* Quick Actions */}
            <Box sx={{ mb: 3 }}>
              <QuickActions />
            </Box>

            {/* Top Customers */}
            <Box sx={{ mb: 3 }}>
              <TopCustomers />
            </Box>

            {/* Team Performance */}
            <Box>
              <TeamPerformance />
            </Box>
          </Grid>
        </Grid>

        {/* Additional Metrics for Detailed View */}
        {viewMode === 'detailed' && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
              Detailed Analytics
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Deal Pipeline
                  </Typography>
                  {/* Add deal pipeline component */}
                </Paper>
              </Grid>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Customer Segmentation
                  </Typography>
                  {/* Add segmentation component */}
                </Paper>
              </Grid>
            </Grid>
          </Box>
        )}
      </Container>
    </LocalizationProvider>
  );
};

export default Dashboard;