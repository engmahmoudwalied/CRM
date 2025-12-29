// src/components/dashboard/TopCustomers.js
import React from 'react';
import {
  Paper,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  IconButton,
} from '@mui/material';
import { MoreVert as MoreVertIcon } from '@mui/icons-material';

const TopCustomers = () => {
  const customers = [
    {
      id: 1,
      name: 'TechCorp Inc.',
      contact: 'John Smith',
      revenue: 245000,
      growth: 12.5,
      deals: 8,
      avatar: 'https://i.pravatar.cc/150?img=1',
    },
    {
      id: 2,
      name: 'Global Marketing',
      contact: 'Sarah Johnson',
      revenue: 189000,
      growth: 8.3,
      deals: 6,
      avatar: 'https://i.pravatar.cc/150?img=2',
    },
    {
      id: 3,
      name: 'Retail Solutions',
      contact: 'Mike Wilson',
      revenue: 156000,
      growth: 15.7,
      deals: 5,
      avatar: 'https://i.pravatar.cc/150?img=3',
    },
    {
      id: 4,
      name: 'MediCare Hospital',
      contact: 'Emily Brown',
      revenue: 142000,
      growth: 5.2,
      deals: 4,
      avatar: 'https://i.pravatar.cc/150?img=4',
    },
    {
      id: 5,
      name: 'StartUp Innovations',
      contact: 'Alex Chen',
      revenue: 112000,
      growth: 22.1,
      deals: 3,
      avatar: 'https://i.pravatar.cc/150?img=5',
    },
  ];

  return (
    <Paper sx={{ p: 3, height: '100%' }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6" fontWeight="bold">
          Top Customers
        </Typography>
        <Chip label="This Month" size="small" />
      </Box>

      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Customer</TableCell>
              <TableCell align="right">Revenue</TableCell>
              <TableCell align="right">Growth</TableCell>
              <TableCell align="center">Deals</TableCell>
              <TableCell align="right"></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {customers.map((customer) => (
              <TableRow key={customer.id} hover>
                <TableCell>
                  <Box display="flex" alignItems="center" gap={1.5}>
                    <Avatar src={customer.avatar} sx={{ width: 32, height: 32 }} />
                    <Box>
                      <Typography variant="body2" fontWeight="medium">
                        {customer.name}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {customer.contact}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell align="right">
                  <Typography variant="body2" fontWeight="bold">
                    ${customer.revenue.toLocaleString()}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Chip
                    label={`${customer.growth >= 0 ? '+' : ''}${customer.growth}%`}
                    size="small"
                    sx={{
                      backgroundColor: customer.growth >= 0 
                        ? 'rgba(46, 125, 50, 0.1)' 
                        : 'rgba(211, 47, 47, 0.1)',
                      color: customer.growth >= 0 ? '#2e7d32' : '#d32f2f',
                      fontWeight: 'bold',
                    }}
                  />
                </TableCell>
                <TableCell align="center">
                  <Chip
                    label={customer.deals}
                    size="small"
                    color="primary"
                    variant="outlined"
                  />
                </TableCell>
                <TableCell align="right">
                  <IconButton size="small">
                    <MoreVertIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default TopCustomers;