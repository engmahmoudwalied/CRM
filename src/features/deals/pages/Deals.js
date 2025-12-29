// src/pages/DealsPage.jsx
import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Button,
  Box,
  CircularProgress
} from '@mui/material';
import { Add as AddIcon, FilterList as FilterIcon } from '@mui/icons-material';
import DealList from '../components/Deallist';
import DealForm from '../components/DealForm';
import DealStats from '../components/DealStats';
import FiltersPanel from '../components/FiltersPanel';
import { api } from '../../../core/api/api';
import './Deals.css';

const Deals = () => {
  const [deals, setDeals] = useState([]);
  const [filteredDeals, setFilteredDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [filters, setFilters] = useState({
    stage: 'all',
    priority: 'all',
    dateRange: 'all',
    search: ''
  });

  useEffect(() => {
    fetchDeals();
  }, []);

  const fetchDeals = async () => {
    setLoading(true);
    try {
      console.log('💼 Fetching deals from backend...');
      const response = await api.get('/deals.php');
      console.log('💼 Deals API response:', response);

      let dealsData = [];
      if (response?.data) {
        if (Array.isArray(response.data)) {
          dealsData = response.data;
        } else if (response.data.data && Array.isArray(response.data.data)) {
          dealsData = response.data.data;
        }
      }

      // Transform backend data to match frontend structure
      const transformedDeals = dealsData.map(deal => {
        // Map backend stage names to frontend stage names
        const stageMapping = {
          'lead': 'lead',
          'contacted': 'contacted',
          'qualified': 'qualified',
          'proposal': 'proposal',
          'negotiation': 'negotiation',
          'won': 'closed_won',
          'lost': 'closed_lost'
        };

        return {
          id: deal.id,
          name: deal.english_title || deal.arabic_title || deal.title || 'Untitled',
          company: `Company ${deal.company_id}`,
          contact: '', // No contact info in deals data yet
          value: deal.amount || 0,
          stage: stageMapping[deal.stage] || deal.stage || 'lead',
          probability: deal.probability || 50,
          createdAt: deal.created_at || new Date().toISOString().split('T')[0],
          description: deal.arabic_title || deal.english_title || '',
          priority: deal.amount > 50000 ? 'high' : deal.amount > 25000 ? 'medium' : 'low'
        };
      });

      console.log('💼 Transformed deals:', transformedDeals);
      setDeals(transformedDeals);
      setFilteredDeals(transformedDeals);
    } catch (error) {
      console.error('❌ Error fetching deals:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    applyFilters();
  }, [filters, deals]);

  const applyFilters = () => {
    let result = [...deals];

    if (filters.stage !== 'all') {
      result = result.filter(deal => deal.stage === filters.stage);
    }

    if (filters.priority !== 'all') {
      result = result.filter(deal => deal.priority === filters.priority);
    }

    if (filters.dateRange !== 'all') {
      const now = new Date();
      const daysAgo = parseInt(filters.dateRange);
      result = result.filter(deal => {
        const dealDate = new Date(deal.createdAt);
        const diffDays = Math.floor((now - dealDate) / (1000 * 60 * 60 * 24));
        return diffDays <= daysAgo;
      });
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(deal =>
        deal.name.toLowerCase().includes(searchLower) ||
        deal.company.toLowerCase().includes(searchLower) ||
        deal.contactName?.toLowerCase().includes(searchLower)
      );
    }

    setFilteredDeals(result);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleAddDeal = async (newDeal) => {
    try {
      console.log('💼 Sending new deal to backend...', newDeal);

      // Transform data to match backend format
      const backendData = {
        title: newDeal.name,
        amount: newDeal.value,
        stage: newDeal.stage,
        probability: 50,
        company_id: 1,
        currency: 'SAR'
      };

      const response = await api.post('/deals.php', backendData);
      console.log('💼 Backend response:', response);

      if (response.data.success) {
        // Add the returned deal with its ID from backend
        const deal = {
          ...newDeal,
          id: response.data.data.id,
          createdAt: new Date().toISOString()
        };
        setDeals(prev => [...prev, deal]);
        setShowForm(false);
        console.log('✅ Deal created successfully!');
      }
    } catch (error) {
      console.error('❌ Error creating deal:', error);
    }
  };

  const handleUpdateDeal = async (dealId, dealData) => {
    try {
      console.log('💼 Updating deal in backend...', dealId, dealData);

      // Transform data to match backend format
      const backendData = {
        title: dealData.name,
        amount: dealData.value,
        stage: dealData.stage,
        probability: 50,
        company_id: 1,
        currency: 'SAR'
      };

      const response = await api.put(`/deals.php?id=${dealId}`, backendData);
      console.log('💼 Backend update response:', response);

      if (response.data.success) {
        const updatedDeal = {
          ...dealData,
          id: dealId,
          createdAt: new Date().toISOString()
        };
        setDeals(prev =>
          prev.map(deal => deal.id === dealId ? updatedDeal : deal)
        );
        setSelectedDeal(null);
        setShowForm(false);
        console.log('✅ Deal updated successfully!');
      }
    } catch (error) {
      console.error('❌ Error updating deal:', error);
    }
  };

  const handleDeleteDeal = (dealId) => {
    setDeals(prev => prev.filter(deal => deal.id !== dealId));
    if (selectedDeal?.id === dealId) {
      setSelectedDeal(null);
      setShowForm(false);
    }
  };

  const handleEdit = (deal) => {
    setSelectedDeal(deal);
    setShowForm(true);
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1" fontWeight="bold">
          Deals Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setSelectedDeal(null);
            setShowForm(true);
          }}
        >
          Add New Deal
        </Button>
      </Box>

      <Grid container spacing={3}>
        {/* Stats */}
        <Grid item xs={12}>
          <DealStats deals={filteredDeals} />
        </Grid>

        {/* Filters */}
        <Grid item xs={12} md={3}>
          <FiltersPanel
            filters={filters}
            onFilterChange={handleFilterChange}
          />
        </Grid>

        {/* Deal List */}
        <Grid item xs={12} md={9}>
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
              <CircularProgress />
            </Box>
          ) : (
            <DealList
              deals={filteredDeals}
              onEdit={handleEdit}
              onDelete={handleDeleteDeal}
              onUpdate={handleUpdateDeal}
            />
          )}
        </Grid>
      </Grid>

      {/* Deal Form Modal */}
      <DealForm
        open={showForm}
        deal={selectedDeal}
        onSubmit={selectedDeal ? handleUpdateDeal : handleAddDeal}
        onClose={() => {
          setShowForm(false);
          setSelectedDeal(null);
        }}
      />
    </Container>
  );
};

export default Deals;
