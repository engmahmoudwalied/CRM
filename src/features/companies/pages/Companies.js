// src/pages/Companies.js
import React, { useState, useEffect, useCallback } from 'react';
import Layout from '../../../shared/components/Layout';
import { api } from '../../../core/api/api';
import './Companies.css';

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [companiesPerPage] = useState(10);
  const [showAddModal, setShowAddModal] = useState(false);
  const [, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [viewMode, setViewMode] = useState('grid');

  // New company form state
  const [newCompany, setNewCompany] = useState({
    name: '',
    industry: 'Technology',
    email: '',
    phone: '',
    website: '',
    address: '',
    city: '',
    country: '',
    employees: '',
    revenue: '',
    status: 'Active',
    description: '',
    tags: []
  });

  // Statistics
  const [stats, setStats] = useState({
    totalCompanies: 0,
    activeCompanies: 0,
    inactiveCompanies: 0,
    totalEmployees: 0,
    totalRevenue: 0
  });

  // Industries filter options
  const industries = [
    'All Industries',
    'Technology',
    'Finance',
    'Healthcare',
    'Retail',
    'Manufacturing',
    'Education',
    'Consulting',
    'Real Estate',
    'Hospitality',
    'Transportation',
    'Energy'
  ];

  // Status options
  const statusOptions = [
    { value: 'all', label: 'All Status', color: '#6b7280' },
    { value: 'Active', label: 'Active', color: '#10b981' },
    { value: 'Inactive', label: 'Inactive', color: '#ef4444' },
    { value: 'Prospect', label: 'Prospect', color: '#f59e0b' },
    { value: 'Partner', label: 'Partner', color: '#8b5cf6' }
  ];

  // Mock data
  const mockCompanies = [
    {
      id: 1,
      name: 'TechCorp Solutions',
      industry: 'Technology',
      email: 'contact@techcorp.com',
      phone: '+1 (555) 123-4567',
      website: 'www.techcorp.com',
      address: '123 Tech Street',
      city: 'San Francisco',
      country: 'USA',
      employees: 250,
      revenue: 50000000,
      status: 'Active',
      description: 'Leading provider of enterprise software solutions.',
      tags: ['Enterprise', 'Software', 'SaaS'],
      createdDate: '2023-01-15',
      lastContact: '2024-01-20',
      isFavorite: true
    },
    {
      id: 2,
      name: 'Global Finance Inc',
      industry: 'Finance',
      email: 'info@globalfinance.com',
      phone: '+1 (555) 987-6543',
      website: 'www.globalfinance.com',
      address: '456 Wall Street',
      city: 'New York',
      country: 'USA',
      employees: 1200,
      revenue: 150000000,
      status: 'Active',
      description: 'International banking and financial services.',
      tags: ['Banking', 'Financial Services'],
      createdDate: '2023-03-10',
      lastContact: '2024-01-18',
      isFavorite: false
    },
    {
      id: 3,
      name: 'MediCare Plus',
      industry: 'Healthcare',
      email: 'support@medicareplus.com',
      phone: '+1 (555) 456-7890',
      website: 'www.medicareplus.com',
      address: '789 Health Avenue',
      city: 'Chicago',
      country: 'USA',
      employees: 500,
      revenue: 75000000,
      status: 'Active',
      description: 'Healthcare services and medical equipment.',
      tags: ['Healthcare', 'Medical'],
      createdDate: '2023-02-22',
      lastContact: '2024-01-15',
      isFavorite: true
    }
  ];

  const fetchCompanies = useCallback(async () => {
    setLoading(true);
    try {
      console.log('🏢 Fetching companies from backend API...');
      const response = await api.get('/companies.php');
      console.log('🏢 Companies API response:', response);

      // Handle backend API response structure: { success: true, data: [...], pagination: {...} }
      let companiesData = [];
      if (response?.data) {
        if (Array.isArray(response.data)) {
          companiesData = response.data;
        } else if (response.data.data && Array.isArray(response.data.data)) {
          companiesData = response.data.data;
        }
      }

      console.log('🏢 Processed companies data:', companiesData);

      // Transform backend data to match frontend structure
      const transformedCompanies = companiesData.map(company => ({
        id: company.id,
        name: company.english_name || company.arabic_name || company.name || 'Unknown',
        industry: company.industry || 'Other',
        email: company.email || 'N/A',
        phone: company.phone || 'N/A',
        website: company.website || 'N/A',
        address: company.address || 'N/A',
        city: company.city || 'N/A',
        country: company.country || 'Saudi Arabia',
        employees: 0, // Backend doesn't provide this
        revenue: 0, // Backend doesn't provide this
        status: 'Active', // Backend doesn't provide this
        description: company.arabic_name || company.name || '',
        tags: [company.industry || 'Business'],
        createdDate: company.created_at || new Date().toISOString().split('T')[0],
        lastContact: new Date().toISOString().split('T')[0],
        isFavorite: false
      }));

      console.log('🏢 Transformed companies:', transformedCompanies);
      setCompanies(transformedCompanies);
      calculateStats(transformedCompanies);
    } catch (error) {
      console.error('❌ Error fetching companies:', error);
      // Fallback to mock data on error
      console.log('🏢 Falling back to mock data');
      setCompanies(mockCompanies);
      calculateStats(mockCompanies);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filterAndSortCompanies = useCallback(() => {
    let filtered = [...companies];

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(company =>
        company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.industry.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by industry
    if (selectedIndustry !== 'all') {
      filtered = filtered.filter(company => company.industry === selectedIndustry);
    }

    // Filter by status
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(company => company.status === selectedStatus);
    }

    // Sort companies
    filtered.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      if (sortBy === 'name') {
        aValue = a.name.toLowerCase();
        bValue = b.name.toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredCompanies(filtered);
  }, [companies, searchTerm, selectedIndustry, selectedStatus, sortBy, sortOrder]);

  // Initialize data
  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  // Filter and sort companies whenever dependencies change
  useEffect(() => {
    filterAndSortCompanies();
  }, [filterAndSortCompanies]);

  const calculateStats = (companiesList) => {
    const total = companiesList.length;
    const active = companiesList.filter(c => c.status === 'Active').length;
    const inactive = companiesList.filter(c => c.status === 'Inactive').length;
    const totalEmployees = companiesList.reduce((sum, c) => sum + (c.employees || 0), 0);
    const totalRevenue = companiesList.reduce((sum, c) => sum + (c.revenue || 0), 0);

    setStats({
      totalCompanies: total,
      activeCompanies: active,
      inactiveCompanies: inactive,
      totalEmployees,
      totalRevenue
    });
  };



  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleIndustryChange = (industry) => {
    setSelectedIndustry(industry === 'All Industries' ? 'all' : industry);
    setCurrentPage(1);
  };

  const handleStatusChange = (status) => {
    setSelectedStatus(status);
    setCurrentPage(1);
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const handleAddCompany = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log('🏢 Creating new company:', newCompany);

      // Prepare data for backend
      const companyData = {
        arabic_name: newCompany.name, // Using name as Arabic name
        english_name: newCompany.name, // Using same name for English
        city: newCompany.city || '',
        phone: newCompany.phone || '',
        email: newCompany.email || '',
        website: newCompany.website || '',
        industry: newCompany.industry || 'Technology',
        address: newCompany.address || '',
        country: newCompany.country || 'Saudi Arabia',
        description: newCompany.description || '',
      };

      console.log('🏢 Sending to backend:', companyData);

      // Call backend API directly
      const response = await api.post('/companies.php', companyData);
      console.log('🏢 Backend response:', response);

      // Refetch companies to get the updated list
      await fetchCompanies();

      // Reset form
      setNewCompany({
        name: '',
        industry: 'Technology',
        email: '',
        phone: '',
        website: '',
        address: '',
        city: '',
        country: '',
        employees: '',
        revenue: '',
        status: 'Active',
        description: '',
        tags: []
      });

      setShowAddModal(false);

      alert('✅ Company added successfully!');
    } catch (error) {
      console.error('❌ Error adding company:', error);
      alert('❌ Failed to add company. Please try again.');
    } finally {
      setLoading(false);
    }
  };


  const handleDeleteCompany = async () => {
    setLoading(true);

    try {
      console.log('🏢 Deleting company:', selectedCompany.id);

      // Call backend API directly
      const response = await api.delete('/companies.php', {
        params: { id: selectedCompany.id }
      });
      console.log('🏢 Backend response:', response);

      // Refetch companies to get the updated list
      await fetchCompanies();

      setShowDeleteModal(false);
      setSelectedCompany(null);

      alert('✅ Company deleted successfully!');
    } catch (error) {
      console.error('❌ Error deleting company:', error);
      alert('❌ Failed to delete company. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (companyId) => {
    const updatedCompanies = companies.map(company =>
      company.id === companyId ? { ...company, isFavorite: !company.isFavorite } : company
    );

    setCompanies(updatedCompanies);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCompany(prev => ({ ...prev, [name]: value }));
  };


  // Pagination
  const indexOfLastCompany = currentPage * companiesPerPage;
  const indexOfFirstCompany = indexOfLastCompany - companiesPerPage;
  const currentCompanies = filteredCompanies.slice(indexOfFirstCompany, indexOfLastCompany);
  const totalPages = Math.ceil(filteredCompanies.length / companiesPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const getStatusColor = (status) => {
    const statusObj = statusOptions.find(s => s.value === status);
    return statusObj ? statusObj.color : '#6b7280';
  };

  const exportCompanies = () => {
    const data = filteredCompanies.map(company => ({
      Name: company.name,
      Industry: company.industry,
      Email: company.email,
      Phone: company.phone,
      Employees: company.employees,
      Revenue: company.revenue,
      Status: company.status,
      'Last Contact': company.lastContact
    }));

    const csvContent = [
      Object.keys(data[0]).join(','),
      ...data.map(row => Object.values(row).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `companies_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Icon components (using emojis instead of react-icons)
  const SearchIcon = () => <span>🔍</span>;
  const PlusIcon = () => <span>➕</span>;
  const EditIcon = () => <span>✏️</span>;
  const DeleteIcon = () => <span>🗑️</span>;
  const EyeIcon = () => <span>👁️</span>;
  const DownloadIcon = () => <span>📥</span>;
  const ChevronLeftIcon = () => <span>◀️</span>;
  const ChevronRightIcon = () => <span>▶️</span>;
  const BuildingIcon = () => <span>🏢</span>;
  const GlobeIcon = () => <span>🌐</span>;
  const TelephoneIcon = () => <span>📞</span>;
  const EnvelopeIcon = () => <span>✉️</span>;
  const PeopleIcon = () => <span>👥</span>;
  const StarOutlineIcon = () => <span>⭐</span>;
  const StarFilledIcon = () => <span>🌟</span>;

  return (
    <Layout>
      <div className="companies-container">
        {/* Header */}
        <div className="companies-header">
          <div className="header-left">
            <h1>Companies</h1>
            <p className="header-subtitle">Manage your business partners and clients</p>
          </div>
          <div className="header-right">
            <button className="btn btn-outline" onClick={exportCompanies}>
              <DownloadIcon /> Export
            </button>
            <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
              <PlusIcon /> Add Company
            </button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <BuildingIcon />
            </div>
            <div className="stat-content">
              <h3>{formatNumber(stats.totalCompanies)}</h3>
              <p>Total Companies</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <PeopleIcon />
            </div>
            <div className="stat-content">
              <h3>{formatNumber(stats.activeCompanies)}</h3>
              <p>Active Companies</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <PeopleIcon />
            </div>
            <div className="stat-content">
              <h3>{formatNumber(stats.totalEmployees)}</h3>
              <p>Total Employees</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <StarOutlineIcon />
            </div>
            <div className="stat-content">
              <h3>{formatCurrency(stats.totalRevenue)}</h3>
              <p>Total Revenue</p>
            </div>
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="companies-controls">
          <div className="search-box">
            <SearchIcon className="search-icon" />
            <input
              type="text"
              placeholder="Search companies by name, email, or industry..."
              value={searchTerm}
              onChange={handleSearch}
              className="search-input"
            />
          </div>

          <div className="controls-right">
            <div className="view-toggle">
              <button
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                Grid
              </button>
              <button
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                List
              </button>
            </div>

            <div className="filters">
              <select
                className="filter-select"
                value={selectedIndustry}
                onChange={(e) => handleIndustryChange(e.target.value)}
              >
                {industries.map(industry => (
                  <option key={industry} value={industry === 'All Industries' ? 'all' : industry}>
                    {industry}
                  </option>
                ))}
              </select>

              <select
                className="filter-select"
                value={selectedStatus}
                onChange={(e) => handleStatusChange(e.target.value)}
              >
                {statusOptions.map(status => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>

              <select
                className="filter-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Sort by Name</option>
                <option value="employees">Sort by Employees</option>
                <option value="revenue">Sort by Revenue</option>
                <option value="createdDate">Sort by Date Added</option>
              </select>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && !companies.length && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading companies...</p>
          </div>
        )}

        {/* Companies Grid/List */}
        {!loading && (
          <>
            {viewMode === 'grid' ? (
              <div className="companies-grid">
                {currentCompanies.map(company => (
                  <div key={company.id} className="company-card">
                    <div className="company-card-header">
                      <div className="company-logo">
                        {company.name.charAt(0)}
                      </div>
                      <div className="company-title">
                        <h3>{company.name}</h3>
                        <span
                          className="company-status"
                          style={{ backgroundColor: getStatusColor(company.status) }}
                        >
                          {company.status}
                        </span>
                      </div>
                      <button
                        className="favorite-btn"
                        onClick={() => toggleFavorite(company.id)}
                      >
                        {company.isFavorite ? (
                          <StarFilledIcon className="favorite-icon filled" />
                        ) : (
                          <StarOutlineIcon className="favorite-icon" />
                        )}
                      </button>
                    </div>

                    <div className="company-card-body">
                      <div className="company-info">
                        <div className="info-item">
                          <BuildingIcon />
                          <span>{company.industry}</span>
                        </div>
                        <div className="info-item">
                          <EnvelopeIcon />
                          <span>{company.email}</span>
                        </div>
                        <div className="info-item">
                          <TelephoneIcon />
                          <span>{company.phone}</span>
                        </div>
                        <div className="info-item">
                          <GlobeIcon />
                          <span>{company.website}</span>
                        </div>
                      </div>

                      <div className="company-stats">
                        <div className="stat-item">
                          <span className="stat-label">Employees</span>
                          <span className="stat-value">{formatNumber(company.employees)}</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-label">Revenue</span>
                          <span className="stat-value">{formatCurrency(company.revenue)}</span>
                        </div>
                      </div>

                      <div className="company-tags">
                        {company.tags.map(tag => (
                          <span key={tag} className="tag">{tag}</span>
                        ))}
                      </div>

                      <div className="company-description">
                        <p>{company.description}</p>
                      </div>
                    </div>

                    <div className="company-card-footer">
                      <button
                        className="btn-icon"
                        onClick={() => {
                          setSelectedCompany(company);
                          setShowEditModal(true);
                        }}
                      >
                        <EditIcon /> Edit
                      </button>
                      <button
                        className="btn-icon"
                        onClick={() => {
                          setSelectedCompany(company);
                          setShowDeleteModal(true);
                        }}
                      >
                        <DeleteIcon /> Delete
                      </button>
                      <button className="btn-icon">
                        <EyeIcon /> View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="companies-table-container">
                <table className="companies-table">
                  <thead>
                    <tr>
                      <th onClick={() => handleSort('name')}>
                        Company Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
                      </th>
                      <th>Industry</th>
                      <th>Contact</th>
                      <th onClick={() => handleSort('employees')}>
                        Employees {sortBy === 'employees' && (sortOrder === 'asc' ? '↑' : '↓')}
                      </th>
                      <th onClick={() => handleSort('revenue')}>
                        Revenue {sortBy === 'revenue' && (sortOrder === 'asc' ? '↑' : '↓')}
                      </th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentCompanies.map(company => (
                      <tr key={company.id}>
                        <td>
                          <div className="company-cell">
                            <div className="company-logo-small">
                              {company.name.charAt(0)}
                            </div>
                            <div>
                              <div className="company-name">{company.name}</div>
                              <div className="company-email">{company.email}</div>
                            </div>
                          </div>
                        </td>
                        <td>{company.industry}</td>
                        <td>
                          <div className="contact-info">
                            <div>{company.phone}</div>
                            <div>{company.website}</div>
                          </div>
                        </td>
                        <td>{formatNumber(company.employees)}</td>
                        <td>{formatCurrency(company.revenue)}</td>
                        <td>
                          <span
                            className="status-badge"
                            style={{ backgroundColor: getStatusColor(company.status) }}
                          >
                            {company.status}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="btn-icon-sm"
                              onClick={() => toggleFavorite(company.id)}
                            >
                              {company.isFavorite ? (
                                <StarFilledIcon className="favorite-icon filled" />
                              ) : (
                                <StarOutlineIcon className="favorite-icon" />
                              )}
                            </button>
                            <button
                              className="btn-icon-sm"
                              onClick={() => {
                                setSelectedCompany(company);
                                setShowEditModal(true);
                              }}
                            >
                              <EditIcon />
                            </button>
                            <button
                              className="btn-icon-sm danger"
                              onClick={() => {
                                setSelectedCompany(company);
                                setShowDeleteModal(true);
                              }}
                            >
                              <DeleteIcon />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Pagination */}
            {filteredCompanies.length > companiesPerPage && (
              <div className="pagination">
                <button
                  className="pagination-btn"
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <ChevronLeftIcon /> Previous
                </button>

                <div className="pagination-numbers">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
                    <button
                      key={number}
                      className={`pagination-number ${currentPage === number ? 'active' : ''}`}
                      onClick={() => paginate(number)}
                    >
                      {number}
                    </button>
                  ))}
                </div>

                <button
                  className="pagination-btn"
                  onClick={() => paginate(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next <ChevronRightIcon />
                </button>
              </div>
            )}

            {/* Empty State */}
            {filteredCompanies.length === 0 && !loading && (
              <div className="empty-state">
                <div className="empty-icon">
                  <BuildingIcon />
                </div>
                <h3>No companies found</h3>
                <p>Try adjusting your search or filters</p>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedIndustry('all');
                    setSelectedStatus('all');
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </>
        )}

        {/* Add Company Modal */}
        {showAddModal && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h2>Add New Company</h2>
                <button className="modal-close" onClick={() => setShowAddModal(false)}>×</button>
              </div>

              <form onSubmit={handleAddCompany}>
                <div className="modal-body">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Company Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={newCompany.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter company name"
                      />
                    </div>

                    <div className="form-group">
                      <label>Industry</label>
                      <select
                        name="industry"
                        value={newCompany.industry}
                        onChange={handleInputChange}
                      >
                        {industries.filter(i => i !== 'All Industries').map(industry => (
                          <option key={industry} value={industry}>{industry}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        name="email"
                        value={newCompany.email}
                        onChange={handleInputChange}
                        placeholder="company@example.com"
                      />
                    </div>

                    <div className="form-group">
                      <label>Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={newCompany.phone}
                        onChange={handleInputChange}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Website</label>
                      <input
                        type="url"
                        name="website"
                        value={newCompany.website}
                        onChange={handleInputChange}
                        placeholder="www.example.com"
                      />
                    </div>

                    <div className="form-group">
                      <label>Status</label>
                      <select
                        name="status"
                        value={newCompany.status}
                        onChange={handleInputChange}
                      >
                        {statusOptions.filter(s => s.value !== 'all').map(status => (
                          <option key={status.value} value={status.value}>{status.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Employees</label>
                      <input
                        type="number"
                        name="employees"
                        value={newCompany.employees}
                        onChange={handleInputChange}
                        placeholder="Number of employees"
                      />
                    </div>

                    <div className="form-group">
                      <label>Annual Revenue (USD)</label>
                      <input
                        type="number"
                        name="revenue"
                        value={newCompany.revenue}
                        onChange={handleInputChange}
                        placeholder="Annual revenue in USD"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group full-width">
                      <label>Address</label>
                      <input
                        type="text"
                        name="address"
                        value={newCompany.address}
                        onChange={handleInputChange}
                        placeholder="Street address"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>City</label>
                      <input
                        type="text"
                        name="city"
                        value={newCompany.city}
                        onChange={handleInputChange}
                        placeholder="City"
                      />
                    </div>

                    <div className="form-group">
                      <label>Country</label>
                      <input
                        type="text"
                        name="country"
                        value={newCompany.country}
                        onChange={handleInputChange}
                        placeholder="Country"
                      />
                    </div>
                  </div>

                  <div className="form-group full-width">
                    <label>Description</label>
                    <textarea
                      name="description"
                      value={newCompany.description}
                      onChange={handleInputChange}
                      placeholder="Company description..."
                      rows="3"
                    />
                  </div>
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn btn-outline" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Adding...' : 'Add Company'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && selectedCompany && (
          <div className="modal-overlay">
            <div className="modal modal-sm">
              <div className="modal-header">
                <h2>Delete Company</h2>
                <button className="modal-close" onClick={() => setShowDeleteModal(false)}>×</button>
              </div>

              <div className="modal-body">
                <div className="delete-warning">
                  <div className="warning-icon">⚠️</div>
                  <h3>Are you sure?</h3>
                  <p>You are about to delete <strong>{selectedCompany.name}</strong>. This action cannot be undone.</p>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setShowDeleteModal(false)}>
                  Cancel
                </button>
                <button type="button" className="btn btn-danger" onClick={handleDeleteCompany} disabled={loading}>
                  {loading ? 'Deleting...' : 'Delete Company'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Companies;