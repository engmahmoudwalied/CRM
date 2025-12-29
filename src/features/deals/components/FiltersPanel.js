// src/components/deals/FiltersPanel.jsx
import React from 'react';
import {
  Paper,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Box,
  Chip
} from '@mui/material';
import { Clear as ClearIcon } from '@mui/icons-material';
import { stages, priorities } from '../data/mockDeals';

const FiltersPanel = ({ filters, onFilterChange, onReset }) => {
  const handleChange = (name, value) => {
    onFilterChange({ [name]: value });
  };

  const handleReset = () => {
    if (onReset) {
      onReset();
    } else {
      // Default reset behavior
      onFilterChange({
        stage: 'all',
        priority: 'all',
        dateRange: 'all',
        search: ''
      });
    }
  };

  const dateRanges = [
    { value: 'all', label: 'All Time' },
    { value: '7', label: 'Last 7 Days' },
    { value: '30', label: 'Last 30 Days' },
    { value: '90', label: 'Last 90 Days' }
  ];

  return (
    <Paper sx={{ p: 3 }}>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            fullWidth
            label="Search Deals"
            value={filters.search}
            onChange={(e) => handleChange('search', e.target.value)}
            size="small"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <FormControl fullWidth size="small">
            <InputLabel>Stage</InputLabel>
            <Select
              value={filters.stage}
              onChange={(e) => handleChange('stage', e.target.value)}
              label="Stage"
            >
              <MenuItem value="all">All Stages</MenuItem>
              {stages.map(stage => (
                <MenuItem key={stage.value} value={stage.value}>
                  {stage.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <FormControl fullWidth size="small">
            <InputLabel>Priority</InputLabel>
            <Select
              value={filters.priority}
              onChange={(e) => handleChange('priority', e.target.value)}
              label="Priority"
            >
              <MenuItem value="all">All Priorities</MenuItem>
              {priorities.map(priority => (
                <MenuItem key={priority.value} value={priority.value}>
                  {priority.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <FormControl fullWidth size="small">
            <InputLabel>Date Range</InputLabel>
            <Select
              value={filters.dateRange}
              onChange={(e) => handleChange('dateRange', e.target.value)}
              label="Date Range"
            >
              {dateRanges.map(range => (
                <MenuItem key={range.value} value={range.value}>
                  {range.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={3}>
          <Box display="flex" gap={1} justifyContent="flex-end">
            <Button
              variant="outlined"
              startIcon={<ClearIcon />}
              onClick={handleReset}
              size="small"
            >
              Clear Filters
            </Button>
          </Box>
        </Grid>
      </Grid>
      
      {/* Active Filters Display */}
      <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        {filters.stage !== 'all' && (
          <Chip
            label={`Stage: ${stages.find(s => s.value === filters.stage)?.label}`}
            onDelete={() => handleChange('stage', 'all')}
            size="small"
          />
        )}
        {filters.priority !== 'all' && (
          <Chip
            label={`Priority: ${priorities.find(p => p.value === filters.priority)?.label}`}
            onDelete={() => handleChange('priority', 'all')}
            size="small"
          />
        )}
        {filters.dateRange !== 'all' && (
          <Chip
            label={`Date: ${dateRanges.find(d => d.value === filters.dateRange)?.label}`}
            onDelete={() => handleChange('dateRange', 'all')}
            size="small"
          />
        )}
        {filters.search && (
          <Chip
            label={`Search: ${filters.search}`}
            onDelete={() => handleChange('search', '')}
            size="small"
          />
        )}
      </Box>
    </Paper>
  );
};

export default FiltersPanel;