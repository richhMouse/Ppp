import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { BarChart3, TrendingUp, Target, Flame, Trophy, BookOpen, BrainCircuit, Calendar } from 'lucide-react';

const Analytics = () => {
  const { user } = useContext(AuthContext);
  const progress = user?.progress || {};

  const completedTopics = progress.completedTopics || [];
  const totalTopics = 32;
  const completionPercentage = Math.round((completedTopics.length / totalTopics) * 100);

  const roadmapProgress = [
    { name: 'DSA', completed: completedTopics.filter(t => 
      ['Arrays & Strings', 'Linked Lists', 'Stacks & Queues', 'Trees', 'Graphs', 'Dynamic Programming', 'Sorting & Searching', 'Greedy Algorithms'].includes(t)
    ).length, total: 8 },
    { name: 'DBMS', completed: completedTopics.filter(t =>
      ['SQL Fundamentals', 'Database Design', 'Normalization', 'Indexing', 'Transactions', 'Concurrency Control', 'Query Optimization', 'NoSQL Basics'].includes(t)
    ).length, total: 8 },
    { name: 'OS', completed: completedTopics.filter(t =>
      ['Process Management', 'Memory Management', 'CPU Scheduling', 'Deadlocks', 'File Systems', 'I/O Management', 'Synchronization', 'Virtualization'].includes(t)
    ).length, total: 8 },
    { name: 'System Design', completed: completedTopics.filter(t =>
      ['Scalability Basics', 'Load Balancing', 'Caching', 'Databases', 'Microservices', 'Message Queues', 'API Design', 'System Patterns'].includes(t)
    ).length, total: 8 }
  ];

  const stats = [
    { label: 'Total Topics Completed', value: completedTopics.length, icon: BookOpen, color: 'bg-blue-500', change: '+2 this week' },
    { label: 'Quizzes Taken', value: progress.totalQuizzesTaken || 0, icon: BrainCircuit, color: 'bg-purple-500', change: '+1 this week' },
    { label: 'Average Score', value: `${progress.averageScore || 0}%`, icon: Trophy, color: 'bg-green-500', change: '+5% improvement' },
    { label: 'Current Streak', value: `${progress.streak || 0} days`, icon: Flame, color: 'bg-orange-500', change: 'Keep it up!' }
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getAdvice = () => {
    if (completionPercentage < 25) {
      return "You're just getting started! Focus on completing one roadmap at a time.";
    } else if (completionPercentage < 50) {
      return "Great progress! Keep consistent with your learning schedule.";
    } else if (completionPercentage < 75) {
      return "Impressive progress! You're well on your way to mastering placement topics.";
    } else {
      return "Excellent work! Focus on quizzes and practice problems to refine your skills.";
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 animated-bg min-h-screen">
      <div className="mb-6 md:mb-8 animate-fade-in">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">{getGreeting()}, {user?.name?.split(' ')[0]}! Here's your progress overview.</p>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="glass-card p-4 md:p-6 rounded-2xl animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <div className={`${stat.color} w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center`}>
                <stat.icon className="h-5 w-5 text-white" />
              </div>
              <span className="text-xs text-green-600 dark:text-green-400 font-medium">{stat.change}</span>
            </div>
            <div className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
            <div className="text-xs md:text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
        {/* Overall Progress */}
        <div className="glass-card p-6 rounded-2xl animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <Target className="h-5 w-5 mr-2 text-blue-600" />
            Overall Progress
          </h3>
          <div className="flex items-center justify-center mb-6">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={`${completionPercentage * 4.4} 440`}
                  className="progress-bar"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold gradient-text">{completionPercentage}%</span>
                <span className="text-sm text-gray-500">Complete</span>
              </div>
            </div>
          </div>
          <p className="text-center text-gray-600 dark:text-gray-400">{getAdvice()}</p>
        </div>

        {/* Roadmap Progress */}
        <div className="glass-card p-6 rounded-2xl animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
            Roadmap Progress
          </h3>
          <div className="space-y-4">
            {roadmapProgress.map((roadmap, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-gray-700 dark:text-gray-300">{roadmap.name}</span>
                  <span className="text-gray-500 dark:text-gray-400">{roadmap.completed}/{roadmap.total}</span>
                </div>
                <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-600 progress-bar rounded-full"
                    style={{ width: `${(roadmap.completed / roadmap.total) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Insights */}
      <div className="glass-card p-4 md:p-6 rounded-2xl animate-slide-up" style={{ animationDelay: '0.4s' }}>
        <h3 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white mb-4 md:mb-6 flex items-center">
          <TrendingUp className="h-5 w-5 mr-2 text-blue-500" />
          Performance Insights
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 p-6 rounded-xl">
            <div className="flex items-center space-x-3 mb-3">
              <Calendar className="h-5 w-5 text-blue-600" />
              <span className="font-semibold text-gray-900 dark:text-white">Study Consistency</span>
            </div>
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">{progress.streak || 0}</div>
            <div className="text-sm text-blue-700 dark:text-blue-300">Day streak</div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 p-6 rounded-xl">
            <div className="flex items-center space-x-3 mb-3">
              <Trophy className="h-5 w-5 text-purple-600" />
              <span className="font-semibold text-gray-900 dark:text-white">Quiz Performance</span>
            </div>
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">{progress.averageScore || 0}%</div>
            <div className="text-sm text-purple-700 dark:text-purple-300">Average score</div>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 p-6 rounded-xl">
            <div className="flex items-center space-x-3 mb-3">
              <Target className="h-5 w-5 text-green-600" />
              <span className="font-semibold text-gray-900 dark:text-white">Topics Mastered</span>
            </div>
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">{completedTopics.length}</div>
            <div className="text-sm text-green-700 dark:text-green-300">Topics completed</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
