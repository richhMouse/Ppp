import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getAdminStats, getAdminUsers, updateAdminUser, deleteAdminUser, toggleAdminRole } from '../utils/api';
import {
  Shield, Users, Activity, TrendingUp, Brain, Trophy, Flame, Target,
  Search, ChevronLeft, ChevronRight, Trash2, Edit3, UserCheck, UserX,
  X, Save, RefreshCw, Crown, Clock, BarChart3, Eye
} from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [actionLoading, setActionLoading] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [page, search, roleFilter, sort]);

  useEffect(() => {
    if (success || error) {
      const timer = setTimeout(() => {
        setSuccess('');
        setError('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [success, error]);

  const fetchStats = async () => {
    try {
      const { data } = await getAdminStats();
      setStats(data);
    } catch (err) {
      setError('Failed to load stats');
    }
  };

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await getAdminUsers({ search, role: roleFilter, sort, page, limit: 15 });
      setUsers(data.users);
      setTotal(data.total);
      setPages(data.pages);
    } catch (err) {
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (userId, userName) => {
    if (!window.confirm(`Are you sure you want to delete ${userName}? This action cannot be undone.`)) return;
    setActionLoading(userId);
    try {
      await deleteAdminUser(userId);
      setSuccess(`${userName} has been deleted`);
      fetchUsers();
      fetchStats();
      if (selectedUser?._id === userId) setSelectedUser(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete user');
    } finally {
      setActionLoading('');
    }
  };

  const handleToggleAdmin = async (userId, userName) => {
    setActionLoading(userId);
    try {
      const { data } = await toggleAdminRole(userId);
      setSuccess(`${userName} is now ${data.role === 'admin' ? 'an admin' : 'a regular user'}`);
      fetchUsers();
      fetchStats();
      if (selectedUser?._id === userId) {
        setSelectedUser(prev => ({ ...prev, role: data.role }));
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to toggle admin status');
    } finally {
      setActionLoading('');
    }
  };

  const handleEditStart = (u) => {
    setEditingUser(u._id);
    setEditForm({ name: u.name, email: u.email, bio: u.bio || '', role: u.role });
  };

  const handleEditSave = async (userId) => {
    setActionLoading(userId);
    try {
      await updateAdminUser(userId, editForm);
      setSuccess('User updated successfully');
      setEditingUser(null);
      fetchUsers();
      if (selectedUser?._id === userId) {
        setSelectedUser(prev => ({ ...prev, ...editForm }));
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update user');
    } finally {
      setActionLoading('');
    }
  };

  const handleRefresh = () => {
    fetchStats();
    fetchUsers();
  };

  const formatDate = (date) => {
    if (!date) return 'Never';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric'
    });
  };

  const formatTimeAgo = (date) => {
    if (!date) return 'Never';
    const diff = Date.now() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    return formatDate(date);
  };

  const statCards = stats ? [
    { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'from-blue-500 to-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Active (7d)', value: stats.activeUsers, icon: Activity, color: 'from-green-500 to-green-600', bg: 'bg-green-50 dark:bg-green-900/20' },
    { label: 'New This Month', value: stats.newUsersThisMonth, icon: TrendingUp, color: 'from-purple-500 to-purple-600', bg: 'bg-purple-50 dark:bg-purple-900/20' },
    { label: 'Total Admins', value: stats.totalAdmins, icon: Shield, color: 'from-red-500 to-red-600', bg: 'bg-red-50 dark:bg-red-900/20' },
    { label: 'Quizzes Taken', value: stats.totalQuizzesTaken, icon: Brain, color: 'from-indigo-500 to-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
    { label: 'Avg Score', value: `${stats.platformAvgScore}%`, icon: Trophy, color: 'from-yellow-500 to-yellow-600', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
    { label: 'Topics Completed', value: stats.totalTopicsCompleted, icon: Target, color: 'from-pink-500 to-pink-600', bg: 'bg-pink-50 dark:bg-pink-900/20' },
    { label: 'Best Streak', value: `${stats.maxStreak} days`, icon: Flame, color: 'from-orange-500 to-orange-600', bg: 'bg-orange-50 dark:bg-orange-900/20' },
  ] : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 animated-bg min-h-screen">
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center space-x-2 bg-gradient-to-r from-red-500/10 to-purple-500/10 dark:from-red-500/20 dark:to-purple-500/20 px-4 py-2 rounded-full w-fit mb-4">
              <Shield className="h-4 w-4 text-red-500" />
              <span className="text-sm text-red-600 dark:text-red-400 font-medium">Admin Control Panel</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Admin <span className="gradient-text">Dashboard</span>
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Manage users, monitor activity, and oversee the platform</p>
          </div>
          <button
            onClick={handleRefresh}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            <span className="text-sm font-medium">Refresh</span>
          </button>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-xl flex items-center justify-between animate-fade-in">
          <span>{error}</span>
          <button onClick={() => setError('')}><X className="h-4 w-4" /></button>
        </div>
      )}
      {success && (
        <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 rounded-xl flex items-center justify-between animate-fade-in">
          <span>{success}</span>
          <button onClick={() => setSuccess('')}><X className="h-4 w-4" /></button>
        </div>
      )}

      {/* Stats Grid */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8">
          {statCards.map((stat, index) => (
            <div
              key={index}
              className={`glass-card p-4 md:p-5 rounded-2xl animate-slide-up hover:scale-[1.03] transition-all duration-300`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className={`bg-gradient-to-r ${stat.color} w-10 h-10 rounded-xl flex items-center justify-center mb-3 shadow-lg`}>
                <stat.icon className="h-5 w-5 text-white" />
              </div>
              <div className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Users Table - Takes 2 cols */}
        <div className="lg:col-span-2">
          <div className="glass-card rounded-2xl overflow-hidden">
            {/* Table Header / Filters */}
            <div className="p-4 md:p-5 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-500" />
                  All Users ({total})
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={search}
                    onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                    className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                <select
                  value={roleFilter}
                  onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
                  className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="all">All Roles</option>
                  <option value="user">Users</option>
                  <option value="admin">Admins</option>
                </select>
                <select
                  value={sort}
                  onChange={(e) => { setSort(e.target.value); setPage(1); }}
                  className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="newest">Newest First</option>
                  <option value="name">Name A-Z</option>
                  <option value="score">Top Scorers</option>
                  <option value="active">Recently Active</option>
                </select>
              </div>
            </div>

            {/* Users List */}
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {loading ? (
                <div className="p-12 text-center">
                  <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
                  <p className="text-gray-500 mt-3 text-sm">Loading users...</p>
                </div>
              ) : users.length === 0 ? (
                <div className="p-12 text-center">
                  <Users className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500">No users found</p>
                </div>
              ) : (
                users.map((u) => (
                  <div key={u._id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    {editingUser === u._id ? (
                      /* Edit Mode */
                      <div className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={editForm.name}
                            onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                            className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Name"
                          />
                          <input
                            type="email"
                            value={editForm.email}
                            onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                            className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Email"
                          />
                        </div>
                        <input
                          type="text"
                          value={editForm.bio}
                          onChange={(e) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
                          className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Bio"
                        />
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditSave(u._id)}
                            disabled={actionLoading === u._id}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm transition-colors disabled:opacity-50"
                          >
                            <Save className="h-3.5 w-3.5" /> Save
                          </button>
                          <button
                            onClick={() => setEditingUser(null)}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg text-sm transition-colors"
                          >
                            <X className="h-3.5 w-3.5" /> Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* View Mode */
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-semibold text-sm">
                            {u.name?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-900 dark:text-white truncate">{u.name}</span>
                            {u.role === 'admin' && (
                              <span className="px-1.5 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs font-medium rounded-full flex items-center gap-0.5">
                                <Crown className="h-3 w-3" /> Admin
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{u.email}</p>
                        </div>
                        <div className="hidden md:flex items-center gap-4 text-center">
                          <div>
                            <p className="text-xs text-gray-400">Quizzes</p>
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">{u.progress?.totalQuizzesTaken || 0}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-400">Score</p>
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">{u.progress?.averageScore || 0}%</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-400">Streak</p>
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">{u.progress?.streak || 0}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setSelectedUser(u)}
                            className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleEditStart(u)}
                            className="p-2 text-gray-400 hover:text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
                            title="Edit User"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleToggleAdmin(u._id, u.name)}
                            disabled={actionLoading === u._id || u._id === user?._id}
                            className={`p-2 rounded-lg transition-colors disabled:opacity-30 ${
                              u.role === 'admin'
                                ? 'text-gray-400 hover:text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20'
                                : 'text-gray-400 hover:text-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20'
                            }`}
                            title={u.role === 'admin' ? 'Remove Admin' : 'Make Admin'}
                          >
                            {u.role === 'admin' ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}
                          </button>
                          <button
                            onClick={() => handleDelete(u._id, u.name)}
                            disabled={actionLoading === u._id || u._id === user?._id}
                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors disabled:opacity-30"
                            title="Delete User"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Pagination */}
            {pages > 1 && (
              <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <p className="text-sm text-gray-500">
                  Page {page} of {pages}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-30 transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setPage(p => Math.min(pages, p + 1))}
                    disabled={page === pages}
                    className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-30 transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Selected User Detail */}
          {selectedUser ? (
            <div className="glass-card rounded-2xl p-5 animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Eye className="h-4 w-4 text-blue-500" /> User Details
                </h3>
                <button onClick={() => setSelectedUser(null)} className="text-gray-400 hover:text-gray-600">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="text-center mb-4">
                <div className="h-16 w-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-2xl">
                    {selectedUser.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white">{selectedUser.name}</h4>
                <p className="text-sm text-gray-500">{selectedUser.email}</p>
                <span className={`inline-block mt-2 px-2 py-0.5 text-xs font-medium rounded-full ${
                  selectedUser.role === 'admin'
                    ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                    : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                }`}>
                  {selectedUser.role?.toUpperCase()}
                </span>
              </div>
              <div className="space-y-3">
                {selectedUser.bio && (
                  <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <p className="text-xs text-gray-400 mb-1">Bio</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{selectedUser.bio}</p>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-center">
                    <p className="text-xs text-gray-400">Quizzes</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">{selectedUser.progress?.totalQuizzesTaken || 0}</p>
                  </div>
                  <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-center">
                    <p className="text-xs text-gray-400">Avg Score</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">{selectedUser.progress?.averageScore || 0}%</p>
                  </div>
                  <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-center">
                    <p className="text-xs text-gray-400">Streak</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">{selectedUser.progress?.streak || 0}</p>
                  </div>
                  <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-center">
                    <p className="text-xs text-gray-400">Topics</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">{selectedUser.progress?.completedTopics?.length || 0}</p>
                  </div>
                </div>
                {selectedUser.skills?.length > 0 && (
                  <div>
                    <p className="text-xs text-gray-400 mb-2">Skills</p>
                    <div className="flex flex-wrap gap-1">
                      {selectedUser.skills.map((skill, i) => (
                        <span key={i} className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="text-xs text-gray-400 space-y-1">
                  <p>Joined: {formatDate(selectedUser.createdAt)}</p>
                  <p>Last Active: {formatTimeAgo(selectedUser.progress?.lastActive)}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-5">
              <div className="text-center py-6">
                <Eye className="h-10 w-10 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                <p className="text-sm text-gray-400">Click the eye icon on any user to view their details</p>
              </div>
            </div>
          )}

          {/* Recent Activity */}
          <div className="glass-card rounded-2xl p-5">
            <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
              <Clock className="h-4 w-4 text-green-500" /> Recent Activity
            </h3>
            <div className="space-y-3">
              {stats?.recentActivity?.slice(0, 8).map((u, i) => (
                <div
                  key={u._id || i}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedUser(u)}
                >
                  <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-medium text-xs">
                      {u.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{u.name}</p>
                    <p className="text-xs text-gray-400">{formatTimeAgo(u.progress?.lastActive)}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {u.progress?.streak > 0 && (
                      <span className="flex items-center gap-0.5 text-xs text-orange-500">
                        <Flame className="h-3 w-3" /> {u.progress.streak}
                      </span>
                    )}
                  </div>
                </div>
              )) || (
                <p className="text-sm text-gray-400 text-center py-4">No recent activity</p>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="glass-card rounded-2xl p-5">
            <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
              <BarChart3 className="h-4 w-4 text-purple-500" /> Platform Health
            </h3>
            {stats && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-500">User Engagement</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {stats.totalUsers > 0 ? Math.round(stats.activeUsers / stats.totalUsers * 100) : 0}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all duration-500"
                      style={{ width: `${stats.totalUsers > 0 ? Math.min(Math.round(stats.activeUsers / stats.totalUsers * 100), 100) : 0}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-500">Avg Quiz Score</span>
                    <span className="font-medium text-gray-900 dark:text-white">{stats.platformAvgScore}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-400 to-purple-600 rounded-full transition-all duration-500"
                      style={{ width: `${stats.platformAvgScore}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-500">Growth (30d)</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      +{stats.newUsersThisMonth} users
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-400 to-pink-600 rounded-full transition-all duration-500"
                      style={{ width: `${stats.totalUsers > 0 ? Math.min(Math.round(stats.newUsersThisMonth / stats.totalUsers * 100), 100) : 0}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
