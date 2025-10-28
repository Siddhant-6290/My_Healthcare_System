import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { appointmentAPI, patientAPI, centerAPI, testAPI } from '../services/api';
import {
  Calendar,
  User,
  Building2,
  FlaskConical,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Plus,
  Trash2,
} from 'lucide-react';

const BookAppointment = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [patients, setPatients] = useState([]);
  const [centers, setCenters] = useState([]);
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    patientId: '',
    diagnosticCenterId: '',
    testIds: [],
    appointmentDate: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [patientsRes, centersRes, testsRes] = await Promise.all([
        patientAPI.getAll(),
        centerAPI.getAll(),
        testAPI.getAll(),
      ]);
      setPatients(patientsRes.data);
      setCenters(centersRes.data);
      setTests(testsRes.data);
    } catch (error) {
      setError('Failed to load data');
      console.error('Error fetching data:', error);
    }
  };

  const handleTestToggle = (testId) => {
    setFormData((prev) => ({
      ...prev,
      testIds: prev.testIds.includes(testId)
        ? prev.testIds.filter((id) => id !== testId)
        : [...prev.testIds, testId],
    }));
  };

  const getTotalCost = () => {
    return tests
      .filter((test) => formData.testIds.includes(test.id))
      .reduce((sum, test) => sum + test.testPrice, 0)
      .toFixed(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await appointmentAPI.create({
        ...formData,
        testIds: formData.testIds.map(id => parseInt(id)),
      });
      setSuccess(true);
      setTimeout(() => {
        navigate('/customer-dashboard');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to book appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (step === 1 && !formData.patientId) {
      setError('Please select a patient');
      return;
    }
    if (step === 2 && !formData.diagnosticCenterId) {
      setError('Please select a diagnostic center');
      return;
    }
    if (step === 3 && formData.testIds.length === 0) {
      setError('Please select at least one test');
      return;
    }
    setError('');
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
    setError('');
  };

  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Book Your <span className="gradient-text">Appointment</span>
          </h1>
          <p className="text-gray-400">Schedule your diagnostic tests in 4 simple steps</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {[
              { num: 1, label: 'Patient', icon: User },
              { num: 2, label: 'Center', icon: Building2 },
              { num: 3, label: 'Tests', icon: FlaskConical },
              { num: 4, label: 'Confirm', icon: Calendar },
            ].map((item, index) => (
              <React.Fragment key={item.num}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center transition-all font-semibold text-lg ${
                      step >= item.num
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                        : 'glass text-gray-400'
                    }`}
                  >
                    {step > item.num ? <CheckCircle className="h-6 w-6" /> : item.num}
                  </div>
                  <span
                    className={`mt-2 text-xs sm:text-sm font-semibold ${
                      step >= item.num ? 'text-white' : 'text-gray-400'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                {index < 3 && (
                  <div
                    className={`flex-1 h-1 mx-2 sm:mx-4 rounded transition-all ${
                      step > item.num ? 'bg-gradient-to-r from-blue-500 to-purple-600' : 'bg-white/10'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 glass-dark rounded-xl border border-red-500/50 flex items-center space-x-2 text-red-400">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 glass-dark rounded-xl border border-green-500/50 flex items-center space-x-2 text-green-400">
            <CheckCircle className="h-5 w-5 flex-shrink-0" />
            <span>Appointment booked successfully! Redirecting...</span>
          </div>
        )}

        {/* Form */}
        <div className="glass-dark p-8 rounded-2xl border border-white/10">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Select Patient */}
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white mb-6">Select Patient</h2>
                {patients.length === 0 ? (
                  <div className="text-center py-12">
                    <User className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-400 mb-4">No patients found</p>
                    <button
                      type="button"
                      onClick={() => navigate('/customer-dashboard')}
                      className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                    >
                      Back to Dashboard
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {patients.map((patient) => (
                      <div
                        key={patient.patientId}
                        onClick={() => {
                          setFormData({ ...formData, patientId: patient.patientId });
                          setError('');
                        }}
                        className={`p-6 rounded-xl cursor-pointer transition-all ${
                          formData.patientId === patient.patientId
                            ? 'bg-gradient-to-r from-blue-500/20 to-purple-600/20 border-2 border-purple-500'
                            : 'glass border border-white/10 hover:border-purple-500/50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-xl font-semibold text-white">
                              {patient.name}
                            </h3>
                            <p className="text-gray-400 text-sm mt-1">
                              Age: {patient.age} • Gender: {patient.gender}
                            </p>
                            <p className="text-gray-400 text-sm">
                              Phone: {patient.phoneNo}
                            </p>
                          </div>
                          {formData.patientId === patient.patientId && (
                            <CheckCircle className="h-8 w-8 text-green-400 flex-shrink-0" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Select Center */}
            {step === 2 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white mb-6">Select Diagnostic Center</h2>
                <div className="grid grid-cols-1 gap-4">
                  {centers.map((center) => (
                    <div
                      key={center.id}
                      onClick={() => {
                        setFormData({ ...formData, diagnosticCenterId: center.id });
                        setError('');
                      }}
                      className={`p-6 rounded-xl cursor-pointer transition-all ${
                        formData.diagnosticCenterId === center.id
                          ? 'bg-gradient-to-r from-blue-500/20 to-purple-600/20 border-2 border-purple-500'
                          : 'glass border border-white/10 hover:border-purple-500/50'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-white mb-2">
                            {center.name}
                          </h3>
                          <p className="text-gray-400 text-sm mb-2">{center.address}</p>
                          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-sm text-gray-400">
                            <span>📞 {center.contactNo}</span>
                            <span>✉️ {center.contactEmail}</span>
                          </div>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {center.servicesOffered?.slice(0, 3).map((service, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs"
                              >
                                {service}
                              </span>
                            ))}
                            {center.servicesOffered?.length > 3 && (
                              <span className="px-3 py-1 bg-gray-500/20 text-gray-400 rounded-full text-xs">
                                +{center.servicesOffered.length - 3} more
                              </span>
                            )}
                          </div>
                        </div>
                        {formData.diagnosticCenterId === center.id && (
                          <CheckCircle className="h-8 w-8 text-green-400 flex-shrink-0" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Select Tests */}
            {step === 3 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white mb-6">Select Tests</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tests.map((test) => (
                    <div
                      key={test.id}
                      onClick={() => {
                        handleTestToggle(test.id);
                        setError('');
                      }}
                      className={`p-6 rounded-xl cursor-pointer transition-all ${
                        formData.testIds.includes(test.id)
                          ? 'bg-gradient-to-r from-blue-500/20 to-purple-600/20 border-2 border-purple-500'
                          : 'glass border border-white/10 hover:border-purple-500/50'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-white mb-2">
                            {test.testName}
                          </h3>
                          <div className="space-y-1 text-sm text-gray-400 mb-3">
                            <p>Normal Value: <span className="text-gray-300">{test.normalValue}</span></p>
                            <p>Units: <span className="text-gray-300">{test.units}</span></p>
                          </div>
                          <div className="text-2xl font-bold text-purple-400">
                            ₹{test.testPrice}
                          </div>
                        </div>
                        {formData.testIds.includes(test.id) && (
                          <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {formData.testIds.length > 0 && (
                  <div className="mt-6 p-6 glass rounded-xl border border-purple-500/50">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-semibold text-white">Selected Tests:</span>
                      <span className="text-sm text-gray-400">{formData.testIds.length} test(s)</span>
                    </div>
                    <div className="space-y-2 mb-4">
                      {formData.testIds.map((testId) => {
                        const test = tests.find(t => t.id === testId);
                        return (
                          <div key={testId} className="flex items-center justify-between p-2 bg-white/5 rounded">
                            <span className="text-white text-sm">{test?.testName}</span>
                            <span className="text-purple-400 font-semibold">₹{test?.testPrice}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="border-t border-white/20 pt-4 flex items-center justify-between">
                      <span className="text-lg font-semibold text-white">Total Cost:</span>
                      <span className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        ₹{getTotalCost()}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Confirm */}
            {step === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white mb-6">Confirm Your Appointment</h2>

                {/* Date Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Select Appointment Date
                  </label>
                  <input
                    type="date"
                    value={formData.appointmentDate}
                    onChange={(e) => {
                      setFormData({ ...formData, appointmentDate: e.target.value });
                      setError('');
                    }}
                    min={getMinDate()}
                    required
                    className="w-full px-4 py-3 glass border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                  />
                  <p className="text-gray-400 text-xs mt-2">Select a date for your appointment (minimum tomorrow)</p>
                </div>

                {/* Summary */}
                <div className="glass-dark p-6 rounded-xl border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4">Booking Summary</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between pb-4 border-b border-white/10">
                      <span className="text-gray-400">Patient:</span>
                      <span className="text-white font-semibold">
                        {patients.find((p) => p.patientId === formData.patientId)?.name}
                      </span>
                    </div>
                    <div className="flex justify-between pb-4 border-b border-white/10">
                      <span className="text-gray-400">Diagnostic Center:</span>
                      <span className="text-white font-semibold">
                        {centers.find((c) => c.id === formData.diagnosticCenterId)?.name}
                      </span>
                    </div>
                    <div className="flex justify-between pb-4 border-b border-white/10">
                      <span className="text-gray-400">Appointment Date:</span>
                      <span className="text-white font-semibold">
                        {formData.appointmentDate
                          ? new Date(formData.appointmentDate).toLocaleDateString('en-US', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })
                          : 'Not selected'}
                      </span>
                    </div>
                    <div className="flex justify-between pb-4 border-b border-white/10">
                      <span className="text-gray-400">Number of Tests:</span>
                      <span className="text-white font-semibold">
                        {formData.testIds.length}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2">
                      <span className="text-gray-300 font-semibold">Total Amount:</span>
                      <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        ₹{getTotalCost()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tests List */}
                <div className="glass-dark p-6 rounded-xl border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4">Selected Tests</h3>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {formData.testIds.map((testId) => {
                      const test = tests.find(t => t.id === testId);
                      return (
                        <div key={testId} className="flex items-center justify-between p-3 glass rounded">
                          <span className="text-white">{test?.testName}</span>
                          <span className="text-purple-400 font-semibold">₹{test?.testPrice}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="glass-dark p-4 rounded-xl border border-yellow-500/50">
                  <p className="text-yellow-400 text-sm flex items-start space-x-2">
                    <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    <span>
                      Your appointment will be pending admin approval. You will be notified once it's reviewed and approved.
                    </span>
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 gap-4">
              {step > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-6 py-3 glass rounded-xl text-white hover:bg-white/20 transition-all flex items-center space-x-2 font-semibold"
                >
                  <ArrowLeft className="h-5 w-5" />
                  <span>Previous</span>
                </button>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="ml-auto px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all flex items-center space-x-2"
                >
                  <span>Next Step</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading || !formData.appointmentDate || success}
                  className="ml-auto px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Booking...</span>
                    </>
                  ) : success ? (
                    <>
                      <CheckCircle className="h-5 w-5" />
                      <span>Booked!</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-5 w-5" />
                      <span>Confirm Booking</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Step Indicator */}
        <div className="text-center mt-8 text-gray-400 text-sm">
          Step {step} of 4
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;