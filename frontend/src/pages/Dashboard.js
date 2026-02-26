import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { BookOpen, BrainCircuit, BarChart3, Flame, Trophy, Target, ArrowRight, CheckCircle, Zap } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const progress = user?.progress || {};
  
  const stats = [
    { label: 'Topics Completed', value: progress.completedTopics?.length || 0, icon: CheckCircle, color: 'bg-green-500' },
    { label: 'Quizzes Taken', value: progress.totalQuizzesTaken || 0, icon: BrainCircuit, color: 'bg-blue-500' },
    { label: 'Average Score', value: `${progress.averageScore || 0}%`, icon: Trophy, color: 'bg-purple-500' },
    { label: 'Day Streak', value: progress.streak || 0, icon: Flame, color: 'bg-orange-500' }
  ];

  const quickLinks = [
    { path: '/roadmaps', label: 'Continue Learning', icon: BookOpen, desc: 'Pick up where you left off' },
    { path: '/quizzes', label: 'Take a Quiz', icon: BrainCircuit, desc: 'Test your knowledge' },
    { path: '/analytics', label: 'View Analytics', icon: BarChart3, desc: 'Track your progress' }
  ];

  const recentTopics = [
    { name: 'Data Structures', status: progress.completedTopics?.includes('Data Structures') ? 'Completed' : 'In Progress' },
    { name: 'Algorithms', status: progress.completedTopics?.includes('Algorithms') ? 'Completed' : 'In Progress' },
    { name: 'System Design', status: progress.completedTopics?.includes('System Design') ? 'Completed' : 'Not Started' },
    { name: 'Operating Systems', status: progress.completedTopics?.includes('Operating Systems') ? 'Completed' : 'Not Started' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 animated-bg min-h-screen">
      {/* Welcome Section */}
      <div className="mb-8 animate-fade-in">
        <div className="flex items-center space-x-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20 px-4 py-2 rounded-full w-fit mb-4">
          <Zap className="h-4 w-4 text-blue-500" />
          <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">Keep up the great work!</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
          Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0]}</span>! 👋
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Ready to continue your placement prep journey?</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="glass-card p-4 md:p-6 rounded-2xl animate-slide-up hover:scale-[1.03] transition-all duration-300"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className={`${stat.color} w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center mb-3 md:mb-4 shadow-lg`}>
              <stat.icon className="h-5 w-5 md:h-6 md:w-6 text-white" />
            </div>
            <div className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
            <div className="text-xs md:text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
        {quickLinks.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className="glass-card p-6 rounded-2xl topic-card transition-all duration-300 group animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 w-12 h-12 rounded-xl flex items-center justify-center mb-4 neon-glow">
                  <link.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{link.label}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{link.desc}</p>
              </div>
              <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
            </div>
          </Link>
        ))}
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <div className="glass-card p-6 rounded-2xl animate-slide-up hover:scale-[1.01] transition-transform duration-300" style={{ animationDelay: '0.3s' }}>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Target className="h-5 w-5 mr-2 text-blue-500" />
            Learning Progress
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600 dark:text-gray-400">Overall Completion</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {Math.round((progress.completedTopics?.length || 0) / 10 * 100)}%
                </span>
              </div>
              <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 progress-bar rounded-full"
                  style={{ width: `${Math.min((progress.completedTopics?.length || 0) / 10 * 100, 100)}%` }}
                ></div>
              </div>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Complete 10 topics to unlock more features!
            </p>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl animate-slide-up hover:scale-[1.01] transition-transform duration-300" style={{ animationDelay: '0.4s' }}>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <BookOpen className="h-5 w-5 mr-2 text-blue-500" />
            Recent Topics
          </h3>
          <div className="space-y-3">
            {recentTopics.map((topic, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors">
                <span className="font-medium text-gray-700 dark:text-gray-300">{topic.name}</span>
                <span className={`text-sm px-3 py-1 rounded-full ${
                  topic.status === 'Completed' 
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                    : topic.status === 'In Progress'
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                    : 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400'
                }`}>
                  {topic.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
