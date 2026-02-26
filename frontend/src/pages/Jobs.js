import React, { useState } from 'react';
import { 
  Briefcase, Plus, Search, Filter, Calendar, MapPin, 
  DollarSign, Clock, CheckCircle, XCircle, MessageSquare,
  ChevronRight, Trash2, Edit2, Building, Link, Mail, Phone,
  BookOpen, Target, Zap, AlertCircle
} from 'lucide-react';

const jobStatuses = [
  { id: 'wishlist', name: 'Wishlist', color: 'gray', icon: Target },
  { id: 'applied', name: 'Applied', color: 'blue', icon: Zap },
  { id: 'interview', name: 'Interview', color: 'purple', icon: MessageSquare },
  { id: 'offer', name: 'Offer', color: 'green', icon: CheckCircle },
  { id: 'rejected', name: 'Rejected', color: 'red', icon: XCircle },
];

const interviewTypes = [
  'Phone Screen', 'Technical', 'Behavioral', 'System Design', 'Coding', 'HR', 'Final Round'
];

const initialJobs = [
  {
    id: 1,
    company: 'Google',
    position: 'Software Engineer',
    location: 'Mountain View, CA',
    salary: '$150,000 - $200,000',
    status: 'interview',
    appliedDate: '2025-01-15',
    deadline: '2025-02-01',
    notes: 'Prepare for system design round. Focus on scalability.',
    interviews: [
      { type: 'Phone Screen', date: '2025-01-20', status: 'completed', notes: 'Went well, asked about projects' },
      { type: 'Technical', date: '2025-01-28', status: 'upcoming', notes: '' }
    ],
    link: 'https://careers.google.com',
    requirements: ['Data Structures', 'Algorithms', 'System Design']
  },
  {
    id: 2,
    company: 'Amazon',
    position: 'Full Stack Developer',
    location: 'Seattle, WA',
    salary: '$130,000 - $180,000',
    status: 'applied',
    appliedDate: '2025-01-18',
    deadline: '2025-02-15',
    notes: 'Focus on Leadership Principles.',
    interviews: [],
    link: 'https://amazon.jobs',
    requirements: ['React', 'Node.js', 'AWS']
  },
  {
    id: 3,
    company: 'Meta',
    position: 'Frontend Engineer',
    location: 'Menlo Park, CA',
    salary: '$140,000 - $190,000',
    status: 'wishlist',
    appliedDate: '',
    deadline: '2025-03-01',
    notes: 'Need to update resume first.',
    interviews: [],
    link: 'https://metacareers.com',
    requirements: ['React', 'JavaScript', 'CSS']
  }
];

const statusColorMap = {
  gray: { bg: 'bg-gray-100 dark:bg-gray-700', text: 'text-gray-600 dark:text-gray-300', badge: 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300' },
  blue: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-600 dark:text-blue-400', badge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' },
  purple: { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-600 dark:text-purple-400', badge: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400' },
  green: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-600 dark:text-green-400', badge: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' },
  red: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-600 dark:text-red-400', badge: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' },
};

const Jobs = () => {
  const [jobs, setJobs] = useState(initialJobs);
  const [selectedJob, setSelectedJob] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newJob, setNewJob] = useState({
    company: '',
    position: '',
    location: '',
    salary: '',
    status: 'wishlist',
    link: '',
    notes: ''
  });

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.position.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusCount = (status) => jobs.filter(j => j.status === status).length;

  const addJob = () => {
    const job = {
      ...newJob,
      id: Date.now(),
      appliedDate: newJob.status === 'applied' ? new Date().toISOString().split('T')[0] : '',
      deadline: '',
      interviews: [],
      requirements: []
    };
    setJobs([...jobs, job]);
    setShowAddModal(false);
    setNewJob({ company: '', position: '', location: '', salary: '', status: 'wishlist', link: '', notes: '' });
  };

  const updateJobStatus = (jobId, newStatus) => {
    setJobs(jobs.map(job => 
      job.id === jobId ? { ...job, status: newStatus } : job
    ));
  };

  const deleteJob = (jobId) => {
    setJobs(jobs.filter(job => job.id !== jobId));
    if (selectedJob?.id === jobId) setSelectedJob(null);
  };

  const addInterview = (jobId, type) => {
    setJobs(jobs.map(job => {
      if (job.id === jobId) {
        return {
          ...job,
          interviews: [...job.interviews, { type, date: '', status: 'upcoming', notes: '' }]
        };
      }
      return job;
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-6 md:py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Job Applications</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Track your applications and interview prep</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Job
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 md:gap-4 mb-6 md:mb-8">
          {jobStatuses.map(status => {
            const Icon = status.icon;
            return (
              <div
                key={status.id}
                onClick={() => setStatusFilter(status.id)}
                className={`bg-white dark:bg-gray-800 rounded-xl p-4 cursor-pointer transition-all hover:shadow-md ${
                  statusFilter === status.id ? 'ring-2 ring-blue-500' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-lg ${statusColorMap[status.color]?.bg || 'bg-gray-100 dark:bg-gray-700'}`}>
                    <Icon className={`w-5 h-5 ${statusColorMap[status.color]?.text || 'text-gray-600 dark:text-gray-300'}`} />
                  </div>
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">{getStatusCount(status.id)}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">{status.name}</p>
              </div>
            );
          })}
        </div>

        {/* Search and Filter */}          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-4 md:mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search companies or positions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white"
          >
            <option value="all">All Status</option>
            {jobStatuses.map(status => (
              <option key={status.id} value={status.id}>{status.name}</option>
            ))}
          </select>
        </div>

        {/* Jobs List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div className="md:col-span-1 space-y-3 md:space-y-4">
            {filteredJobs.length === 0 ? (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-8 text-center">
                <Briefcase className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500 dark:text-gray-400">No jobs found</p>
              </div>
            ) : (
              filteredJobs.map(job => {
                const status = jobStatuses.find(s => s.id === job.status);
                const StatusIcon = status.icon;
                return (
                  <div
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    className={`bg-white dark:bg-gray-800 rounded-xl p-5 cursor-pointer transition-all hover:shadow-md ${
                      selectedJob?.id === job.id ? 'ring-2 ring-blue-500' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                        <Building className="w-6 h-6 text-white" />
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColorMap[status.color]?.badge || 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
                        <StatusIcon className="w-3 h-3 inline mr-1" />
                        {status.name}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{job.position}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{job.company}</p>
                    <div className="flex items-center gap-3 mt-3 text-xs text-gray-500 dark:text-gray-400">
                      {job.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {job.location}
                        </span>
                      )}
                      {job.interviews.length > 0 && (
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-3 h-3" />
                          {job.interviews.length} interview(s)
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Job Details */}
          <div className="md:col-span-2">
            {selectedJob ? (
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 md:p-6 shadow-sm">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{selectedJob.position}</h2>
                    <p className="text-gray-600 dark:text-gray-400 flex items-center gap-2 mt-1">
                      <Building className="w-4 h-4" />
                      {selectedJob.company}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <select
                      value={selectedJob.status}
                      onChange={(e) => updateJobStatus(selectedJob.id, e.target.value)}
                      className="px-3 py-2 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg text-sm"
                    >
                      {jobStatuses.map(s => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                    <button
                      onClick={() => deleteJob(selectedJob.id)}
                      className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Job Info */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {selectedJob.location && (
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                      <MapPin className="w-5 h-5 text-gray-400 mb-1" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">Location</p>
                      <p className="font-medium text-gray-900 dark:text-white">{selectedJob.location}</p>
                    </div>
                  )}
                  {selectedJob.salary && (
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                      <DollarSign className="w-5 h-5 text-gray-400 mb-1" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">Salary</p>
                      <p className="font-medium text-gray-900 dark:text-white">{selectedJob.salary}</p>
                    </div>
                  )}
                  {selectedJob.appliedDate && (
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                      <Calendar className="w-5 h-5 text-gray-400 mb-1" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">Applied</p>
                      <p className="font-medium text-gray-900 dark:text-white">{selectedJob.appliedDate}</p>
                    </div>
                  )}
                  {selectedJob.deadline && (
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                      <Clock className="w-5 h-5 text-gray-400 mb-1" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">Deadline</p>
                      <p className="font-medium text-gray-900 dark:text-white">{selectedJob.deadline}</p>
                    </div>
                  )}
                </div>

                {/* Links */}
                {selectedJob.link && (
                  <a
                    href={selectedJob.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-600 hover:underline mb-6"
                  >
                    <Link className="w-4 h-4" />
                    View Job Posting
                  </a>
                )}

                {/* Notes */}
                {selectedJob.notes && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Notes</h3>
                    <p className="text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">{selectedJob.notes}</p>
                  </div>
                )}

                {/* Requirements */}
                {selectedJob.requirements?.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Skills to Prepare</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedJob.requirements.map((req, idx) => (
                        <span key={idx} className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-sm">
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Interviews */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Interviews</h3>
                    <div className="flex gap-2">
                      <select
                        onChange={(e) => e.target.value && addInterview(selectedJob.id, e.target.value)}
                        className="px-3 py-1.5 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg text-sm"
                        value=""
                      >
                        <option value="">Add Interview</option>
                        {interviewTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  {selectedJob.interviews.length === 0 ? (
                    <div className="text-center py-8 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                      <MessageSquare className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                      <p className="text-gray-500 dark:text-gray-400">No interviews scheduled</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {selectedJob.interviews.map((interview, idx) => (
                        <div key={idx} className={`p-4 rounded-xl border ${
                          interview.status === 'completed' ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' :
                          interview.status === 'upcoming' ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800' :
                          'bg-gray-50 dark:bg-gray-700/50 border-gray-200 dark:border-gray-600'
                        }`}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className={`p-2 rounded-lg ${
                                interview.status === 'completed' ? 'bg-green-100 dark:bg-green-900/30' :
                                interview.status === 'upcoming' ? 'bg-blue-100 dark:bg-blue-900/30' :
                                'bg-gray-200 dark:bg-gray-600'
                              }`}>
                                {interview.status === 'completed' ? (
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                ) : interview.status === 'upcoming' ? (
                                  <Clock className="w-4 h-4 text-blue-600" />
                                ) : (
                                  <XCircle className="w-4 h-4 text-gray-600" />
                                )}
                              </div>
                              <div>
                                <p className="font-medium text-gray-900 dark:text-white">{interview.type}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{interview.date || 'Date not set'}</p>
                              </div>
                            </div>
                            <select
                              value={interview.status}
                              onChange={(e) => {
                                const updated = [...selectedJob.interviews];
                                updated[idx].status = e.target.value;
                                setJobs(jobs.map(j => j.id === selectedJob.id ? { ...j, interviews: updated } : j));
                                setSelectedJob({ ...selectedJob, interviews: updated });
                              }}
                              className="px-2 py-1 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg text-sm"
                            >
                              <option value="upcoming">Upcoming</option>
                              <option value="completed">Completed</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </div>
                          {interview.notes && (
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 ml-11">{interview.notes}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-12 text-center">
                <Briefcase className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">Select a job to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Job Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Add New Job</h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Company *"
                value={newJob.company}
                onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none placeholder-gray-400"
              />
              <input
                type="text"
                placeholder="Position *"
                value={newJob.position}
                onChange={(e) => setNewJob({ ...newJob, position: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none placeholder-gray-400"
              />
              <input
                type="text"
                placeholder="Location"
                value={newJob.location}
                onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none placeholder-gray-400"
              />
              <input
                type="text"
                placeholder="Salary Range (e.g., $100,000 - $150,000)"
                value={newJob.salary}
                onChange={(e) => setNewJob({ ...newJob, salary: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none placeholder-gray-400"
              />
              <select
                value={newJob.status}
                onChange={(e) => setNewJob({ ...newJob, status: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              >
                {jobStatuses.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
              <input
                type="url"
                placeholder="Job Posting URL"
                value={newJob.link}
                onChange={(e) => setNewJob({ ...newJob, link: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none placeholder-gray-400"
              />
              <textarea
                placeholder="Notes"
                value={newJob.notes}
                onChange={(e) => setNewJob({ ...newJob, notes: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none placeholder-gray-400"
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={addJob}
                disabled={!newJob.company || !newJob.position}
                className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50"
              >
                Add Job
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Jobs;
