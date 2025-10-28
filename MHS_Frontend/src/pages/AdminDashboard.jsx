import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  appointmentAPI,
  patientAPI,
  centerAPI,
  testAPI,
} from '../services/api';
import {
  Users,
  Building2,
  FlaskConical,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  AlertCircle,
  Plus,
} from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    patients: 0,
    centers: 0,
    tests: 0,
    appointments: 0,
    pending: 0,
  });
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('appointments');
  const [filter, setFilter] = useState('all');
  const [successMessage, setSuccessMessage] = useState('');
  const [showAddCenter, setShowAddCenter] = useState(false);
  const [showAddTest, setShowAddTest] = useState(false);

  const [centerForm, setCenterForm] = useState({
    name: '',
    contactNo: '',
    address: '',
    contactEmail: '',
    servicesOffered: '',
  });

  const [testForm, setTestForm] = useState({
    testName: '',
    testPrice: '',
    normalValue: '',
    units: '',
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [patientsRes, centersRes, testsRes, appointmentsRes] = await Promise.all([
        patientAPI.getAll(),
        centerAPI.getAll(),
        testAPI.getAll(),
        appointmentAPI.getAll(),
      ]);

      setStats({
        patients: patientsRes.data.length,
        centers: centersRes.data.length,
        tests: testsRes.data.length,
        appointments: appointmentsRes.data.length,
        pending: appointmentsRes.data.filter(apt => apt.approvalStatus === 'PENDING').length,
      });

      setAppointments(appointmentsRes.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCenter = async (e) => {
    e.preventDefault();
    try {
      const servicesArray = centerForm.servicesOffered
        .split(',')
        .map(s => s.trim())
        .filter(s => s.length > 0);

      await centerAPI.create({
        ...centerForm,
        servicesOffered: servicesArray,
      });

      setSuccessMessage('Diagnostic Center added successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
      setCenterForm({
        name: '',
        contactNo: '',
        address: '',
        contactEmail: '',
        servicesOffered: '',
      });
      setShowAddCenter(false);
      fetchDashboardData();
    } catch (error) {
      console.error('Error adding center:', error);
      setSuccessMessage('Error adding center. Please try again.');
    }
  };

  const handleAddTest = async (e) => {
    e.preventDefault();
    try {
      await testAPI.create({
        testName: testForm.testName,
        testPrice: parseFloat(testForm.testPrice),
        normalValue: testForm.normalValue,
        units: testForm.units,
      });

      setSuccessMessage('Test added successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
      setTestForm({
        testName: '',
        testPrice: '',
        normalValue: '',
        units: '',
      });
      setShowAddTest(false);
      fetchDashboardData();
    } catch (error) {
      console.error('Error adding test:', error);
      setSuccessMessage('Error adding test. Please try again.');
    }
  };

  const handleApprove = async (id) => {
    try {
      await appointmentAPI.updateStatus(id, { status: 'APPROVED' });
      setSuccessMessage('Appointment approved successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
      fetchDashboardData();
    } catch (error) {
      console.error('Error approving appointment:', error);
    }
  };

  const handleReject = async (id) => {
    try {
      await appointmentAPI.updateStatus(id, { status: 'REJECTED' });
      setSuccessMessage('Appointment rejected successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
      fetchDashboardData();
    } catch (error) {
      console.error('Error rejecting appointment:', error);
    }
  };

  const getFilteredAppointments = () => {
    if (filter === 'all') return appointments;
    if (filter === 'pending') return appointments.filter(apt => apt.approvalStatus === 'PENDING');
    if (filter === 'approved') return appointments.filter(apt => apt.approvalStatus === 'APPROVED');
    if (filter === 'rejected') return appointments.filter(apt => apt.approvalStatus === 'REJECTED');
    return appointments;
  };

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'APPROVED':
        return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'REJECTED':
        return 'bg-red-500/20 text-red-400 border-red-500/50';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PENDING':
        return <Clock className="h-4 w-4" />;
      case 'APPROVED':
        return <CheckCircle className="h-4 w-4" />;
      case 'REJECTED':
        return <XCircle className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  const filteredAppointments = getFilteredAppointments();

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-400">Welcome back, {user?.username} • Manage all operations</p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 p-4 glass-dark rounded-xl border border-green-500/50 flex items-center space-x-2 text-green-400 animate-pulse">
            <CheckCircle className="h-5 w-5" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="glass-dark p-6 rounded-2xl card-hover border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-500/20 p-3 rounded-xl">
                <Users className="h-6 w-6 text-blue-400" />
              </div>
              <TrendingUp className="h-5 w-5 text-blue-400" />
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stats.patients}</div>
            <div className="text-gray-400 text-sm">Total Patients</div>
          </div>

          <div className="glass-dark p-6 rounded-2xl card-hover border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-500/20 p-3 rounded-xl">
                <Building2 className="h-6 w-6 text-purple-400" />
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stats.centers}</div>
            <div className="text-gray-400 text-sm">Diagnostic Centers</div>
          </div>

          <div className="glass-dark p-6 rounded-2xl card-hover border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-500/20 p-3 rounded-xl">
                <FlaskConical className="h-6 w-6 text-green-400" />
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stats.tests}</div>
            <div className="text-gray-400 text-sm">Available Tests</div>
          </div>

          <div className="glass-dark p-6 rounded-2xl card-hover border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-pink-500/20 p-3 rounded-xl">
                <Calendar className="h-6 w-6 text-pink-400" />
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stats.appointments}</div>
            <div className="text-gray-400 text-sm">Total Appointments</div>
          </div>

          <div className="glass-dark p-6 rounded-2xl card-hover border border-yellow-500/50">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-yellow-500/20 p-3 rounded-xl">
                <Clock className="h-6 w-6 text-yellow-400" />
              </div>
              <AlertCircle className="h-5 w-5 text-yellow-400 animate-pulse" />
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stats.pending}</div>
            <div className="text-yellow-400 text-sm font-semibold">Action Required</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="glass-dark p-2 rounded-2xl border border-white/10 mb-8 inline-flex gap-2">
          <button
            onClick={() => setActiveTab('appointments')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              activeTab === 'appointments'
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Appointments
          </button>
          <button
            onClick={() => setActiveTab('manage')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              activeTab === 'manage'
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Manage Data
          </button>
        </div>

        {/* Appointments Tab */}
        {activeTab === 'appointments' && (
          <div className="glass-dark p-8 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Appointment Management</h2>
              <div className="flex gap-2">
                {['all', 'pending', 'approved', 'rejected'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilter(status)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                      filter === status
                        ? 'bg-purple-600 text-white'
                        : 'glass text-gray-400 hover:text-white'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {filteredAppointments.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">No appointments found</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredAppointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className={`glass p-6 rounded-xl border-2 transition-all ${
                      appointment.approvalStatus === 'PENDING'
                        ? 'border-yellow-500/30 hover:border-yellow-500/50'
                        : appointment.approvalStatus === 'APPROVED'
                        ? 'border-green-500/30 hover:border-green-500/50'
                        : 'border-red-500/30 hover:border-red-500/50'
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3 flex-wrap">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold border flex items-center space-x-2 ${getStatusBadgeStyle(appointment.approvalStatus)}`}>
                            {getStatusIcon(appointment.approvalStatus)}
                            <span>{appointment.approvalStatus}</span>
                          </span>
                          <span className="text-gray-400 text-sm">
                            {new Date(appointment.appointmentDate).toLocaleDateString('en-US', {
                              weekday: 'short',
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                          <span className="text-gray-500 text-sm">ID: #{appointment.id}</span>
                        </div>

                        <h3 className="text-xl font-semibold text-white mb-2">
                          Patient: {appointment.patient?.name || 'N/A'}
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3 text-sm">
                          <div>
                            <span className="text-gray-400">Phone: </span>
                            <span className="text-white">{appointment.patient?.phoneNo || 'N/A'}</span>
                          </div>
                          <div>
                            <span className="text-gray-400">Age: </span>
                            <span className="text-white">{appointment.patient?.age || 'N/A'}</span>
                          </div>
                          <div>
                            <span className="text-gray-400">Gender: </span>
                            <span className="text-white">{appointment.patient?.gender || 'N/A'}</span>
                          </div>
                        </div>

                        <p className="text-gray-300 mb-3">
                          <span className="text-gray-400">Center: </span>
                          {appointment.diagnosticCenter?.name || 'N/A'}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-3">
                          {appointment.diagnosticTests?.map((test) => (
                            <span
                              key={test.id}
                              className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm border border-blue-500/50"
                            >
                              {test.testName} - ₹{test.testPrice}
                            </span>
                          ))}
                        </div>
                      </div>

                      {appointment.approvalStatus === 'PENDING' && (
                        <div className="flex flex-col sm:flex-row gap-3">
                          <button
                            onClick={() => handleApprove(appointment.id)}
                            className="px-6 py-3 bg-green-500/20 text-green-400 rounded-xl border border-green-500/50 hover:bg-green-500/30 transition-all flex items-center justify-center space-x-2 font-semibold"
                          >
                            <CheckCircle className="h-5 w-5" />
                            <span>Approve</span>
                          </button>
                          <button
                            onClick={() => handleReject(appointment.id)}
                            className="px-6 py-3 bg-red-500/20 text-red-400 rounded-xl border border-red-500/50 hover:bg-red-500/30 transition-all flex items-center justify-center space-x-2 font-semibold"
                          >
                            <XCircle className="h-5 w-5" />
                            <span>Reject</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Manage Data Tab */}
        {activeTab === 'manage' && (
          <div className="space-y-6">
            {/* Add Center */}
            <div className="glass-dark p-8 rounded-2xl border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">Add Diagnostic Center</h3>
                <button
                  onClick={() => setShowAddCenter(!showAddCenter)}
                  className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-all flex items-center space-x-2"
                >
                  <Plus className="h-5 w-5" />
                  <span>{showAddCenter ? 'Cancel' : 'Add New'}</span>
                </button>
              </div>

              {showAddCenter && (
                <form onSubmit={handleAddCenter} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Center Name"
                    value={centerForm.name}
                    onChange={(e) => setCenterForm({...centerForm, name: e.target.value})}
                    required
                    className="w-full px-4 py-3 glass border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    type="text"
                    placeholder="Contact Number"
                    value={centerForm.contactNo}
                    onChange={(e) => setCenterForm({...centerForm, contactNo: e.target.value})}
                    required
                    className="w-full px-4 py-3 glass border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    type="text"
                    placeholder="Address"
                    value={centerForm.address}
                    onChange={(e) => setCenterForm({...centerForm, address: e.target.value})}
                    required
                    className="w-full px-4 py-3 glass border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    type="email"
                    placeholder="Contact Email"
                    value={centerForm.contactEmail}
                    onChange={(e) => setCenterForm({...centerForm, contactEmail: e.target.value})}
                    required
                    className="w-full px-4 py-3 glass border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <textarea
                    placeholder="Services Offered (comma separated. Example: Blood Test, X-Ray, MRI)"
                    value={centerForm.servicesOffered}
                    onChange={(e) => setCenterForm({...centerForm, servicesOffered: e.target.value})}
                    required
                    className="w-full px-4 py-3 glass border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-24"
                  />
                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white font-semibold hover:shadow-lg transition-all"
                  >
                    Add Center
                  </button>
                </form>
              )}
            </div>

            {/* Add Test */}
            <div className="glass-dark p-8 rounded-2xl border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">Add Diagnostic Test</h3>
                <button
                  onClick={() => setShowAddTest(!showAddTest)}
                  className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-all flex items-center space-x-2"
                >
                  <Plus className="h-5 w-5" />
                  <span>{showAddTest ? 'Cancel' : 'Add New'}</span>
                </button>
              </div>

              {showAddTest && (
                <form onSubmit={handleAddTest} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Test Name (e.g., Blood Sugar)"
                    value={testForm.testName}
                    onChange={(e) => setTestForm({...testForm, testName: e.target.value})}
                    required
                    className="w-full px-4 py-3 glass border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    type="number"
                    placeholder="Test Price"
                    value={testForm.testPrice}
                    onChange={(e) => setTestForm({...testForm, testPrice: e.target.value})}
                    step="0.01"
                    required
                    className="w-full px-4 py-3 glass border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    type="text"
                    placeholder="Normal Value (e.g., 70-100)"
                    value={testForm.normalValue}
                    onChange={(e) => setTestForm({...testForm, normalValue: e.target.value})}
                    required
                    className="w-full px-4 py-3 glass border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    type="text"
                    placeholder="Units (e.g., mg/dL)"
                    value={testForm.units}
                    onChange={(e) => setTestForm({...testForm, units: e.target.value})}
                    required
                    className="w-full px-4 py-3 glass border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl text-white font-semibold hover:shadow-lg transition-all"
                  >
                    Add Test
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;