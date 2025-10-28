import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { appointmentAPI, patientAPI } from '../services/api';
import {
  Calendar,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
  Activity,
  TrendingUp,
  User,
  Phone,
  Cake,
  Users,
} from 'lucide-react';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });
  const [loading, setLoading] = useState(true);
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const [patientForm, setPatientForm] = useState({
    name: '',
    phoneNo: '',
    age: '',
    gender: 'Male',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [appointmentsRes, patientsRes] = await Promise.all([
        appointmentAPI.getAll(),
        patientAPI.getAll(),
      ]);

      setAppointments(appointmentsRes.data);
      setPatients(patientsRes.data);

      // Calculate stats
      const total = appointmentsRes.data.length;
      const pending = appointmentsRes.data.filter(apt => apt.approvalStatus === 'PENDING').length;
      const approved = appointmentsRes.data.filter(apt => apt.approvalStatus === 'APPROVED').length;
      const rejected = appointmentsRes.data.filter(apt => apt.approvalStatus === 'REJECTED').length;

      setStats({ total, pending, approved, rejected });
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPatient = async (e) => {
    e.preventDefault();
    try {
      await patientAPI.register({
        ...patientForm,
        age: parseInt(patientForm.age),
      });

      setSuccessMessage('Patient profile created successfully! You can now book appointments.');
      setTimeout(() => setSuccessMessage(''), 3000);

      setPatientForm({
        name: '',
        phoneNo: '',
        age: '',
        gender: 'Male',
      });
      setShowAddPatient(false);
      fetchData();
    } catch (error) {
      console.error('Error adding patient:', error);
      setSuccessMessage('Error creating patient profile. Please try again.');
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      PENDING: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
      APPROVED: 'bg-green-500/20 text-green-400 border-green-500/50',
      REJECTED: 'bg-red-500/20 text-red-400 border-red-500/50',
    };
    return styles[status] || styles.PENDING;
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PENDING':
        return <Clock className="h-5 w-5" />;
      case 'APPROVED':
        return <CheckCircle className="h-5 w-5" />;
      case 'REJECTED':
        return <XCircle className="h-5 w-5" />;
      default:
        return <Clock className="h-5 w-5" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome back, <span className="gradient-text">{user.username}</span>
          </h1>
          <p className="text-gray-400">Manage your health and appointments</p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 p-4 glass-dark rounded-xl border border-green-500/50 flex items-center space-x-2 text-green-400">
            <CheckCircle className="h-5 w-5" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Patient Profile Section */}
        <div className="mb-8 glass-dark p-8 rounded-2xl border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Your Patient Profiles</h2>
              <p className="text-gray-400">Manage your patient information</p>
            </div>
            {!showAddPatient && (
              <button
                onClick={() => setShowAddPatient(true)}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all flex items-center space-x-2"
              >
                <Plus className="h-5 w-5" />
                <span>Create Patient Profile</span>
              </button>
            )}
          </div>

          {showAddPatient && (
            <form onSubmit={handleAddPatient} className="mb-6 p-6 glass rounded-xl border border-white/10 space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">Create New Patient Profile</h3>

              <input
                type="text"
                placeholder="Full Name"
                value={patientForm.name}
                onChange={(e) => setPatientForm({...patientForm, name: e.target.value})}
                required
                className="w-full px-4 py-3 glass border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                value={patientForm.phoneNo}
                onChange={(e) => setPatientForm({...patientForm, phoneNo: e.target.value})}
                required
                className="w-full px-4 py-3 glass border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />

              <input
                type="number"
                placeholder="Age"
                value={patientForm.age}
                onChange={(e) => setPatientForm({...patientForm, age: e.target.value})}
                min="1"
                max="120"
                required
                className="w-full px-4 py-3 glass border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />

              <select
                value={patientForm.gender}
                onChange={(e) => setPatientForm({...patientForm, gender: e.target.value})}
                className="w-full px-4 py-3 glass border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="Male" className="bg-slate-900">Male</option>
                <option value="Female" className="bg-slate-900">Female</option>
                <option value="Other" className="bg-slate-900">Other</option>
              </select>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl text-white font-semibold hover:shadow-lg transition-all"
                >
                  Create Profile
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddPatient(false)}
                  className="flex-1 px-6 py-3 glass rounded-xl text-white font-semibold hover:bg-white/20 transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {patients.length === 0 ? (
            <div className="text-center py-8">
              <User className="h-12 w-12 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400 mb-4">No patient profiles created yet</p>
              <button
                onClick={() => setShowAddPatient(true)}
                className="px-6 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-all inline-flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Create Your First Profile</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {patients.map((patient) => (
                <div key={patient.patientId} className="glass p-6 rounded-xl border border-white/10 hover:border-purple-500/50 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="bg-blue-500/20 p-3 rounded-lg">
                      <User className="h-6 w-6 text-blue-400" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3">{patient.name}</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2 text-gray-400">
                      <Cake className="h-4 w-4" />
                      <span>Age: {patient.age}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-400">
                      <Users className="h-4 w-4" />
                      <span>Gender: {patient.gender}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-400">
                      <Phone className="h-4 w-4" />
                      <span>{patient.phoneNo}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="glass-dark p-6 rounded-2xl card-hover border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-500/20 p-3 rounded-xl">
                <Calendar className="h-6 w-6 text-blue-400" />
              </div>
              <TrendingUp className="h-5 w-5 text-blue-400" />
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stats.total}</div>
            <div className="text-gray-400 text-sm">Total Appointments</div>
          </div>

          <div className="glass-dark p-6 rounded-2xl card-hover border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-yellow-500/20 p-3 rounded-xl">
                <Clock className="h-6 w-6 text-yellow-400" />
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stats.pending}</div>
            <div className="text-gray-400 text-sm">Pending</div>
          </div>

          <div className="glass-dark p-6 rounded-2xl card-hover border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-500/20 p-3 rounded-xl">
                <CheckCircle className="h-6 w-6 text-green-400" />
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stats.approved}</div>
            <div className="text-gray-400 text-sm">Approved</div>
          </div>

          <div className="glass-dark p-6 rounded-2xl card-hover border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-red-500/20 p-3 rounded-xl">
                <XCircle className="h-6 w-6 text-red-400" />
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stats.rejected}</div>
            <div className="text-gray-400 text-sm">Rejected</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Link
            to="/book-appointment"
            className="glass-dark p-8 rounded-2xl card-hover border border-white/10 group"
          >
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                <Plus className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">Book New Appointment</h3>
                <p className="text-gray-400">Schedule your diagnostic tests</p>
              </div>
            </div>
          </Link>

          <Link
            to="/test-results"
            className="glass-dark p-8 rounded-2xl card-hover border border-white/10 group"
          >
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">View Test Results</h3>
                <p className="text-gray-400">Check your diagnostic reports</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Recent Appointments */}
        <div className="glass-dark p-8 rounded-2xl border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Your Appointments</h2>
            <Activity className="h-6 w-6 text-purple-400" />
          </div>

          {appointments.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg mb-4">No appointments yet</p>
              <Link
                to="/book-appointment"
                className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white font-semibold hover:shadow-lg transition-all"
              >
                Book Your First Appointment
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <div key={appointment.id}>
                  <div className="glass p-6 rounded-xl border border-white/10 hover:border-purple-500/50 transition-all">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold border flex items-center space-x-2 ${getStatusBadge(appointment.approvalStatus)}`}>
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
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">
                          {appointment.diagnosticCenter?.name || 'Diagnostic Center'}
                        </h3>
                        <p className="text-gray-400 mb-2">
                          Patient: {appointment.patient?.name || 'N/A'}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {appointment.diagnosticTests?.map((test) => (
                            <span
                              key={test.id}
                              className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm"
                            >
                              {test.testName}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-4 md:mt-0">
                        <button 
                          onClick={() => setSelectedAppointment(selectedAppointment?.id === appointment.id ? null : appointment)}
                          className="px-6 py-2 glass rounded-lg text-white hover:bg-white/20 transition-all"
                        >
                          {selectedAppointment?.id === appointment.id ? 'Hide Details' : 'View Details'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Expandable Details */}
                  {selectedAppointment?.id === appointment.id && (
                    <div className="mt-2 p-4 glass-dark rounded-xl border border-purple-500/50 ml-6 mr-6">
                      <h4 className="text-lg font-semibold text-white mb-4">Appointment Details</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <div>
                            <p className="text-gray-400 text-sm mb-1">Appointment ID</p>
                            <p className="text-white font-semibold">#{appointment.id}</p>
                          </div>
                          <div>
                            <p className="text-gray-400 text-sm mb-1">Status</p>
                            <div className="flex items-center space-x-2">
                              <span className={`px-3 py-1 rounded-full text-sm font-semibold border flex items-center space-x-2 ${getStatusBadge(appointment.approvalStatus)}`}>
                                {getStatusIcon(appointment.approvalStatus)}
                                <span>{appointment.approvalStatus}</span>
                              </span>
                            </div>
                          </div>
                          <div>
                            <p className="text-gray-400 text-sm mb-1">Appointment Date</p>
                            <p className="text-white font-semibold">
                              {new Date(appointment.appointmentDate).toLocaleDateString('en-US', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                              })}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <p className="text-gray-400 text-sm mb-1">Patient Name</p>
                            <p className="text-white font-semibold">{appointment.patient?.name || 'N/A'}</p>
                          </div>
                          <div>
                            <p className="text-gray-400 text-sm mb-1">Diagnostic Center</p>
                            <p className="text-white font-semibold">{appointment.diagnosticCenter?.name || 'N/A'}</p>
                          </div>
                          <div>
                            <p className="text-gray-400 text-sm mb-1">Center Address</p>
                            <p className="text-white text-sm">{appointment.diagnosticCenter?.address || 'N/A'}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-white/10">
                        <p className="text-gray-400 text-sm mb-3">Tests Booked</p>
                        <div className="space-y-2">
                          {appointment.diagnosticTests?.map((test) => (
                            <div key={test.id} className="flex items-center justify-between p-3 glass rounded">
                              <span className="text-white font-semibold">{test.testName}</span>
                              <div className="text-right">
                                <p className="text-purple-400 font-bold">₹{test.testPrice}</p>
                                <p className="text-gray-400 text-xs">Normal: {test.normalValue} {test.units}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-white/10">
                        <p className="text-gray-400 text-sm mb-2">Contact Information</p>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-gray-400 text-xs">Patient Phone</p>
                            <p className="text-white font-semibold">{appointment.patient?.phoneNo || 'N/A'}</p>
                          </div>
                          <div>
                            <p className="text-gray-400 text-xs">Center Phone</p>
                            <p className="text-white font-semibold">{appointment.diagnosticCenter?.contactNo || 'N/A'}</p>
                          </div>
                        </div>
                      </div>

                      {appointment.approvalStatus === 'PENDING' && (
                        <div className="mt-4 p-3 glass-dark rounded border border-yellow-500/50">
                          <p className="text-yellow-400 text-sm">
                            ⏳ Your appointment is pending admin approval. You'll be notified once it's reviewed.
                          </p>
                        </div>
                      )}

                      {appointment.approvalStatus === 'APPROVED' && (
                        <div className="mt-4 p-3 glass-dark rounded border border-green-500/50">
                          <p className="text-green-400 text-sm">
                            ✓ Your appointment has been approved. Please arrive on time on the scheduled date.
                          </p>
                        </div>
                      )}

                      {appointment.approvalStatus === 'REJECTED' && (
                        <div className="mt-4 p-3 glass-dark rounded border border-red-500/50">
                          <p className="text-red-400 text-sm">
                            ✗ Your appointment has been rejected. Please book a new appointment.
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
