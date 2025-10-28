import React, { useState, useEffect } from 'react';
import { testResultAPI, appointmentAPI } from '../services/api';
import { AlertCircle } from 'lucide-react';
import {
  FileText,
  Activity,
  TrendingUp,
  TrendingDown,
  Minus,
  Calendar,
  User,
  Building2,
  Download,
  Filter,
  MoreVertical,
} from 'lucide-react';

const TestResults = () => {
  const [results, setResults] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedResult, setSelectedResult] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [resultsRes, appointmentsRes] = await Promise.all([
        testResultAPI.getAll(),
        appointmentAPI.getAll(),
      ]);
      setResults(resultsRes.data);
      setAppointments(appointmentsRes.data.filter(apt => apt.approvalStatus === 'APPROVED'));
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getResultIcon = (condition) => {
    const lower = condition?.toLowerCase() || '';
    if (lower.includes('normal')) return <Minus className="h-5 w-5 text-green-400" />;
    if (lower.includes('high') || lower.includes('elevated')) return <TrendingUp className="h-5 w-5 text-red-400" />;
    if (lower.includes('low')) return <TrendingDown className="h-5 w-5 text-yellow-400" />;
    return <Activity className="h-5 w-5 text-blue-400" />;
  };

  const getResultColor = (condition) => {
    const lower = condition?.toLowerCase() || '';
    if (lower.includes('normal')) return 'border-green-500/50 bg-green-500/10';
    if (lower.includes('high') || lower.includes('elevated')) return 'border-red-500/50 bg-red-500/10';
    if (lower.includes('low')) return 'border-yellow-500/50 bg-yellow-500/10';
    return 'border-blue-500/50 bg-blue-500/10';
  };

  const getResultStatus = (condition) => {
    const lower = condition?.toLowerCase() || '';
    if (lower.includes('normal')) return 'Normal';
    if (lower.includes('high') || lower.includes('elevated')) return 'Elevated';
    if (lower.includes('low')) return 'Low';
    return 'Review Needed';
  };

  const getFilteredResults = () => {
    let filtered = results;

    if (filter === 'normal') {
      filtered = filtered.filter(r => r.condition?.toLowerCase().includes('normal'));
    } else if (filter === 'abnormal') {
      filtered = filtered.filter(r => !r.condition?.toLowerCase().includes('normal'));
    }

    if (searchTerm) {
      filtered = filtered.filter(r =>
        r.appointment?.patient?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.appointment?.diagnosticCenter?.name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  };

  const downloadReport = (result) => {
    const reportData = `
DIAGNOSTIC TEST RESULT REPORT
=============================

Test Result ID: ${result.id}
Appointment ID: ${result.appointment?.id}

PATIENT INFORMATION
-------------------
Name: ${result.appointment?.patient?.name || 'N/A'}
Age: ${result.appointment?.patient?.age || 'N/A'}
Gender: ${result.appointment?.patient?.gender || 'N/A'}
Phone: ${result.appointment?.patient?.phoneNo || 'N/A'}

DIAGNOSTIC CENTER
-----------------
Name: ${result.appointment?.diagnosticCenter?.name || 'N/A'}
Address: ${result.appointment?.diagnosticCenter?.address || 'N/A'}
Contact: ${result.appointment?.diagnosticCenter?.contactNo || 'N/A'}
Email: ${result.appointment?.diagnosticCenter?.contactEmail || 'N/A'}

TEST RESULTS
------------
Test Reading: ${result.testReading}
Condition: ${result.condition}
Status: ${getResultStatus(result.condition)}
Appointment Date: ${result.appointment?.appointmentDate ? new Date(result.appointment.appointmentDate).toLocaleDateString() : 'N/A'}

NOTES
-----
Please consult with your healthcare provider for interpretation of results.
This is an automated report generated on ${new Date().toLocaleDateString()}.
    `;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(reportData));
    element.setAttribute('download', `test-report-${result.id}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  const filteredResults = getFilteredResults();
  const normalCount = results.filter(r => r.condition?.toLowerCase().includes('normal')).length;
  const abnormalCount = results.length - normalCount;

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Test <span className="gradient-text">Results</span>
          </h1>
          <p className="text-gray-400">View and download your diagnostic test results</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="glass-dark p-6 rounded-2xl border border-white/10 card-hover">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-500/20 p-3 rounded-xl">
                <FileText className="h-6 w-6 text-blue-400" />
              </div>
              <span className="text-2xl font-bold text-blue-400">{results.length}</span>
            </div>
            <div className="text-gray-400 text-sm">Total Results</div>
          </div>

          <div className="glass-dark p-6 rounded-2xl border border-white/10 card-hover">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-500/20 p-3 rounded-xl">
                <Activity className="h-6 w-6 text-green-400" />
              </div>
              <span className="text-2xl font-bold text-green-400">{normalCount}</span>
            </div>
            <div className="text-gray-400 text-sm">Normal Results</div>
          </div>

          <div className="glass-dark p-6 rounded-2xl border border-white/10 card-hover">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-red-500/20 p-3 rounded-xl">
                <AlertCircle className="h-6 w-6 text-red-400" />
              </div>
              <span className="text-2xl font-bold text-red-400">{abnormalCount}</span>
            </div>
            <div className="text-gray-400 text-sm">Abnormal Results</div>
          </div>

          <div className="glass-dark p-6 rounded-2xl border border-white/10 card-hover">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-500/20 p-3 rounded-xl">
                <Calendar className="h-6 w-6 text-purple-400" />
              </div>
              <span className="text-2xl font-bold text-purple-400">{appointments.length}</span>
            </div>
            <div className="text-gray-400 text-sm">Completed Tests</div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 glass-dark p-6 rounded-2xl border border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Search Results</label>
              <input
                type="text"
                placeholder="Search by patient name or center..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 glass border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Filter by Status</label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full px-4 py-3 glass border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              >
                <option value="all" className="bg-slate-900">All Results</option>
                <option value="normal" className="bg-slate-900">Normal Only</option>
                <option value="abnormal" className="bg-slate-900">Abnormal Only</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Results Found</label>
              <div className="px-4 py-3 glass border border-white/10 rounded-xl text-white font-semibold">
                {filteredResults.length} Result{filteredResults.length !== 1 ? 's' : ''}
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        {filteredResults.length === 0 ? (
          <div className="glass-dark p-12 rounded-2xl border border-white/10 text-center">
            <FileText className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">No Results Found</h3>
            <p className="text-gray-400">
              {results.length === 0
                ? 'Your test results will appear here once available'
                : 'Try adjusting your search filters'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredResults.map((result) => (
              <div
                key={result.id}
                className={`glass-dark p-6 rounded-2xl border-2 ${getResultColor(result.condition)} card-hover transition-all`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {getResultIcon(result.condition)}
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        Test Result #{result.id}
                      </h3>
                      <p className="text-xs text-gray-400">
                        Appointment #{result.appointment?.id}
                      </p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                    result.condition?.toLowerCase().includes('normal')
                      ? 'bg-green-500/20 text-green-400'
                      : result.condition?.toLowerCase().includes('high')
                      ? 'bg-red-500/20 text-red-400'
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {getResultStatus(result.condition)}
                  </span>
                </div>

                {/* Test Reading */}
                <div className="mb-4 p-4 glass rounded-xl border border-white/10">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Test Reading</span>
                    <span className="text-3xl font-bold text-white">{result.testReading}</span>
                  </div>
                </div>

                {/* Patient Info */}
                <div className="mb-4 p-4 glass rounded-xl border border-white/10">
                  <div className="flex items-center space-x-2 mb-2">
                    <User className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-400 text-sm">Patient</span>
                  </div>
                  <span className="text-white font-semibold">
                    {result.appointment?.patient?.name || 'N/A'}
                  </span>
                </div>

                {/* Center Info */}
                <div className="mb-4 p-4 glass rounded-xl border border-white/10">
                  <div className="flex items-center space-x-2 mb-2">
                    <Building2 className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-400 text-sm">Diagnostic Center</span>
                  </div>
                  <span className="text-white font-semibold">
                    {result.appointment?.diagnosticCenter?.name || 'N/A'}
                  </span>
                </div>

                {/* Date Info */}
                <div className="mb-4 p-4 glass rounded-xl border border-white/10">
                  <div className="flex items-center space-x-2 mb-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-400 text-sm">Appointment Date</span>
                  </div>
                  <span className="text-white font-semibold">
                    {result.appointment?.appointmentDate
                      ? new Date(result.appointment.appointmentDate).toLocaleDateString('en-US', {
                          weekday: 'short',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })
                      : 'N/A'}
                  </span>
                </div>

                {/* Condition Details */}
                <div className="mb-6 p-4 glass rounded-xl border border-white/10">
                  <span className="text-gray-400 text-sm">Condition Details</span>
                  <p className="text-white font-semibold mt-1">{result.condition}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => downloadReport(result)}
                    className="flex-1 py-3 glass rounded-xl text-white hover:bg-white/20 transition-all font-semibold flex items-center justify-center space-x-2"
                  >
                    <Download className="h-5 w-5" />
                    <span>Download Report</span>
                  </button>
                  <button
                    onClick={() => setSelectedResult(selectedResult?.id === result.id ? null : result)}
                    className="px-4 py-3 glass rounded-xl text-white hover:bg-white/20 transition-all"
                  >
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </div>

                {/* Details Expansion */}
                {selectedResult?.id === result.id && (
                  <div className="mt-4 p-4 glass-dark rounded-xl border border-purple-500/50">
                    <h4 className="text-sm font-semibold text-purple-400 mb-3">Additional Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Result ID:</span>
                        <span className="text-white font-mono">{result.id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Patient Phone:</span>
                        <span className="text-white">{result.appointment?.patient?.phoneNo || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Patient Age:</span>
                        <span className="text-white">{result.appointment?.patient?.age || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Center Contact:</span>
                        <span className="text-white text-xs">{result.appointment?.diagnosticCenter?.contactEmail || 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Info Box */}
        {results.length > 0 && (
          <div className="mt-8 glass-dark p-6 rounded-2xl border border-blue-500/50">
            <div className="flex items-start space-x-3">
              <FileText className="h-6 w-6 text-blue-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-white font-semibold mb-1">About Your Results</h3>
                <p className="text-gray-400 text-sm">
                  All test results are confidential and secure. You can download your reports anytime for your records.
                  If you have concerns about your results, please consult with your healthcare provider.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};




export default TestResults;