// src/components/deals/DealList.jsx
import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Typography,
  TablePagination,
  Tooltip
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  AttachMoney as MoneyIcon,
  Person as PersonIcon,
  Business as BusinessIcon
} from '@mui/icons-material';
import { format } from 'date-fns';

import { Box } from "@mui/material";




const DealList = ({ deals, onEdit, onDelete, onUpdate }) => {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const getStageColor = (stage) => {
    const colors = {
      lead: 'default',
      qualified: 'primary',
      proposal: 'warning',
      negotiation: 'info',
      closed_won: 'success',
      closed_lost: 'error'
    };
    return colors[stage] || 'default';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: 'success',
      medium: 'warning',
      high: 'error'
    };
    return colors[priority] || 'default';
  };

  const handleStageChange = (dealId, newStage) => {
    onUpdate(dealId, { stage: newStage });
  };

  return (
    <>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Deal Name</TableCell>
              <TableCell>Company</TableCell>
              <TableCell>Contact</TableCell>
              <TableCell>Value</TableCell>
              <TableCell>Stage</TableCell>
              <TableCell>Priority</TableCell>
              <TableCell>Created</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {deals
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((deal) => (
                <TableRow key={deal.id} hover>
                  <TableCell>
                    <Typography variant="subtitle2">{deal.name}</Typography>
                    <Typography variant="caption" color="textSecondary">
                      {deal.description}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center">
                      <BusinessIcon sx={{ mr: 1, fontSize: 16 }} />
                      {deal.company}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center">
                      <PersonIcon sx={{ mr: 1, fontSize: 16 }} />
                      {deal.contact}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center">
                      <MoneyIcon sx={{ mr: 1, fontSize: 16 }} />
                      ${deal.value.toLocaleString()}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={deal.stage.replace('_', ' ').toUpperCase()}
                      color={getStageColor(deal.stage)}
                      size="small"
                      onClick={() => {
                        const stages = ['lead', 'qualified', 'proposal', 'negotiation', 'closed_won', 'closed_lost'];
                        const currentIndex = stages.indexOf(deal.stage);
                        const nextStage = stages[(currentIndex + 1) % stages.length];
                        handleStageChange(deal.id, nextStage);
                      }}
                      sx={{ cursor: 'pointer' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={deal.priority.toUpperCase()}
                      color={getPriorityColor(deal.priority)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {format(new Date(deal.createdAt), 'MMM dd, yyyy')}
                  </TableCell>
                  <TableCell>
                    <Tooltip title="Edit">
                      <IconButton size="small" onClick={() => onEdit(deal)}>
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton size="small" onClick={() => onDelete(deal.id)}>
                        <DeleteIcon color="error" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={deals.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </>
  );
};

export default DealList;