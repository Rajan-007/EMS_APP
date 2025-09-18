import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  Download, 
  Edit,
  Trash2,
  Eye,
  Mail,
  Phone,
  Calendar,
  Building2,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { FileUpload } from '../components/ui';

// PDF download button only (per user request)
const ViewPdfButton = ({ source, className = '', children }) => {
  const download = () => {
    try {
      if (!source || typeof source !== 'string') return;
      if (source.startsWith('data:application/pdf')) {
        const a = document.createElement('a');
        a.href = source;
        a.download = 'certificate.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        return;
      }
      const base64 = source.includes(',') ? source.split(',')[1] : source;
      const clean = base64.replace(/\s+/g, '');
      const byteCharacters = atob(clean);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) byteNumbers[i] = byteCharacters.charCodeAt(i);
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'certificate.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch (_) {}
  };
  return (
    <button type="button" onClick={download} className={className}>
      {children || 'Download PDF'}
    </button>
  );
};

const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingEmployeeId, setEditingEmployeeId] = useState(null);
  const [editSubmitting, setEditSubmitting] = useState(false);
  const [editTab, setEditTab] = useState('basic'); // basic | sponsorship | personal | passport | addresses | work | migrant | other
  const [editForm, setEditForm] = useState({
    employeeId: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    position: '',
    department: '',
    dateHired: '',
    salary: '',
    status: 'active',
    employmentType: 'full-time',
    profilePicture: '',
    sponsorship: {
      sponsorLicenceNumber: '',
      sponsorName: '',
      certificateNumber: '',
      certificateStatus: '',
      currentCertificateStatusDate: '',
      dateAssigned: '',
      expiryDate: '',
      sponsorshipWithdrawn: false,
      sponsorNote: '',
      migrantApplicationStatus: '',
      certificateData: ''
    },
    familyName: '',
    givenName: '',
    nationality: '',
    placeOfBirth: '',
    dateOfBirth: '',
    gender: '',
    countryOfResidence: '',
    ukIdCardNumber: '',
    passport: {
      passportNumber: '',
      issueDate: '',
      expiryDate: '',
      placeOfIssue: '',
      imageData: ''
    },
    currentAddress: {
      address: '',
      city: '',
      postcode: '',
      country: ''
    },
    mainAddress: {
      address: '',
      city: '',
      postcode: ''
    },
    workDates: {
      start: '',
      end: ''
    },
    reenterNeeded: false,
    totalWeeklyHours: '',
    migrantsEmployment: {
      jobTitle: '',
      jobType: '',
      jobDescription: '',
      newEntrant: false,
      grossSalary: ''
    },
    migrantMaintenance: false,
    academicTechnologyRequired: false,
    payeReferenceSupplied: false,
    referenceNumber: '',
    phdRequired: false
  });
  const [openSections, setOpenSections] = useState({
    basic: true,
    sponsorship: false,
    personal: false,
    passport: false,
    addresses: false,
    work: false,
    migrant: false,
    other: false
  });
  const [form, setForm] = useState({
    employeeId: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    position: '',
    department: '',
    dateHired: '',
    salary: '',
    status: 'active',
    employmentType: 'full-time',
    profilePicture: '',
    // New fields
    sponsorship: {
      sponsorLicenceNumber: '',
      sponsorName: '',
      certificateNumber: '',
      certificateStatus: '',
      currentCertificateStatusDate: '',
      dateAssigned: '',
      expiryDate: '',
      sponsorshipWithdrawn: false,
      sponsorNote: '',
      migrantApplicationStatus: '',
      certificateData: ''
    },
    familyName: '',
    givenName: '',
    nationality: '',
    placeOfBirth: '',
    dateOfBirth: '',
    gender: '',
    countryOfResidence: '',
    ukIdCardNumber: '',
    passport: {
      passportNumber: '',
      issueDate: '',
      expiryDate: '',
      placeOfIssue: '',
      imageData: ''
    },
    currentAddress: {
      address: '',
      city: '',
      postcode: '',
      country: ''
    },
    mainAddress: {
      address: '',
      city: '',
      postcode: ''
    },
    workDates: {
      start: '',
      end: ''
    },
    reenterNeeded: false,
    totalWeeklyHours: '',
    migrantsEmployment: {
      jobTitle: '',
      jobType: '',
      jobDescription: '',
      newEntrant: false,
      grossSalary: ''
    },
    migrantMaintenance: false,
    academicTechnologyRequired: false,
    payeReferenceSupplied: false,
    referenceNumber: '',
    phdRequired: false
  });

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const res = await api.get('/employees', { params: { limit: 100 } });
      const list = res.data?.data?.employees || [];
      setEmployees(list);
      setFilteredEmployees(list);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to load employees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    let filtered = employees;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(employee =>
        employee.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.position.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(employee => employee.status === filterStatus);
    }

    // Apply department filter
    if (filterDepartment !== 'all') {
      filtered = filtered.filter(employee => employee.department === filterDepartment);
    }

    setFilteredEmployees(filtered);
  }, [employees, searchTerm, filterStatus, filterDepartment]);

  const departments = [...new Set(employees.map(emp => emp.department))];

  const getStatusBadge = (status) => {
    const statusClasses = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-yellow-100 text-yellow-800',
      terminated: 'bg-red-100 text-red-800'
    };

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClasses[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const handleDelete = async (employeeId) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;
    try {
      await api.delete(`/employees/${employeeId}`);
      setEmployees(prev => prev.filter(emp => (emp._id || emp.id) !== employeeId));
      setFilteredEmployees(prev => prev.filter(emp => (emp._id || emp.id) !== employeeId));
      toast.success('Employee deleted successfully');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to delete employee');
    }
  };

  const openEdit = async (employee) => {
    try {
      setEditingEmployeeId(employee._id || employee.id);
      setShowEditModal(true);
      // fetch latest details
      const res = await api.get(`/employees/${employee._id || employee.id}`);
      const data = res.data?.data || {};
      // map to editForm with safe defaults
      setEditForm({
        employeeId: data.employeeId || '',
        firstName: data.firstName || '',
        lastName: data.lastName || '',
        email: data.email || '',
        phone: data.phone || '',
        position: data.position || '',
        department: data.department || '',
        dateHired: data.dateHired ? String(data.dateHired).substring(0,10) : '',
        salary: data.salary ?? '',
        status: data.status || 'active',
        employmentType: data.employmentType || 'full-time',
        profilePicture: data.profilePicture || '',
        sponsorship: {
          sponsorLicenceNumber: data.sponsorship?.sponsorLicenceNumber || '',
          sponsorName: data.sponsorship?.sponsorName || '',
          certificateNumber: data.sponsorship?.certificateNumber || '',
          certificateStatus: data.sponsorship?.certificateStatus || '',
          currentCertificateStatusDate: data.sponsorship?.currentCertificateStatusDate ? String(data.sponsorship.currentCertificateStatusDate).substring(0,10) : '',
          dateAssigned: data.sponsorship?.dateAssigned ? String(data.sponsorship.dateAssigned).substring(0,10) : '',
          expiryDate: data.sponsorship?.expiryDate ? String(data.sponsorship.expiryDate).substring(0,10) : '',
          sponsorshipWithdrawn: !!data.sponsorship?.sponsorshipWithdrawn,
          sponsorNote: data.sponsorship?.sponsorNote || '',
          migrantApplicationStatus: data.sponsorship?.migrantApplicationStatus || '',
          certificateData: data.sponsorship?.certificateData || ''
        },
        familyName: data.familyName || '',
        givenName: data.givenName || '',
        nationality: data.nationality || '',
        placeOfBirth: data.placeOfBirth || '',
        dateOfBirth: data.dateOfBirth ? String(data.dateOfBirth).substring(0,10) : '',
        gender: data.gender || '',
        countryOfResidence: data.countryOfResidence || '',
        ukIdCardNumber: data.ukIdCardNumber || '',
        passport: {
          passportNumber: data.passport?.passportNumber || '',
          issueDate: data.passport?.issueDate ? String(data.passport.issueDate).substring(0,10) : '',
          expiryDate: data.passport?.expiryDate ? String(data.passport.expiryDate).substring(0,10) : '',
          placeOfIssue: data.passport?.placeOfIssue || '',
          imageData: data.passport?.imageData || ''
        },
        currentAddress: {
          address: data.currentAddress?.address || '',
          city: data.currentAddress?.city || '',
          postcode: data.currentAddress?.postcode || '',
          country: data.currentAddress?.country || ''
        },
        mainAddress: {
          address: data.mainAddress?.address || '',
          city: data.mainAddress?.city || '',
          postcode: data.mainAddress?.postcode || ''
        },
        workDates: {
          start: data.workDates?.start ? String(data.workDates.start).substring(0,10) : '',
          end: data.workDates?.end ? String(data.workDates.end).substring(0,10) : ''
        },
        reenterNeeded: !!data.reenterNeeded,
        totalWeeklyHours: data.totalWeeklyHours ?? '',
        migrantsEmployment: {
          jobTitle: data.migrantsEmployment?.jobTitle || '',
          jobType: data.migrantsEmployment?.jobType || '',
          jobDescription: data.migrantsEmployment?.jobDescription || '',
          newEntrant: !!data.migrantsEmployment?.newEntrant,
          grossSalary: data.migrantsEmployment?.grossSalary ?? ''
        },
        migrantMaintenance: !!data.migrantMaintenance,
        academicTechnologyRequired: !!data.academicTechnologyRequired,
        payeReferenceSupplied: !!data.payeReferenceSupplied,
        referenceNumber: data.referenceNumber || '',
        phdRequired: !!data.phdRequired
      });
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to open edit');
      setShowEditModal(false);
    }
  };

  const handleEditChange = (e) => {
    const { name, value, type, checked } = e.target;
    const parsedValue = type === 'checkbox' ? checked : value;
    setEditForm(prev => {
      const keys = name.split('.');
      if (keys.length === 1) {
        const numericFields = new Set(['salary', 'totalWeeklyHours', 'migrantsEmployment.grossSalary']);
        if (numericFields.has(name)) {
          return { ...prev, [name]: parsedValue === '' ? '' : Number(parsedValue) };
        }
        return { ...prev, [name]: parsedValue };
      }
      const newForm = { ...prev };
      let cursor = newForm;
      for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        cursor[key] = { ...cursor[key] };
        cursor = cursor[key];
      }
      const finalKey = keys[keys.length - 1];
      const fullPath = name;
      const numericNested = new Set(['migrantsEmployment.grossSalary', 'totalWeeklyHours']);
      cursor[finalKey] = numericNested.has(fullPath)
        ? (parsedValue === '' ? '' : Number(parsedValue))
        : parsedValue;
      return newForm;
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editingEmployeeId) return;
    setEditSubmitting(true);
    try {
      await api.put(`/employees/${editingEmployeeId}`, editForm);
      toast.success('Employee updated');
      setShowEditModal(false);
      // update in-place list
      setEmployees(prev => prev.map(emp => (emp._id === editingEmployeeId || emp.id === editingEmployeeId)
        ? { ...emp, ...editForm }
        : emp));
      setFilteredEmployees(prev => prev.map(emp => (emp._id === editingEmployeeId || emp.id === editingEmployeeId)
        ? { ...emp, ...editForm }
        : emp));
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to update employee');
    } finally {
      setEditSubmitting(false);
    }
  };

  const handleView = async (employeeId) => {
    try {
      setSelectedEmployee(null);
      setShowViewModal(true);
      const res = await api.get(`/employees/${employeeId}`);
      setSelectedEmployee(res.data?.data || null);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to fetch employee');
      setShowViewModal(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    const parsedValue = type === 'checkbox' ? checked : value;

    // Helper to update nested keys like 'passport.issueDate'
    setForm(prev => {
      const keys = name.split('.');
      if (keys.length === 1) {
        // Convert numeric fields explicitly
        const numericFields = new Set(['salary', 'totalWeeklyHours', 'migrantsEmployment.grossSalary']);
        if (numericFields.has(name)) {
          return { ...prev, [name]: parsedValue === '' ? '' : Number(parsedValue) };
        }
        return { ...prev, [name]: parsedValue };
      }
      const newForm = { ...prev };
      let cursor = newForm;
      for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        cursor[key] = { ...cursor[key] };
        cursor = cursor[key];
      }
      const finalKey = keys[keys.length - 1];
      // Numeric nested fields
      const fullPath = name;
      const numericNested = new Set(['migrantsEmployment.grossSalary', 'totalWeeklyHours']);
      cursor[finalKey] = numericNested.has(fullPath)
        ? (parsedValue === '' ? '' : Number(parsedValue))
        : parsedValue;
      return newForm;
    });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = { ...form };
      if (!payload.employeeId || !payload.firstName || !payload.lastName) {
        toast.error('Employee ID, First name and Last name are required');
        setSubmitting(false);
        return;
      }
      const res = await api.post('/employees', payload);
      toast.success(res.data?.message || 'Employee created');
      setShowAddModal(false);
      setForm({
        employeeId: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        position: '',
        department: '',
        dateHired: '',
        salary: '',
        status: 'active',
        employmentType: 'full-time',
        profilePicture: '',
    sponsorship: {
          sponsorLicenceNumber: '',
          sponsorName: '',
          certificateNumber: '',
          certificateStatus: '',
          currentCertificateStatusDate: '',
          dateAssigned: '',
          expiryDate: '',
          sponsorshipWithdrawn: false,
          sponsorNote: '',
      migrantApplicationStatus: '',
          certificateData: ''
        },
        familyName: '',
        givenName: '',
        nationality: '',
        placeOfBirth: '',
        dateOfBirth: '',
        gender: '',
        countryOfResidence: '',
        ukIdCardNumber: '',
        passport: {
          passportNumber: '',
          issueDate: '',
          expiryDate: '',
          placeOfIssue: ''
        },
        currentAddress: {
          address: '',
          city: '',
          postcode: '',
          country: ''
        },
        mainAddress: {
          address: '',
          city: '',
          postcode: ''
        },
        workDates: {
          start: '',
          end: ''
        },
        reenterNeeded: false,
        totalWeeklyHours: '',
        migrantsEmployment: {
          jobTitle: '',
          jobType: '',
          jobDescription: '',
          newEntrant: false,
          grossSalary: ''
        },
        migrantMaintenance: false,
        academicTechnologyRequired: false,
        payeReferenceSupplied: false,
        referenceNumber: '',
        phdRequired: false
      });
      // Refresh list
      fetchEmployees();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to create employee');
    } finally {
      setSubmitting(false);
    }
  };

  const exportToCSV = () => {
    const csvContent = [
      ['Employee ID', 'Name', 'Email', 'Department', 'Position', 'Status', 'Date Hired'],
      ...filteredEmployees.map(emp => [
        emp.employeeId,
        `${emp.firstName} ${emp.lastName}`,
        emp.email,
        emp.department,
        emp.position,
        emp.status,
        emp.dateHired
      ])
    ]
      .map(row => row.join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'employees.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // legacy file upload handler removed; using FileUpload component APIs instead

  // Collapsible section header
  const SectionHeader = ({ id, title }) => (
    <button
      type="button"
      onClick={() => setOpenSections(prev => ({ ...prev, [id]: !prev[id] }))}
      className="w-full flex items-center justify-between py-2 px-3 border rounded-md bg-gray-50 hover:bg-gray-100"
    >
      <span className="text-sm font-medium text-gray-900">{title}</span>
      {openSections[id] ? <ChevronDown className="h-4 w-4 text-gray-500" /> : <ChevronRight className="h-4 w-4 text-gray-500" />}
    </button>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center gap-3">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-primary-600 mr-3" />
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Employee Management</h1>
                <p className="text-gray-600 text-sm sm:text-base">Manage your organization's workforce</p>
              </div>
            </div>
            <div className="flex space-x-2 sm:space-x-3">
              <button
                onClick={exportToCSV}
                className="btn btn-secondary btn-sm sm:btn-md flex items-center"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </button>
              <button
                onClick={() => setShowAddModal(true)}
                className="btn btn-primary btn-sm sm:btn-md flex items-center"
              >
                <UserPlus className="h-4 w-4 mr-2" />
                Add Employee
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="card p-4 sm:p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 sm:gap-4">
            <div className="relative">
              <Search className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="terminated">Terminated</option>
            </select>

            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="input"
            >
              <option value="all">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>

            <div className="flex items-center text-sm text-gray-600">
              <Filter className="h-4 w-4 mr-1" />
              {filteredEmployees.length} of {employees.length} employees
            </div>
          </div>
        </div>

        {/* Employee List */}
        <div className="card">
          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Employee
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date Hired
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredEmployees.map((employee) => (
                  <tr key={employee._id || employee.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full overflow-hidden bg-primary-100 flex items-center justify-center">
                          {employee.profilePicture ? (
                            <img src={employee.profilePicture} alt="Avatar" className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-primary-600 font-medium text-sm">
                              {employee.firstName.charAt(0)}{employee.lastName.charAt(0)}
                            </span>
                          )}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {employee.firstName} {employee.lastName}
                          </div>
                          <div className="text-sm text-gray-500">
                             {employee.employeeId}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 flex items-center">
                        <Mail className="h-4 w-4 mr-1 text-gray-400" />
                        {employee.email}
                      </div>
                      <div className="text-sm text-gray-500 flex items-center">
                        <Phone className="h-4 w-4 mr-1 text-gray-400" />
                        {employee.phone}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 flex items-center">
                        <Building2 className="h-4 w-4 mr-1 text-gray-400" />
                         {employee.department}
                      </div>
                      <div className="text-sm text-gray-500">
                        {employee.position}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(employee.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 flex items-center">
                        <Calendar className="h-4 w-4 mr-1 text-gray-400" />
                         {employee.dateHired ? new Date(employee.dateHired).toLocaleDateString() : '-'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button 
                          onClick={() => handleView(employee._id || employee.id)}
                          className="text-primary-600 hover:text-primary-900"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="text-blue-600 hover:text-blue-900" onClick={() => openEdit(employee)}>
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(employee._id || employee.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Mobile cards */}
          <div className="md:hidden divide-y divide-gray-100">
            {filteredEmployees.map((employee) => (
              <div key={employee._id || employee.id} className="p-4 flex items-start justify-between">
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-primary-100 flex items-center justify-center mr-3">
                    {employee.profilePicture ? (
                      <img src={employee.profilePicture} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-primary-600 font-medium text-sm">
                        {employee.firstName.charAt(0)}{employee.lastName.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {employee.firstName} {employee.lastName}
                    </div>
                    <div className="text-xs text-gray-500">{employee.employeeId}</div>
                    <div className="mt-1 text-xs text-gray-600">{employee.department} • {employee.position}</div>
                    <div className="mt-1 text-xs text-gray-600 flex items-center"><Mail className="h-3 w-3 mr-1" />{employee.email}</div>
                    <div className="text-xs text-gray-600 flex items-center"><Phone className="h-3 w-3 mr-1" />{employee.phone}</div>
                    <div className="mt-1 text-xs text-gray-600 flex items-center"><Calendar className="h-3 w-3 mr-1" />{employee.dateHired ? new Date(employee.dateHired).toLocaleDateString() : '-'}</div>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2 ml-3">
                  {getStatusBadge(employee.status)}
                  <div className="flex space-x-2">
                    <button onClick={() => handleView(employee._id || employee.id)} className="text-primary-600"><Eye className="h-4 w-4" /></button>
                    <button className="text-blue-600"><Edit className="h-4 w-4" /></button>
                    <button onClick={() => handleDelete(employee._id || employee.id)} className="text-red-600"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredEmployees.length === 0 && (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No employees found</h3>
              <p className="text-gray-600">
                {searchTerm || filterStatus !== 'all' || filterDepartment !== 'all'
                  ? 'Try adjusting your search or filter criteria.'
                  : 'Get started by adding your first employee.'}
              </p>
              {(!searchTerm && filterStatus === 'all' && filterDepartment === 'all') && (
                <button
                  onClick={() => setShowAddModal(true)}
                  className="btn btn-primary btn-sm sm:btn-md mt-4"
                >
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add Employee
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Add Employee Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl p-4 sm:p-6 w-full sm:max-w-3xl max-h-[95vh] overflow-y-auto mx-0 sm:mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base sm:text-lg font-semibold">Add New Employee</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-500 hover:text-gray-700">✕</button>
            </div>

            <form onSubmit={handleCreate} className="grid grid-cols-1 gap-4">
              {/* Basic */}
              <SectionHeader id="basic" title="Basic Details" />
              {openSections.basic && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700">Employee ID *</label>
                    <input name="employeeId" value={form.employeeId} onChange={handleFormChange} className="input mt-1" placeholder="EMP123" required />
                  </div>
                  <div className="md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    <select name="status" value={form.status} onChange={handleFormChange} className="input mt-1">
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="terminated">Terminated</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">First Name *</label>
                    <input name="firstName" value={form.firstName} onChange={handleFormChange} className="input mt-1" placeholder="John" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Last Name *</label>
                    <input name="lastName" value={form.lastName} onChange={handleFormChange} className="input mt-1" placeholder="Doe" required />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <input type="email" name="email" value={form.email} onChange={handleFormChange} className="input mt-1" placeholder="john@company.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <input name="phone" value={form.phone} onChange={handleFormChange} className="input mt-1" placeholder="+1 555 123 4567" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Department</label>
                    <input name="department" value={form.department} onChange={handleFormChange} className="input mt-1" placeholder="Engineering" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Position</label>
                    <input name="position" value={form.position} onChange={handleFormChange} className="input mt-1" placeholder="Software Engineer" />
                  </div>

                  <div className="md:col-span-2">
                    <FileUpload
                      label="Profile Picture"
                      accept="image/*"
                      maxSizeMB={5}
                      mode="image"
                      preview={form.profilePicture}
                      onBase64={async (base64) => {
                        try {
                          const res = await api.post('/uploads/profile', { image: base64 });
                          setForm(prev => ({ ...prev, profilePicture: res.data?.data?.image || base64 }));
                          toast.success('Profile picture uploaded');
                        } catch (err) {
                          toast.error(err?.response?.data?.message || 'Upload failed');
                        }
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Employment Type</label>
                    <select name="employmentType" value={form.employmentType} onChange={handleFormChange} className="input mt-1">
                      <option value="full-time">Full-time</option>
                      <option value="part-time">Part-time</option>
                      <option value="contract">Contract</option>
                      <option value="intern">Intern</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Date Hired</label>
                    <input type="date" name="dateHired" value={form.dateHired} onChange={handleFormChange} className="input mt-1" />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Salary (USD)</label>
                    <input type="number" name="salary" value={form.salary} onChange={handleFormChange} className="input mt-1" placeholder="85000" />
                  </div>
                </div>
              )}
              {/* end basic */}

              {/* Sponsorship */}
              <SectionHeader id="sponsorship" title="Sponsorship" />
              {openSections.sponsorship && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm">Sponsor Licence Number</label>
                    <input name="sponsorship.sponsorLicenceNumber" value={form.sponsorship.sponsorLicenceNumber} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Sponsor Name</label>
                    <input name="sponsorship.sponsorName" value={form.sponsorship.sponsorName} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Certificate Number</label>
                    <input name="sponsorship.certificateNumber" value={form.sponsorship.certificateNumber} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Certificate Status</label>
                    <input name="sponsorship.certificateStatus" value={form.sponsorship.certificateStatus} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div className="md:col-span-2">
                    <FileUpload
                      label="Sponsorship Certificate (PDF)"
                      accept="application/pdf"
                      maxSizeMB={15}
                      mode="pdf"
                      preview={form.sponsorship.certificateData}
                      onBase64={async (base64) => {
                        try {
                          const res = await api.post('/uploads/certificate', { pdf: base64 });
                          setForm(prev => ({
                            ...prev,
                            sponsorship: { ...prev.sponsorship, certificateData: res.data?.data?.pdf || base64 }
                          }));
                          toast.success('Certificate uploaded');
                        } catch (err) {
                          toast.error(err?.response?.data?.message || 'Upload failed');
                        }
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm">Current Certificate Status Date</label>
                    <input type="date" name="sponsorship.currentCertificateStatusDate" value={form.sponsorship.currentCertificateStatusDate} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Date Assigned</label>
                    <input type="date" name="sponsorship.dateAssigned" value={form.sponsorship.dateAssigned} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Expiry Date</label>
                    <input type="date" name="sponsorship.expiryDate" value={form.sponsorship.expiryDate} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div className="flex items-center space-x-2 mt-6">
                    <input type="checkbox" id="sponsorshipWithdrawn" name="sponsorship.sponsorshipWithdrawn" checked={form.sponsorship.sponsorshipWithdrawn} onChange={handleFormChange} />
                    <label htmlFor="sponsorshipWithdrawn" className="text-sm">Sponsorship Withdrawn</label>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm">Sponsor Note</label>
                    <textarea name="sponsorship.sponsorNote" value={form.sponsorship.sponsorNote} onChange={handleFormChange} className="input mt-1" rows={2} />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm">Migrant Application Status</label>
                    <input name="sponsorship.migrantApplicationStatus" value={form.sponsorship.migrantApplicationStatus} onChange={handleFormChange} className="input mt-1" />
                  </div>
                </div>
              )}

              {/* Personal Details */}
              <SectionHeader id="personal" title="Personal & Identification" />
              {openSections.personal && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm">Family Name</label>
                    <input name="familyName" value={form.familyName} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Given Name</label>
                    <input name="givenName" value={form.givenName} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Nationality</label>
                    <input name="nationality" value={form.nationality} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Place of Birth</label>
                    <input name="placeOfBirth" value={form.placeOfBirth} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Date of Birth</label>
                    <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Gender</label>
                    <select name="gender" value={form.gender} onChange={handleFormChange} className="input mt-1">
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm">Country of Residence</label>
                    <input name="countryOfResidence" value={form.countryOfResidence} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">UK ID Card No.</label>
                    <input name="ukIdCardNumber" value={form.ukIdCardNumber} onChange={handleFormChange} className="input mt-1" />
                  </div>
                </div>
              )}

              {/* Passport */}
              <SectionHeader id="passport" title="Passport" />
              {openSections.passport && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm">Passport Number</label>
                    <input name="passport.passportNumber" value={form.passport.passportNumber} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Issue Date</label>
                    <input type="date" name="passport.issueDate" value={form.passport.issueDate} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Expiry Date</label>
                    <input type="date" name="passport.expiryDate" value={form.passport.expiryDate} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Place of Issue</label>
                    <input name="passport.placeOfIssue" value={form.passport.placeOfIssue} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div className="md:col-span-2">
                    <FileUpload
                      label="Passport Image"
                      accept="image/*"
                      maxSizeMB={10}
                      mode="image"
                      preview={form.passport.imageData}
                      onBase64={async (base64) => {
                        try {
                          const res = await api.post('/uploads/passport', { image: base64 });
                          setForm(prev => ({
                            ...prev,
                            passport: { ...prev.passport, imageData: res.data?.data?.image || base64 }
                          }));
                          toast.success('Passport uploaded');
                        } catch (err) {
                          toast.error(err?.response?.data?.message || 'Upload failed');
                        }
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Addresses */}
              <SectionHeader id="addresses" title="Addresses" />
              {openSections.addresses && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm">Address</label>
                    <input name="currentAddress.address" value={form.currentAddress.address} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">City</label>
                    <input name="currentAddress.city" value={form.currentAddress.city} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Postcode</label>
                    <input name="currentAddress.postcode" value={form.currentAddress.postcode} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Country</label>
                    <input name="currentAddress.country" value={form.currentAddress.country} onChange={handleFormChange} className="input mt-1" />
                  </div>
                </div>
              )}

              {openSections.addresses && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm">Address</label>
                    <input name="mainAddress.address" value={form.mainAddress.address} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">City</label>
                    <input name="mainAddress.city" value={form.mainAddress.city} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Postcode</label>
                    <input name="mainAddress.postcode" value={form.mainAddress.postcode} onChange={handleFormChange} className="input mt-1" />
                  </div>
                </div>
              )}

              {/* Work */}
              <SectionHeader id="work" title="Work Details" />
              {openSections.work && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm">Start Date</label>
                    <input type="date" name="workDates.start" value={form.workDates.start} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">End Date</label>
                    <input type="date" name="workDates.end" value={form.workDates.end} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Total Weekly Hours</label>
                    <input type="number" name="totalWeeklyHours" value={form.totalWeeklyHours} onChange={handleFormChange} className="input mt-1" placeholder="40" />
                  </div>
                  <div className="flex items-center space-x-2 mt-6">
                    <input type="checkbox" id="reenterNeeded" name="reenterNeeded" checked={form.reenterNeeded} onChange={handleFormChange} />
                    <label htmlFor="reenterNeeded" className="text-sm">Re-enter Needed</label>
                  </div>
                </div>
              )}

              {/* Migrant Employment */}
              <SectionHeader id="migrant" title="Migrant's Employment" />
              {openSections.migrant && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm">Job Title</label>
                    <input name="migrantsEmployment.jobTitle" value={form.migrantsEmployment.jobTitle} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Job Type</label>
                    <input name="migrantsEmployment.jobType" value={form.migrantsEmployment.jobType} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm">Job Description</label>
                    <textarea name="migrantsEmployment.jobDescription" value={form.migrantsEmployment.jobDescription} onChange={handleFormChange} className="input mt-1" rows={2} />
                  </div>
                  <div>
                    <label className="block text-sm">Gross Salary</label>
                    <input type="number" name="migrantsEmployment.grossSalary" value={form.migrantsEmployment.grossSalary} onChange={handleFormChange} className="input mt-1" />
                  </div>
                  <div className="flex items-center space-x-2 mt-6">
                    <input type="checkbox" id="newEntrant" name="migrantsEmployment.newEntrant" checked={form.migrantsEmployment.newEntrant} onChange={handleFormChange} />
                    <label htmlFor="newEntrant" className="text-sm">New Entrant</label>
                  </div>
                </div>
              )}

              {/* Other Flags */}
              <SectionHeader id="other" title="Other Settings" />
              {openSections.other && (
                <div className="md:col-span-2 mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="migrantMaintenance" name="migrantMaintenance" checked={form.migrantMaintenance} onChange={handleFormChange} />
                  <label htmlFor="migrantMaintenance" className="text-sm">Migrant Maintenance</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="academicTechnologyRequired" name="academicTechnologyRequired" checked={form.academicTechnologyRequired} onChange={handleFormChange} />
                  <label htmlFor="academicTechnologyRequired" className="text-sm">Academic Technology Required?</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="payeReferenceSupplied" name="payeReferenceSupplied" checked={form.payeReferenceSupplied} onChange={handleFormChange} />
                  <label htmlFor="payeReferenceSupplied" className="text-sm">PAYE Reference Supplied</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="phdRequired" name="phdRequired" checked={form.phdRequired} onChange={handleFormChange} />
                  <label htmlFor="phdRequired" className="text-sm">PhD Required</label>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm">Reference Number</label>
                  <input name="referenceNumber" value={form.referenceNumber} onChange={handleFormChange} className="input mt-1" />
                </div>
                </div>
              )}

              <div className="md:col-span-2 flex justify-end space-x-2 sm:space-x-3 mt-2">
                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-secondary btn-sm sm:btn-md">Cancel</button>
                <button type="submit" disabled={submitting} className="btn btn-primary btn-sm sm:btn-md">
                  {submitting ? 'Saving...' : 'Add Employee'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Edit Employee Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-4xl max-h-[95vh] overflow-hidden mx-0 sm:mx-4 flex flex-col">
            {/* Sticky header with tabs */}
            <div className="px-4 sm:px-6 pt-4 pb-3 border-b sticky top-0 bg-white z-10">
              <div className="flex items-center justify-between">
                <h3 className="text-base sm:text-lg font-semibold">Edit Employee</h3>
                <button onClick={() => setShowEditModal(false)} className="text-gray-500 hover:text-gray-700">✕</button>
              </div>
              <div className="mt-3 overflow-x-auto">
                <div className="flex gap-2 min-w-max">
                  {[
                    { id: 'basic', label: 'Basic' },
                    { id: 'sponsorship', label: 'Sponsorship' },
                    { id: 'personal', label: 'Personal' },
                    { id: 'passport', label: 'Passport' },
                    { id: 'addresses', label: 'Addresses' },
                    { id: 'work', label: 'Work' },
                    { id: 'migrant', label: "Migrant's Employment" },
                    { id: 'other', label: 'Other' }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setEditTab(tab.id)}
                      className={`px-3 py-1.5 rounded-full text-xs sm:text-sm border transition-colors ${editTab === tab.id ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'}`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Scrollable content */}
            <form onSubmit={handleUpdate} className="px-4 sm:px-6 py-4 overflow-y-auto">
              {/* Basic */}
              {editTab === 'basic' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Employee ID *</label>
                  <input name="employeeId" value={editForm.employeeId} onChange={handleEditChange} className="input mt-1" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <select name="status" value={editForm.status} onChange={handleEditChange} className="input mt-1">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="terminated">Terminated</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">First Name *</label>
                  <input name="firstName" value={editForm.firstName} onChange={handleEditChange} className="input mt-1" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Last Name *</label>
                  <input name="lastName" value={editForm.lastName} onChange={handleEditChange} className="input mt-1" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <input type="email" name="email" value={editForm.email} onChange={handleEditChange} className="input mt-1" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Phone</label>
                  <input name="phone" value={editForm.phone} onChange={handleEditChange} className="input mt-1" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Department</label>
                  <input name="department" value={editForm.department} onChange={handleEditChange} className="input mt-1" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Position</label>
                  <input name="position" value={editForm.position} onChange={handleEditChange} className="input mt-1" />
                </div>
                <div className="md:col-span-2">
                  <FileUpload
                    label="Profile Picture"
                    accept="image/*"
                    maxSizeMB={5}
                    mode="image"
                    preview={editForm.profilePicture}
                    onBase64={async (base64) => {
                      try {
                        const res = await api.post('/uploads/profile', { image: base64 });
                        setEditForm(prev => ({ ...prev, profilePicture: res.data?.data?.image || base64 }));
                        toast.success('Profile picture uploaded');
                      } catch (err) {
                        toast.error(err?.response?.data?.message || 'Upload failed');
                      }
                    }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Employment Type</label>
                  <select name="employmentType" value={editForm.employmentType} onChange={handleEditChange} className="input mt-1">
                    <option value="full-time">Full-time</option>
                    <option value="part-time">Part-time</option>
                    <option value="contract">Contract</option>
                    <option value="intern">Intern</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Date Hired</label>
                  <input type="date" name="dateHired" value={editForm.dateHired} onChange={handleEditChange} className="input mt-1" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Salary (USD)</label>
                  <input type="number" name="salary" value={editForm.salary} onChange={handleEditChange} className="input mt-1" />
                </div>
              </div>
              )}

              {/* Sponsorship */}
              {editTab === 'sponsorship' && (
              <div className="card p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Sponsorship</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm">Sponsor Licence Number</label>
                    <input name="sponsorship.sponsorLicenceNumber" value={editForm.sponsorship.sponsorLicenceNumber} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Sponsor Name</label>
                    <input name="sponsorship.sponsorName" value={editForm.sponsorship.sponsorName} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Certificate Number</label>
                    <input name="sponsorship.certificateNumber" value={editForm.sponsorship.certificateNumber} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Certificate Status</label>
                    <input name="sponsorship.certificateStatus" value={editForm.sponsorship.certificateStatus} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div className="md:col-span-2">
                    <FileUpload
                      label="Sponsorship Certificate (PDF)"
                      accept="application/pdf"
                      maxSizeMB={15}
                      mode="pdf"
                      preview={editForm.sponsorship.certificateData}
                      onBase64={async (base64) => {
                        try {
                          const res = await api.post('/uploads/certificate', { pdf: base64 });
                          setEditForm(prev => ({
                            ...prev,
                            sponsorship: { ...prev.sponsorship, certificateData: res.data?.data?.pdf || base64 }
                          }));
                          toast.success('Certificate uploaded');
                        } catch (err) {
                          toast.error(err?.response?.data?.message || 'Upload failed');
                        }
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm">Current Certificate Status Date</label>
                    <input type="date" name="sponsorship.currentCertificateStatusDate" value={editForm.sponsorship.currentCertificateStatusDate} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Date Assigned</label>
                    <input type="date" name="sponsorship.dateAssigned" value={editForm.sponsorship.dateAssigned} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Expiry Date</label>
                    <input type="date" name="sponsorship.expiryDate" value={editForm.sponsorship.expiryDate} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div className="flex items-center space-x-2 mt-1">
                    <input type="checkbox" id="edit_sponsorshipWithdrawn" name="sponsorship.sponsorshipWithdrawn" checked={editForm.sponsorship.sponsorshipWithdrawn} onChange={handleEditChange} />
                    <label htmlFor="edit_sponsorshipWithdrawn" className="text-sm">Sponsorship Withdrawn</label>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm">Sponsor Note</label>
                    <textarea name="sponsorship.sponsorNote" value={editForm.sponsorship.sponsorNote} onChange={handleEditChange} className="input mt-1" rows={2} />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm">Migrant Application Status</label>
                    <input name="sponsorship.migrantApplicationStatus" value={editForm.sponsorship.migrantApplicationStatus} onChange={handleEditChange} className="input mt-1" />
                  </div>
                </div>
              </div>
              )}

              {/* Personal & Identification */}
              {editTab === 'personal' && (
              <div className="card p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Personal & Identification</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm">Family Name</label>
                    <input name="familyName" value={editForm.familyName} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Given Name</label>
                    <input name="givenName" value={editForm.givenName} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Nationality</label>
                    <input name="nationality" value={editForm.nationality} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Place of Birth</label>
                    <input name="placeOfBirth" value={editForm.placeOfBirth} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Date of Birth</label>
                    <input type="date" name="dateOfBirth" value={editForm.dateOfBirth} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Gender</label>
                    <select name="gender" value={editForm.gender} onChange={handleEditChange} className="input mt-1">
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm">Country of Residence</label>
                    <input name="countryOfResidence" value={editForm.countryOfResidence} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">UK ID Card No.</label>
                    <input name="ukIdCardNumber" value={editForm.ukIdCardNumber} onChange={handleEditChange} className="input mt-1" />
                  </div>
                </div>
              </div>
              )}

              {/* Passport */}
              {editTab === 'passport' && (
              <div className="card p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Passport</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm">Passport Number</label>
                    <input name="passport.passportNumber" value={editForm.passport.passportNumber} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Issue Date</label>
                    <input type="date" name="passport.issueDate" value={editForm.passport.issueDate} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Expiry Date</label>
                    <input type="date" name="passport.expiryDate" value={editForm.passport.expiryDate} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Place of Issue</label>
                    <input name="passport.placeOfIssue" value={editForm.passport.placeOfIssue} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div className="md:col-span-2">
                    <FileUpload
                      label="Passport Image"
                      accept="image/*"
                      maxSizeMB={10}
                      mode="image"
                      preview={editForm.passport.imageData}
                      onBase64={async (base64) => {
                        try {
                          const res = await api.post('/uploads/passport', { image: base64 });
                          setEditForm(prev => ({
                            ...prev,
                            passport: { ...prev.passport, imageData: res.data?.data?.image || base64 }
                          }));
                          toast.success('Passport uploaded');
                        } catch (err) {
                          toast.error(err?.response?.data?.message || 'Upload failed');
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
              )}

              {/* Addresses */}
              {editTab === 'addresses' && (
              <div className="card p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Addresses</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm">Current Address</label>
                    <input name="currentAddress.address" value={editForm.currentAddress.address} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Current City</label>
                    <input name="currentAddress.city" value={editForm.currentAddress.city} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Current Postcode</label>
                    <input name="currentAddress.postcode" value={editForm.currentAddress.postcode} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Current Country</label>
                    <input name="currentAddress.country" value={editForm.currentAddress.country} onChange={handleEditChange} className="input mt-1" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                  <div>
                    <label className="block text-sm">Main Address</label>
                    <input name="mainAddress.address" value={editForm.mainAddress.address} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Main City</label>
                    <input name="mainAddress.city" value={editForm.mainAddress.city} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Main Postcode</label>
                    <input name="mainAddress.postcode" value={editForm.mainAddress.postcode} onChange={handleEditChange} className="input mt-1" />
                  </div>
                </div>
              </div>
              )}

              {/* Work */}
              {editTab === 'work' && (
              <div className="card p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Work Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm">Start Date</label>
                    <input type="date" name="workDates.start" value={editForm.workDates.start} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">End Date</label>
                    <input type="date" name="workDates.end" value={editForm.workDates.end} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Total Weekly Hours</label>
                    <input type="number" name="totalWeeklyHours" value={editForm.totalWeeklyHours} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div className="flex items-center space-x-2 mt-1">
                    <input type="checkbox" id="edit_reenterNeeded" name="reenterNeeded" checked={editForm.reenterNeeded} onChange={handleEditChange} />
                    <label htmlFor="edit_reenterNeeded" className="text-sm">Re-enter Needed</label>
                  </div>
                </div>
              </div>
              )}

              {/* Migrant Employment */}
              {editTab === 'migrant' && (
              <div className="card p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Migrant's Employment</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm">Job Title</label>
                    <input name="migrantsEmployment.jobTitle" value={editForm.migrantsEmployment.jobTitle} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm">Job Type</label>
                    <input name="migrantsEmployment.jobType" value={editForm.migrantsEmployment.jobType} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm">Job Description</label>
                    <textarea name="migrantsEmployment.jobDescription" value={editForm.migrantsEmployment.jobDescription} onChange={handleEditChange} className="input mt-1" rows={2} />
                  </div>
                  <div>
                    <label className="block text-sm">Gross Salary</label>
                    <input type="number" name="migrantsEmployment.grossSalary" value={editForm.migrantsEmployment.grossSalary} onChange={handleEditChange} className="input mt-1" />
                  </div>
                  <div className="flex items-center space-x-2 mt-1">
                    <input type="checkbox" id="edit_newEntrant" name="migrantsEmployment.newEntrant" checked={editForm.migrantsEmployment.newEntrant} onChange={handleEditChange} />
                    <label htmlFor="edit_newEntrant" className="text-sm">New Entrant</label>
                  </div>
                </div>
              </div>
              )}

              {/* Other flags */}
              {editTab === 'other' && (
              <div className="card p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Other</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="edit_migrantMaintenance" name="migrantMaintenance" checked={editForm.migrantMaintenance} onChange={handleEditChange} />
                    <label htmlFor="edit_migrantMaintenance" className="text-sm">Migrant Maintenance</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="edit_academicTechnologyRequired" name="academicTechnologyRequired" checked={editForm.academicTechnologyRequired} onChange={handleEditChange} />
                    <label htmlFor="edit_academicTechnologyRequired" className="text-sm">Academic Technology Required?</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="edit_payeReferenceSupplied" name="payeReferenceSupplied" checked={editForm.payeReferenceSupplied} onChange={handleEditChange} />
                    <label htmlFor="edit_payeReferenceSupplied" className="text-sm">PAYE Reference Supplied</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="edit_phdRequired" name="phdRequired" checked={editForm.phdRequired} onChange={handleEditChange} />
                    <label htmlFor="edit_phdRequired" className="text-sm">PhD Required</label>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm">Reference Number</label>
                    <input name="referenceNumber" value={editForm.referenceNumber} onChange={handleEditChange} className="input mt-1" />
                  </div>
                </div>
              </div>
              )}

              {/* Sticky footer actions */}
              <div className="h-4"></div>
              <div className="px-0 sm:px-0 py-3 border-t sticky bottom-0 bg-white flex justify-between items-center gap-2">
                <div className="flex gap-2">
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setEditTab(prev => {
                    const order = ['basic','sponsorship','personal','passport','addresses','work','migrant','other'];
                    const idx = order.indexOf(prev);
                    return idx > 0 ? order[idx-1] : prev;
                  })}>Previous</button>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setEditTab(prev => {
                    const order = ['basic','sponsorship','personal','passport','addresses','work','migrant','other'];
                    const idx = order.indexOf(prev);
                    return idx < order.length-1 ? order[idx+1] : prev;
                  })}>Next</button>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setShowEditModal(false)} className="btn btn-secondary btn-sm sm:btn-md">Cancel</button>
                  <button type="submit" disabled={editSubmitting} className="btn btn-primary btn-sm sm:btn-md">
                    {editSubmitting ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Employee Modal */}
      {showViewModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-3 sm:px-6 py-3 sm:py-4 border-b sticky top-0 bg-white z-10">
              <h3 className="text-lg sm:text-xl font-semibold">Employee Details</h3>
              <button onClick={() => setShowViewModal(false)} className="text-gray-500 hover:text-gray-700">✕</button>
            </div>
            {!selectedEmployee ? (
              <div className="p-4 sm:p-6 text-gray-600">Loading...</div>
            ) : (
              <div className="p-3 sm:p-6">
                {/* Header summary */}
                <div className="flex items-start sm:items-center gap-3 sm:gap-6 flex-col sm:flex-row">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gray-100 overflow-hidden flex items-center justify-center shrink-0">
                    {selectedEmployee.profilePicture || selectedEmployee.passport?.imageData ? (
                      <img
                        src={selectedEmployee.profilePicture || selectedEmployee.passport?.imageData}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-xl sm:text-2xl font-semibold text-gray-500">
                        {selectedEmployee.firstName?.charAt(0)}{selectedEmployee.lastName?.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0 w-full">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 w-full">
                      <div>
                        <div className="text-lg sm:text-xl font-semibold text-gray-900 break-words">{selectedEmployee.firstName} {selectedEmployee.lastName}</div>
                        <div className="text-sm text-gray-600 break-all">ID: {selectedEmployee.employeeId}</div>
                      </div>
                      <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">{selectedEmployee.department || '—'}</span>
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">{selectedEmployee.position || '—'}</span>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${selectedEmployee.status === 'active' ? 'bg-green-100 text-green-800' : selectedEmployee.status === 'inactive' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>{selectedEmployee.status}</span>
                      </div>
                    </div>
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                      <div className="text-gray-600 flex items-center break-all"><Mail className="h-4 w-4 mr-1 text-gray-400" />{selectedEmployee.email || '—'}</div>
                      <div className="text-gray-600 flex items-center break-all"><Phone className="h-4 w-4 mr-1 text-gray-400" />{selectedEmployee.phone || '—'}</div>
                    </div>
                  </div>
                </div>

                {/* Content grid */}
                <div className="mt-4 sm:mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                  {/* Left column: Passport & Certificate */}
                  <div className="space-y-4">
                    <div className="card p-4">
                      <div className="text-sm font-medium text-gray-900 mb-2">Passport</div>
                      {selectedEmployee.passport?.imageData ? (
                        <img src={selectedEmployee.passport.imageData} alt="Passport" className="w-full h-40 sm:h-48 object-cover rounded-lg border" />
                      ) : (
                        <div className="w-full h-40 rounded-lg border bg-gray-50 flex items-center justify-center text-sm text-gray-500">No passport image</div>
                      )}
                      <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-gray-700">
                        <div><span className="text-gray-500">Number:</span> {selectedEmployee.passport?.passportNumber || '—'}</div>
                        <div><span className="text-gray-500">Issue:</span> {selectedEmployee.passport?.issueDate ? new Date(selectedEmployee.passport.issueDate).toLocaleDateString() : '—'}</div>
                        <div><span className="text-gray-500">Expiry:</span> {selectedEmployee.passport?.expiryDate ? new Date(selectedEmployee.passport.expiryDate).toLocaleDateString() : '—'}</div>
                        <div><span className="text-gray-500">Place:</span> {selectedEmployee.passport?.placeOfIssue || '—'}</div>
                      </div>
                    </div>

                    <div className="card p-4">
                      <div className="text-sm font-medium text-gray-900 mb-2">Sponsorship Certificate</div>
                      {selectedEmployee.sponsorship?.certificateData ? (
                        <ViewPdfButton
                          source={selectedEmployee.sponsorship.certificateData}
                          className="btn btn-secondary btn-sm w-full sm:w-auto text-center"
                        >
                          Download Certificate PDF
                        </ViewPdfButton>
                      ) : (
                        <div className="text-sm text-gray-500">No certificate uploaded</div>
                      )}
                      <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-gray-700">
                        <div><span className="text-gray-500">Cert No:</span> {selectedEmployee.sponsorship?.certificateNumber || '—'}</div>
                        <div><span className="text-gray-500">Status:</span> {selectedEmployee.sponsorship?.certificateStatus || '—'}</div>
                        <div><span className="text-gray-500">Assigned:</span> {selectedEmployee.sponsorship?.dateAssigned ? new Date(selectedEmployee.sponsorship.dateAssigned).toLocaleDateString() : '—'}</div>
                        <div><span className="text-gray-500">Expiry:</span> {selectedEmployee.sponsorship?.expiryDate ? new Date(selectedEmployee.sponsorship.expiryDate).toLocaleDateString() : '—'}</div>
                      </div>
                    </div>
                  </div>

                  {/* Right columns: Details */}
                  <div className="lg:col-span-2 space-y-4">
                    <div className="card p-4">
                      <div className="text-sm font-medium text-gray-900 mb-3">Employment</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-sm">
                        <div><span className="text-gray-500">Employment Type:</span> {selectedEmployee.employmentType || '—'}</div>
                        <div><span className="text-gray-500">Date Hired:</span> {selectedEmployee.dateHired ? new Date(selectedEmployee.dateHired).toLocaleDateString() : '—'}</div>
                        <div><span className="text-gray-500">Weekly Hours:</span> {selectedEmployee.totalWeeklyHours ?? '—'}</div>
                        <div><span className="text-gray-500">Salary:</span> {selectedEmployee.salary ? `$${selectedEmployee.salary.toLocaleString()}` : '—'}</div>
                      </div>
                    </div>

                    <div className="card p-4">
                      <div className="text-sm font-medium text-gray-900 mb-3">Personal</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-sm">
                        <div><span className="text-gray-500">Family Name:</span> {selectedEmployee.familyName || '—'}</div>
                        <div><span className="text-gray-500">Given Name:</span> {selectedEmployee.givenName || '—'}</div>
                        <div><span className="text-gray-500">Nationality:</span> {selectedEmployee.nationality || '—'}</div>
                        <div><span className="text-gray-500">Place of Birth:</span> {selectedEmployee.placeOfBirth || '—'}</div>
                        <div><span className="text-gray-500">DOB:</span> {selectedEmployee.dateOfBirth ? new Date(selectedEmployee.dateOfBirth).toLocaleDateString() : '—'}</div>
                        <div><span className="text-gray-500">Gender:</span> {selectedEmployee.gender || '—'}</div>
                        <div><span className="text-gray-500">Country of Residence:</span> {selectedEmployee.countryOfResidence || '—'}</div>
                        <div><span className="text-gray-500">UK ID Card No:</span> {selectedEmployee.ukIdCardNumber || '—'}</div>
                      </div>
                    </div>

                    <div className="card p-4">
                      <div className="text-sm font-medium text-gray-900 mb-3">Addresses</div>
                      <div className="space-y-2 text-sm break-words">
                        <div><span className="text-gray-500">Current:</span> {[selectedEmployee.currentAddress?.address, selectedEmployee.currentAddress?.city, selectedEmployee.currentAddress?.postcode, selectedEmployee.currentAddress?.country].filter(Boolean).join(', ') || '—'}</div>
                        <div><span className="text-gray-500">Main:</span> {[selectedEmployee.mainAddress?.address, selectedEmployee.mainAddress?.city, selectedEmployee.mainAddress?.postcode].filter(Boolean).join(', ') || '—'}</div>
                      </div>
                    </div>

                    <div className="card p-4">
                      <div className="text-sm font-medium text-gray-900 mb-3">Migrant's Employment</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-sm">
                        <div><span className="text-gray-500">Job Title:</span> {selectedEmployee.migrantsEmployment?.jobTitle || '—'}</div>
                        <div><span className="text-gray-500">Job Type:</span> {selectedEmployee.migrantsEmployment?.jobType || '—'}</div>
                        <div className="sm:col-span-2"><span className="text-gray-500">Job Description:</span> {selectedEmployee.migrantsEmployment?.jobDescription || '—'}</div>
                <div><span className="text-gray-500">New Entrant:</span> {selectedEmployee.migrantsEmployment?.newEntrant ? 'Yes' : 'No'}</div>
                        <div><span className="text-gray-500">Gross Salary:</span> {selectedEmployee.migrantsEmployment?.grossSalary ?? '—'}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeManagement;
