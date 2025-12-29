









































// src/pages/Contacts/Contacts.js
import React, { useState, useEffect } from 'react';
import Layout from '../../../shared/components/Layout';
import { useAuth } from '../../auth/context/AuthContext';
import { api } from '../../../core/api/api';
import { contactService } from '../services/contactService';

import './Contacts.css';

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCompany, setSelectedCompany] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [contactsPerPage] = useState(12);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [selectedContacts, setSelectedContacts] = useState([]);
  
  // New contact form state
  const [newContact, setNewContact] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    mobile: '',
    company: '',
    jobTitle: '',
    department: 'Sales',
    status: 'Active',
    address: '',
    city: '',
    country: '',
    notes: '',
    source: 'Direct',
    birthday: '',
    tags: []
  });

  // Statistics
  const [stats, setStats] = useState({
    totalContacts: 0,
    activeContacts: 0,
    inactiveContacts: 0,
    totalCompanies: 0,
    recentContacts: 0
  });

  // Departments
  const departments = [
    'All Departments',
    'Sales',
    'Marketing',
    'Support',
    'Management',
    'Development',
    'Operations',
    'Finance',
    'HR'
  ];

  // Status options
  const statusOptions = [
    { value: 'all', label: 'All Status', color: '#6b7280' },
    { value: 'Active', label: 'Active', color: '#10b981' },
    { value: 'Inactive', label: 'Inactive', color: '#ef4444' },
    { value: 'Lead', label: 'Lead', color: '#f59e0b' },
    { value: 'Customer', label: 'Customer', color: '#8b5cf6' },
    { value: 'Partner', label: 'Partner', color: '#3b82f6' }
  ];

  // Source options
  const sourceOptions = [
    'Direct',
    'Referral',
    'Website',
    'Social Media',
    'Event',
    'Advertisement',
    'Other'
  ];

  // Mock data
  const mockContacts = [
    {
      id: 1,
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@techcorp.com',
      phone: '+1 (555) 123-4567',
      mobile: '+1 (555) 987-6543',
      company: 'TechCorp Solutions',
      jobTitle: 'Sales Director',
      department: 'Sales',
      status: 'Active',
      address: '123 Tech Street',
      city: 'San Francisco',
      country: 'USA',
      notes: 'Key decision maker for enterprise deals.',
      source: 'Direct',
      birthday: '1985-03-15',
      tags: ['Enterprise', 'Decision Maker'],
      createdDate: '2023-01-15',
      lastContact: '2024-01-20',
      profileImage: null
    },
    {
      id: 2,
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.j@globalfinance.com',
      phone: '+1 (555) 234-5678',
      mobile: '+1 (555) 876-5432',
      company: 'Global Finance Inc',
      jobTitle: 'Marketing Manager',
      department: 'Marketing',
      status: 'Active',
      address: '456 Wall Street',
      city: 'New York',
      country: 'USA',
      notes: 'Interested in our premium services.',
      source: 'Website',
      birthday: '1990-07-22',
      tags: ['Marketing', 'Budget Holder'],
      createdDate: '2023-03-10',
      lastContact: '2024-01-18',
      profileImage: null
    },
    {
      id: 3,
      firstName: 'Michael',
      lastName: 'Chen',
      email: 'michael.chen@medicareplus.com',
      phone: '+1 (555) 345-6789',
      mobile: '+1 (555) 765-4321',
      company: 'MediCare Plus',
      jobTitle: 'CTO',
      department: 'Management',
      status: 'Active',
      address: '789 Health Avenue',
      city: 'Chicago',
      country: 'USA',
      notes: 'Technical decision maker for IT solutions.',
      source: 'Referral',
      birthday: '1982-11-30',
      tags: ['Technical', 'Decision Maker'],
      createdDate: '2023-02-22',
      lastContact: '2024-01-15',
      profileImage: null
    },
    {
      id: 4,
      firstName: 'Emma',
      lastName: 'Wilson',
      email: 'emma.wilson@retailmasters.com',
      phone: '+1 (555) 456-7890',
      mobile: '+1 (555) 654-3210',
      company: 'Retail Masters',
      jobTitle: 'Customer Support Lead',
      department: 'Support',
      status: 'Inactive',
      address: '321 Commerce Blvd',
      city: 'Dallas',
      country: 'USA',
      notes: 'Former key contact, may re-engage.',
      source: 'Direct',
      birthday: '1988-05-18',
      tags: ['Support', 'Former'],
      createdDate: '2023-04-05',
      lastContact: '2023-12-10',
      profileImage: null
    },
    {
      id: 5,
      firstName: 'David',
      lastName: 'Brown',
      email: 'david.brown@autotech.com',
      phone: '+1 (555) 567-8901',
      mobile: '+1 (555) 543-2109',
      company: 'AutoTech Motors',
      jobTitle: 'Operations Director',
      department: 'Operations',
      status: 'Active',
      address: '987 Industry Lane',
      city: 'Detroit',
      country: 'USA',
      notes: 'Interested in bulk purchases.',
      source: 'Event',
      birthday: '1979-09-12',
      tags: ['Operations', 'Bulk Buyer'],
      createdDate: '2023-05-18',
      lastContact: '2024-01-10',
      profileImage: null
    },
    {
      id: 6,
      firstName: 'Lisa',
      lastName: 'Garcia',
      email: 'lisa.garcia@edusmart.com',
      phone: '+1 (555) 678-9012',
      mobile: '+1 (555) 432-1098',
      company: 'EduSmart Solutions',
      jobTitle: 'Product Manager',
      department: 'Development',
      status: 'Lead',
      address: '654 Learning Street',
      city: 'Boston',
      country: 'USA',
      notes: 'Currently evaluating our platform.',
      source: 'Website',
      birthday: '1992-02-28',
      tags: ['Evaluation', 'Hot Lead'],
      createdDate: '2023-06-30',
      lastContact: '2024-01-05',
      profileImage: null
    },
    {
      id: 7,
      firstName: 'Robert',
      lastName: 'Taylor',
      email: 'robert.taylor@greenenergy.com',
      phone: '+1 (555) 789-0123',
      mobile: '+1 (555) 321-0987',
      company: 'Green Energy Corp',
      jobTitle: 'Finance Director',
      department: 'Finance',
      status: 'Customer',
      address: '147 Renewable Road',
      city: 'Denver',
      country: 'USA',
      notes: 'Long-term customer, satisfied with services.',
      source: 'Referral',
      birthday: '1980-12-05',
      tags: ['Long-term', 'Satisfied'],
      createdDate: '2023-07-12',
      lastContact: '2024-01-12',
      profileImage: null
    },
    {
      id: 8,
      firstName: 'Jessica',
      lastName: 'Miller',
      email: 'jessica.m@techcorp.com',
      phone: '+1 (555) 890-1234',
      mobile: '+1 (555) 210-9876',
      company: 'TechCorp Solutions',
      jobTitle: 'HR Manager',
      department: 'HR',
      status: 'Partner',
      address: '123 Tech Street',
      city: 'San Francisco',
      country: 'USA',
      notes: 'Strategic partner for recruitment.',
      source: 'Direct',
      birthday: '1987-06-20',
      tags: ['Partner', 'Strategic'],
      createdDate: '2023-08-25',
      lastContact: '2024-01-08',
      profileImage: null
    }
  ];

  // Initialize data
  useEffect(() => {
    fetchContacts();
  }, []);

  // Filter and sort contacts
  useEffect(() => {
    filterAndSortContacts();
  }, [contacts, searchTerm, selectedCompany, selectedStatus, selectedDepartment, sortBy, sortOrder]);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      console.log('👥 Fetching contacts from backend...');
      const response = await api.get('/contacts.php');
      console.log('👥 Contacts API response:', response);

      let contactsData = [];
      if (response?.data) {
        if (Array.isArray(response.data)) {
          contactsData = response.data;
        } else if (response.data.data && Array.isArray(response.data.data)) {
          contactsData = response.data.data;
        }
      }

      // Transform backend data to match frontend structure
      const transformedContacts = contactsData.map(contact => ({
        id: contact.id,
        firstName: contact.english_first_name || contact.arabic_first_name || 'Unknown',
        lastName: contact.english_last_name || contact.arabic_last_name || '',
        email: contact.email || 'N/A',
        phone: contact.phone || 'N/A',
        mobile: contact.phone || 'N/A',
        company: `Company ${contact.company_id}`,
        jobTitle: contact.position_arabic || 'N/A',
        department: 'Sales',
        status: 'Active',
        address: 'N/A',
        city: 'N/A',
        country: 'Saudi Arabia',
        notes: '',
        source: 'Direct',
        birthday: '',
        tags: [contact.position_arabic || 'Contact'],
        createdDate: contact.created_at || new Date().toISOString().split('T')[0],
        lastContact: new Date().toISOString().split('T')[0],
        profileImage: null
      }));

      console.log('👥 Transformed contacts:', transformedContacts);
      setContacts(transformedContacts);
      calculateStats(transformedContacts);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (contactsList) => {
    const total = contactsList.length;
    const active = contactsList.filter(c => c.status === 'Active').length;
    const inactive = contactsList.filter(c => c.status === 'Inactive').length;
    const uniqueCompanies = [...new Set(contactsList.map(c => c.company))].length;
    const recent = contactsList.filter(c => {
      const lastContact = new Date(c.lastContact);
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      return lastContact >= thirtyDaysAgo;
    }).length;
    
    setStats({
      totalContacts: total,
      activeContacts: active,
      inactiveContacts: inactive,
      totalCompanies: uniqueCompanies,
      recentContacts: recent
    });
  };

  const filterAndSortContacts = () => {
    let filtered = [...contacts];
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(contact =>
        contact.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.jobTitle.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Filter by company
    if (selectedCompany !== 'all') {
      filtered = filtered.filter(contact => contact.company === selectedCompany);
    }
    
    // Filter by status
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(contact => contact.status === selectedStatus);
    }
    
    // Filter by department
    if (selectedDepartment !== 'all') {
      filtered = filtered.filter(contact => contact.department === selectedDepartment);
    }
    
    // Sort contacts
    filtered.sort((a, b) => {
      let aValue, bValue;
      
      if (sortBy === 'name') {
        aValue = `${a.firstName} ${a.lastName}`.toLowerCase();
        bValue = `${b.firstName} ${b.lastName}`.toLowerCase();
      } else if (sortBy === 'company') {
        aValue = a.company.toLowerCase();
        bValue = b.company.toLowerCase();
      } else {
        aValue = a[sortBy];
        bValue = b[sortBy];
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
    
    setFilteredContacts(filtered);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleCompanyChange = (company) => {
    setSelectedCompany(company);
    setCurrentPage(1);
  };

  const handleStatusChange = (status) => {
    setSelectedStatus(status);
    setCurrentPage(1);
  };

  const handleDepartmentChange = (department) => {
    setSelectedDepartment(department === 'All Departments' ? 'all' : department);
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

  const handleAddContact = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log('📝 Creating new contact:', newContact);

      const response = await contactService.createContact({
        arabic_first_name: newContact.firstName,
        arabic_last_name: newContact.lastName,
        english_first_name: newContact.firstName,
        english_last_name: newContact.lastName,
        email: newContact.email,
        phone: newContact.phone,
        mobile: newContact.mobile,
        company_id: 1, // Default company
        position_arabic: newContact.jobTitle || 'موظف',
        position: newContact.jobTitle,
        department: newContact.department,
        status: newContact.status,
        address: newContact.address,
        city: newContact.city,
        country: newContact.country,
        notes: newContact.notes,
        source: newContact.source,
        birthday: newContact.birthday,
        tags: newContact.tags
      });

      console.log('✅ Contact created:', response);

      if (response.success) {
        // Refresh contacts list
        await fetchContacts();
      }

      // Reset form
      setNewContact({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        mobile: '',
        company: '',
        jobTitle: '',
        department: 'Sales',
        status: 'Active',
        address: '',
        city: '',
        country: '',
        notes: '',
        source: 'Direct',
        birthday: '',
        tags: []
      });

      setShowAddModal(false);
    } catch (error) {
      console.error('❌ Error adding contact:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditContact = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log('✏️ Updating contact:', selectedContact);

      const response = await contactService.updateContact(selectedContact.id, {
        arabic_first_name: selectedContact.firstName,
        arabic_last_name: selectedContact.lastName,
        english_first_name: selectedContact.firstName,
        english_last_name: selectedContact.lastName,
        email: selectedContact.email,
        phone: selectedContact.phone,
        mobile: selectedContact.mobile,
        company_id: 1,
        position_arabic: selectedContact.jobTitle || 'موظف',
        position: selectedContact.jobTitle,
        department: selectedContact.department,
        status: selectedContact.status,
        address: selectedContact.address,
        city: selectedContact.city,
        country: selectedContact.country,
        notes: selectedContact.notes,
        source: selectedContact.source,
        birthday: selectedContact.birthday,
        tags: selectedContact.tags
      });

      console.log('✅ Contact updated:', response);

      if (response.success) {
        // Refresh contacts list
        await fetchContacts();
      }

      setShowEditModal(false);
      setSelectedContact(null);
    } catch (error) {
      console.error('❌ Error updating contact:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteContact = async () => {
    setLoading(true);

    try {
      console.log('🗑️ Deleting contact:', selectedContact.id);

      const response = await contactService.deleteContact(selectedContact.id);

      console.log('✅ Contact deleted:', response);

      if (response.success) {
        // Refresh contacts list
        await fetchContacts();
      }

      setShowDeleteModal(false);
      setSelectedContact(null);
      setSelectedContacts(selectedContacts.filter(id => id !== selectedContact.id));
    } catch (error) {
      console.error('❌ Error deleting contact:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMultiple = async () => {
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedContacts = contacts.filter(contact => !selectedContacts.includes(contact.id));
      setContacts(updatedContacts);
      calculateStats(updatedContacts);
      setSelectedContacts([]);
    } catch (error) {
      console.error('Error deleting contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSelectContact = (contactId) => {
    if (selectedContacts.includes(contactId)) {
      setSelectedContacts(selectedContacts.filter(id => id !== contactId));
    } else {
      setSelectedContacts([...selectedContacts, contactId]);
    }
  };

  const selectAllContacts = () => {
    if (selectedContacts.length === currentContacts.length) {
      setSelectedContacts([]);
    } else {
      setSelectedContacts(currentContacts.map(contact => contact.id));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewContact(prev => ({ ...prev, [name]: value }));
  };

  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setSelectedContact(prev => ({ ...prev, [name]: value }));
  };

  const addTag = (contact, tag) => {
    if (!contact.tags.includes(tag)) {
      return { ...contact, tags: [...contact.tags, tag] };
    }
    return contact;
  };

  const removeTag = (contact, tagToRemove) => {
    return { ...contact, tags: contact.tags.filter(tag => tag !== tagToRemove) };
  };

  // Get unique companies for filter
  const uniqueCompanies = ['All Companies', ...new Set(contacts.map(contact => contact.company))].filter(Boolean);

  // Pagination
  const indexOfLastContact = currentPage * contactsPerPage;
  const indexOfFirstContact = indexOfLastContact - contactsPerPage;
  const currentContacts = filteredContacts.slice(indexOfFirstContact, indexOfLastContact);
  const totalPages = Math.ceil(filteredContacts.length / contactsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const getStatusColor = (status) => {
    const statusObj = statusOptions.find(s => s.value === status);
    return statusObj ? statusObj.color : '#6b7280';
  };

  const getInitials = (firstName, lastName) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const exportContacts = () => {
    const data = filteredContacts.map(contact => ({
      'First Name': contact.firstName,
      'Last Name': contact.lastName,
      'Email': contact.email,
      'Phone': contact.phone,
      'Company': contact.company,
      'Job Title': contact.jobTitle,
      'Department': contact.department,
      'Status': contact.status,
      'Last Contact': contact.lastContact
    }));
    
    const csvContent = [
      Object.keys(data[0]).join(','),
      ...data.map(row => Object.values(row).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `contacts_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const sendBulkEmail = () => {
    const emailList = selectedContacts.map(id => {
      const contact = contacts.find(c => c.id === id);
      return contact?.email;
    }).filter(Boolean).join(';');
    
    window.location.href = `mailto:?bcc=${emailList}`;
  };

  // Icon components
  const SearchIcon = () => <span className="icon">🔍</span>;
  const PlusIcon = () => <span className="icon">➕</span>;
  const EditIcon = () => <span className="icon">✏️</span>;
  const DeleteIcon = () => <span className="icon">🗑️</span>;
  const ViewIcon = () => <span className="icon">👁️</span>;
  const DownloadIcon = () => <span className="icon">📥</span>;
  const EmailIcon = () => <span className="icon">✉️</span>;
  const PhoneIcon = () => <span className="icon">📞</span>;
  const BuildingIcon = () => <span className="icon">🏢</span>;
  const UserIcon = () => <span className="icon">👤</span>;
  const UsersIcon = () => <span className="icon">👥</span>;
  const CalendarIcon = () => <span className="icon">📅</span>;
  const LocationIcon = () => <span className="icon">📍</span>;
  const TagIcon = () => <span className="icon">🏷️</span>;
  const CheckIcon = () => <span className="icon">✅</span>;
  const FilterIcon = () => <span className="icon">⚙️</span>;
  const ChevronLeftIcon = () => <span className="icon">◀️</span>;
  const ChevronRightIcon = () => <span className="icon">▶️</span>;

  return (
    <Layout>
      <div className="contacts-container">
        {/* Header */}
        <div className="contacts-header">
          <div className="header-left">
            <h1>Contacts</h1>
            <p className="header-subtitle">Manage your business contacts and relationships</p>
          </div>
          <div className="header-right">
            {selectedContacts.length > 0 && (
              <div className="bulk-actions">
                <button className="btn btn-outline" onClick={sendBulkEmail}>
                  <EmailIcon /> Email ({selectedContacts.length})
                </button>
                <button className="btn btn-danger" onClick={handleDeleteMultiple}>
                  <DeleteIcon /> Delete ({selectedContacts.length})
                </button>
              </div>
            )}
            <button className="btn btn-outline" onClick={exportContacts}>
              <DownloadIcon /> Export
            </button>
            <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
              <PlusIcon /> Add Contact
            </button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <UsersIcon />
            </div>
            <div className="stat-content">
              <h3>{stats.totalContacts}</h3>
              <p>Total Contacts</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <UserIcon />
            </div>
            <div className="stat-content">
              <h3>{stats.activeContacts}</h3>
              <p>Active Contacts</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <BuildingIcon />
            </div>
            <div className="stat-content">
              <h3>{stats.totalCompanies}</h3>
              <p>Companies</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <CalendarIcon />
            </div>
            <div className="stat-content">
              <h3>{stats.recentContacts}</h3>
              <p>Recent (30 days)</p>
            </div>
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="contacts-controls">
          <div className="search-box">
            <SearchIcon />
            <input
              type="text"
              placeholder="Search contacts by name, email, company..."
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
                value={selectedCompany}
                onChange={(e) => handleCompanyChange(e.target.value)}
              >
                {uniqueCompanies.map(company => (
                  <option key={company} value={company === 'All Companies' ? 'all' : company}>
                    {company}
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
                value={selectedDepartment}
                onChange={(e) => handleDepartmentChange(e.target.value)}
              >
                {departments.map(dept => (
                  <option key={dept} value={dept === 'All Departments' ? 'all' : dept}>
                    {dept}
                  </option>
                ))}
              </select>
              
              <select 
                className="filter-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Sort by Name</option>
                <option value="company">Sort by Company</option>
                <option value="createdDate">Sort by Date Added</option>
                <option value="lastContact">Sort by Last Contact</option>
              </select>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && !contacts.length && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading contacts...</p>
          </div>
        )}

        {/* Contacts Grid/List */}
        {!loading && (
          <>
            {viewMode === 'grid' ? (
              <div className="contacts-grid">
                {currentContacts.map(contact => (
                  <div key={contact.id} className="contact-card">
                    <div className="contact-card-header">
                      <div className="contact-select">
                        <input
                          type="checkbox"
                          checked={selectedContacts.includes(contact.id)}
                          onChange={() => toggleSelectContact(contact.id)}
                        />
                      </div>
                      <div className="contact-avatar">
                        {getInitials(contact.firstName, contact.lastName)}
                      </div>
                      <div className="contact-title">
                        <h3>{contact.firstName} {contact.lastName}</h3>
                        <span 
                          className="contact-status"
                          style={{ backgroundColor: getStatusColor(contact.status) }}
                        >
                          {contact.status}
                        </span>
                      </div>
                    </div>
                    
                    <div className="contact-card-body">
                      <div className="contact-info">
                        <div className="info-item">
                          <BuildingIcon />
                          <span>{contact.company}</span>
                        </div>
                        <div className="info-item">
                          <UserIcon />
                          <span>{contact.jobTitle}</span>
                        </div>
                        <div className="info-item">
                          <EmailIcon />
                          <span>{contact.email}</span>
                        </div>
                        <div className="info-item">
                          <PhoneIcon />
                          <span>{contact.phone}</span>
                        </div>
                        <div className="info-item">
                          <LocationIcon />
                          <span>{contact.city}, {contact.country}</span>
                        </div>
                      </div>
                      
                      <div className="contact-tags">
                        <TagIcon />
                        {contact.tags.map(tag => (
                          <span key={tag} className="tag">{tag}</span>
                        ))}
                      </div>
                      
                      <div className="contact-notes">
                        <p>{contact.notes || 'No notes available'}</p>
                      </div>
                      
                      <div className="contact-meta">
                        <div className="meta-item">
                          <span className="meta-label">Last Contact:</span>
                          <span className="meta-value">{formatDate(contact.lastContact)}</span>
                        </div>
                        <div className="meta-item">
                          <span className="meta-label">Department:</span>
                          <span className="meta-value">{contact.department}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="contact-card-footer">
                      <button 
                        className="btn-icon"
                        onClick={() => {
                          setSelectedContact(contact);
                          setShowViewModal(true);
                        }}
                      >
                        <ViewIcon /> View
                      </button>
                      <button 
                        className="btn-icon"
                        onClick={() => {
                          setSelectedContact(contact);
                          setShowEditModal(true);
                        }}
                      >
                        <EditIcon /> Edit
                      </button>
                      <button 
                        className="btn-icon danger"
                        onClick={() => {
                          setSelectedContact(contact);
                          setShowDeleteModal(true);
                        }}
                      >
                        <DeleteIcon /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="contacts-table-container">
                <table className="contacts-table">
                  <thead>
                    <tr>
                      <th>
                        <input
                          type="checkbox"
                          checked={selectedContacts.length === currentContacts.length && currentContacts.length > 0}
                          onChange={selectAllContacts}
                        />
                      </th>
                      <th onClick={() => handleSort('name')}>
                        Contact Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
                      </th>
                      <th onClick={() => handleSort('company')}>
                        Company {sortBy === 'company' && (sortOrder === 'asc' ? '↑' : '↓')}
                      </th>
                      <th>Job Title</th>
                      <th>Department</th>
                      <th>Contact Info</th>
                      <th>Status</th>
                      <th>Last Contact</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentContacts.map(contact => (
                      <tr key={contact.id}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selectedContacts.includes(contact.id)}
                            onChange={() => toggleSelectContact(contact.id)}
                          />
                        </td>
                        <td>
                          <div className="contact-cell">
                            <div className="contact-avatar-small">
                              {getInitials(contact.firstName, contact.lastName)}
                            </div>
                            <div>
                              <div className="contact-name">{contact.firstName} {contact.lastName}</div>
                              <div className="contact-email">{contact.email}</div>
                            </div>
                          </div>
                        </td>
                        <td>{contact.company}</td>
                        <td>{contact.jobTitle}</td>
                        <td>
                          <span className="department-badge">{contact.department}</span>
                        </td>
                        <td>
                          <div className="contact-info-cell">
                            <div><PhoneIcon /> {contact.phone}</div>
                            <div><EmailIcon /> {contact.email}</div>
                          </div>
                        </td>
                        <td>
                          <span 
                            className="status-badge"
                            style={{ backgroundColor: getStatusColor(contact.status) }}
                          >
                            {contact.status}
                          </span>
                        </td>
                        <td>{formatDate(contact.lastContact)}</td>
                        <td>
                          <div className="action-buttons">
                            <button 
                              className="btn-icon-sm"
                              onClick={() => {
                                setSelectedContact(contact);
                                setShowViewModal(true);
                              }}
                            >
                              <ViewIcon />
                            </button>
                            <button 
                              className="btn-icon-sm"
                              onClick={() => {
                                setSelectedContact(contact);
                                setShowEditModal(true);
                              }}
                            >
                              <EditIcon />
                            </button>
                            <button 
                              className="btn-icon-sm danger"
                              onClick={() => {
                                setSelectedContact(contact);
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
            {filteredContacts.length > contactsPerPage && (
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
            {filteredContacts.length === 0 && !loading && (
              <div className="empty-state">
                <div className="empty-icon">
                  <UsersIcon />
                </div>
                <h3>No contacts found</h3>
                <p>Try adjusting your search or filters</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCompany('all');
                    setSelectedStatus('all');
                    setSelectedDepartment('all');
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </>
        )}

        {/* Add Contact Modal */}
        {showAddModal && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h2>Add New Contact</h2>
                <button className="modal-close" onClick={() => setShowAddModal(false)}>×</button>
              </div>
              
              <form onSubmit={handleAddContact}>
                <div className="modal-body">
                  <div className="form-row">
                    <div className="form-group">
                      <label>First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={newContact.firstName}
                        onChange={handleInputChange}
                        required
                        placeholder="John"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={newContact.lastName}
                        onChange={handleInputChange}
                        required
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={newContact.email}
                        onChange={handleInputChange}
                        required
                        placeholder="john.doe@company.com"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={newContact.phone}
                        onChange={handleInputChange}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>Mobile</label>
                      <input
                        type="tel"
                        name="mobile"
                        value={newContact.mobile}
                        onChange={handleInputChange}
                        placeholder="+1 (555) 987-6543"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Company</label>
                      <input
                        type="text"
                        name="company"
                        value={newContact.company}
                        onChange={handleInputChange}
                        placeholder="Company Name"
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>Job Title</label>
                      <input
                        type="text"
                        name="jobTitle"
                        value={newContact.jobTitle}
                        onChange={handleInputChange}
                        placeholder="e.g., Sales Manager"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Department</label>
                      <select
                        name="department"
                        value={newContact.department}
                        onChange={handleInputChange}
                      >
                        {departments.filter(d => d !== 'All Departments').map(dept => (
                          <option key={dept} value={dept}>{dept}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>Status</label>
                      <select
                        name="status"
                        value={newContact.status}
                        onChange={handleInputChange}
                      >
                        {statusOptions.filter(s => s.value !== 'all').map(status => (
                          <option key={status.value} value={status.value}>{status.label}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="form-group">
                      <label>Source</label>
                      <select
                        name="source"
                        value={newContact.source}
                        onChange={handleInputChange}
                      >
                        {sourceOptions.map(source => (
                          <option key={source} value={source}>{source}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>Birthday</label>
                      <input
                        type="date"
                        name="birthday"
                        value={newContact.birthday}
                        onChange={handleInputChange}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Country</label>
                      <input
                        type="text"
                        name="country"
                        value={newContact.country}
                        onChange={handleInputChange}
                        placeholder="Country"
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group full-width">
                      <label>Address</label>
                      <input
                        type="text"
                        name="address"
                        value={newContact.address}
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
                        value={newContact.city}
                        onChange={handleInputChange}
                        placeholder="City"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Tags (comma separated)</label>
                      <input
                        type="text"
                        name="tagsInput"
                        placeholder="e.g., Decision Maker, VIP, Enterprise"
                        onChange={(e) => {
                          const tags = e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag);
                          setNewContact(prev => ({ ...prev, tags }));
                        }}
                      />
                    </div>
                  </div>
                  
                  <div className="form-group full-width">
                    <label>Notes</label>
                    <textarea
                      name="notes"
                      value={newContact.notes}
                      onChange={handleInputChange}
                      placeholder="Additional notes about this contact..."
                      rows="3"
                    />
                  </div>
                </div>
                
                <div className="modal-footer">
                  <button type="button" className="btn btn-outline" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Adding...' : 'Add Contact'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* View Contact Modal */}
        {showViewModal && selectedContact && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h2>Contact Details</h2>
                <button className="modal-close" onClick={() => setShowViewModal(false)}>×</button>
              </div>
              
              <div className="modal-body view-contact">
                <div className="contact-view-header">
                  <div className="contact-view-avatar">
                    {getInitials(selectedContact.firstName, selectedContact.lastName)}
                  </div>
                  <div className="contact-view-info">
                    <h3>{selectedContact.firstName} {selectedContact.lastName}</h3>
                    <p className="contact-view-company">{selectedContact.company}</p>
                    <p className="contact-view-title">{selectedContact.jobTitle}</p>
                    <span 
                      className="contact-view-status"
                      style={{ backgroundColor: getStatusColor(selectedContact.status) }}
                    >
                      {selectedContact.status}
                    </span>
                  </div>
                </div>
                
                <div className="contact-view-details">
                  <div className="detail-section">
                    <h4>Contact Information</h4>
                    <div className="detail-row">
                      <span className="detail-label">Email:</span>
                      <span className="detail-value">{selectedContact.email}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Phone:</span>
                      <span className="detail-value">{selectedContact.phone}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Mobile:</span>
                      <span className="detail-value">{selectedContact.mobile || 'N/A'}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Department:</span>
                      <span className="detail-value">{selectedContact.department}</span>
                    </div>
                  </div>
                  
                  <div className="detail-section">
                    <h4>Location</h4>
                    <div className="detail-row">
                      <span className="detail-label">Address:</span>
                      <span className="detail-value">{selectedContact.address || 'N/A'}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">City:</span>
                      <span className="detail-value">{selectedContact.city || 'N/A'}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Country:</span>
                      <span className="detail-value">{selectedContact.country || 'N/A'}</span>
                    </div>
                  </div>
                  
                  <div className="detail-section">
                    <h4>Additional Information</h4>
                    <div className="detail-row">
                      <span className="detail-label">Source:</span>
                      <span className="detail-value">{selectedContact.source}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Birthday:</span>
                      <span className="detail-value">{selectedContact.birthday ? formatDate(selectedContact.birthday) : 'N/A'}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Created:</span>
                      <span className="detail-value">{formatDate(selectedContact.createdDate)}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Last Contact:</span>
                      <span className="detail-value">{formatDate(selectedContact.lastContact)}</span>
                    </div>
                  </div>
                  
                  <div className="detail-section">
                    <h4>Tags</h4>
                    <div className="contact-view-tags">
                      {selectedContact.tags.length > 0 ? (
                        selectedContact.tags.map(tag => (
                          <span key={tag} className="tag">{tag}</span>
                        ))
                      ) : (
                        <span className="no-tags">No tags</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="detail-section">
                    <h4>Notes</h4>
                    <div className="contact-view-notes">
                      {selectedContact.notes || 'No notes available'}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-outline"
                  onClick={() => {
                    setShowViewModal(false);
                    setSelectedContact(selectedContact);
                    setShowEditModal(true);
                  }}
                >
                  Edit Contact
                </button>
                <button 
                  type="button" 
                  className="btn btn-primary"
                  onClick={() => {
                    // Send email action
                    window.location.href = `mailto:${selectedContact.email}`;
                  }}
                >
                  Send Email
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Edit Contact Modal */}
        {showEditModal && selectedContact && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h2>Edit Contact</h2>
                <button className="modal-close" onClick={() => setShowEditModal(false)}>×</button>
              </div>

              <form onSubmit={handleEditContact}>
                <div className="modal-body">
                  <div className="form-row">
                    <div className="form-group">
                      <label>First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={selectedContact.firstName}
                        onChange={handleEditInputChange}
                        required
                        placeholder="John"
                      />
                    </div>

                    <div className="form-group">
                      <label>Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={selectedContact.lastName}
                        onChange={handleEditInputChange}
                        required
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={selectedContact.email}
                        onChange={handleEditInputChange}
                        required
                        placeholder="john.doe@company.com"
                      />
                    </div>

                    <div className="form-group">
                      <label>Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={selectedContact.phone}
                        onChange={handleEditInputChange}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Mobile</label>
                      <input
                        type="tel"
                        name="mobile"
                        value={selectedContact.mobile || ''}
                        onChange={handleEditInputChange}
                        placeholder="+1 (555) 987-6543"
                      />
                    </div>

                    <div className="form-group">
                      <label>Company</label>
                      <input
                        type="text"
                        name="company"
                        value={selectedContact.company || ''}
                        onChange={handleEditInputChange}
                        placeholder="Company Name"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Job Title</label>
                      <input
                        type="text"
                        name="jobTitle"
                        value={selectedContact.jobTitle || ''}
                        onChange={handleEditInputChange}
                        placeholder="e.g., Sales Manager"
                      />
                    </div>

                    <div className="form-group">
                      <label>Department</label>
                      <select
                        name="department"
                        value={selectedContact.department || 'Sales'}
                        onChange={handleEditInputChange}
                      >
                        {departments.filter(d => d !== 'All Departments').map(dept => (
                          <option key={dept} value={dept}>{dept}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Status</label>
                      <select
                        name="status"
                        value={selectedContact.status || 'Active'}
                        onChange={handleEditInputChange}
                      >
                        {statusOptions.filter(s => s.value !== 'all').map(status => (
                          <option key={status.value} value={status.value}>{status.label}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Source</label>
                      <select
                        name="source"
                        value={selectedContact.source || 'Direct'}
                        onChange={handleEditInputChange}
                      >
                        {sourceOptions.map(source => (
                          <option key={source} value={source}>{source}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Birthday</label>
                      <input
                        type="date"
                        name="birthday"
                        value={selectedContact.birthday || ''}
                        onChange={handleEditInputChange}
                      />
                    </div>

                    <div className="form-group">
                      <label>Country</label>
                      <input
                        type="text"
                        name="country"
                        value={selectedContact.country || ''}
                        onChange={handleEditInputChange}
                        placeholder="Country"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group full-width">
                      <label>Address</label>
                      <input
                        type="text"
                        name="address"
                        value={selectedContact.address || ''}
                        onChange={handleEditInputChange}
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
                        value={selectedContact.city || ''}
                        onChange={handleEditInputChange}
                        placeholder="City"
                      />
                    </div>

                    <div className="form-group">
                      <label>Tags (comma separated)</label>
                      <input
                        type="text"
                        name="tagsInput"
                        value={(selectedContact.tags || []).join(', ')}
                        placeholder="e.g., Decision Maker, VIP, Enterprise"
                        onChange={(e) => {
                          const tags = e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag);
                          setSelectedContact(prev => ({ ...prev, tags }));
                        }}
                      />
                    </div>
                  </div>

                  <div className="form-group full-width">
                    <label>Notes</label>
                    <textarea
                      name="notes"
                      value={selectedContact.notes || ''}
                      onChange={handleEditInputChange}
                      placeholder="Additional notes about this contact..."
                      rows="3"
                    />
                  </div>
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn btn-outline" onClick={() => setShowEditModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Updating...' : 'Update Contact'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && selectedContact && (
          <div className="modal-overlay">
            <div className="modal modal-sm">
              <div className="modal-header">
                <h2>Delete Contact</h2>
                <button className="modal-close" onClick={() => setShowDeleteModal(false)}>×</button>
              </div>
              
              <div className="modal-body">
                <div className="delete-warning">
                  <div className="warning-icon">⚠️</div>
                  <h3>Are you sure?</h3>
                  <p>You are about to delete <strong>{selectedContact.firstName} {selectedContact.lastName}</strong>. This action cannot be undone.</p>
                </div>
              </div>
              
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setShowDeleteModal(false)}>
                  Cancel
                </button>
                <button type="button" className="btn btn-danger" onClick={handleDeleteContact} disabled={loading}>
                  {loading ? 'Deleting...' : 'Delete Contact'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Contacts;