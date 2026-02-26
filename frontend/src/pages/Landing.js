import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { GraduationCap, BookOpen, BrainCircuit, BarChart3, ArrowRight, Zap, Target, Users, Sun, Moon } from 'lucide-react';

const Landing = () => {
  const { isDark, toggleTheme } = useTheme();
  const features = [
    {
      icon: BookOpen,
      title: 'Structured Roadmaps',
      description: 'Follow expert-designed learning paths for different placement topics'
    },
    {
      icon: BrainCircuit,
      title: 'Practice Quizzes',
      description: 'Test your knowledge with interactive quizzes and track scores'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Visualize your progress and identify areas for improvement'
    },
    {
      icon: Target,
      title: 'Progress Tracking',
      description: 'Stay motivated with streak tracking and completion metrics'
    }
  ];

  const stats = [
    { label: 'Topics Covered', value: '50+' },
    { label: 'Quiz Questions', value: '500+' },
    { label: 'Active Students', value: '10K+' },
    { label: 'Success Rate', value: '95%' }
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Theme Toggle - Fixed Position */}
      <button
        onClick={toggleTheme}
        className="fixed top-6 right-6 p-3 rounded-xl bg-white/20 dark:bg-gray-800/50 backdrop-blur-sm hover:bg-white/30 dark:hover:bg-gray-700/50 transition-all duration-300 z-50 shadow-lg"
      >
        {isDark ? <Sun className="h-6 w-6 text-yellow-400" /> : <Moon className="h-6 w-6 text-gray-600" />}
      </button>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-dark-900 dark:via-gray-900 dark:to-purple-950"></div>
        <div className="absolute top-20 -left-10 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-slow"></div>
        <div className="absolute top-20 -right-10 sm:right-10 w-48 sm:w-72 h-48 sm:h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-slow"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 relative">
          <div className="text-center animate-fade-in">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Zap className="h-4 w-4" />
              <span>Start your placement journey today</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">Master Your</span>
              <br />
              <span className="text-gray-900 dark:text-white">Placement Prep</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10">
              A comprehensive platform to prepare for campus placements with structured roadmaps, 
              practice quizzes, and real-time analytics.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/signup"
                className="btn-primary px-8 py-4 rounded-xl text-white font-semibold text-lg flex items-center space-x-2"
              >
                <span>Get Started Free</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/login"
                className="px-8 py-4 rounded-xl text-gray-700 font-semibold text-lg border-2 border-gray-200 hover:border-blue-500 hover:text-blue-600 transition-all flex items-center space-x-2"
              >
                <span>Sign In</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white dark:bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-gray-500 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-gradient-to-b from-white to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Our platform provides all the tools and resources to help you crack placements
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-card p-6 rounded-2xl topic-card transition-all duration-300 animate-slide-up hover:scale-[1.03]"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 w-14 h-14 rounded-xl flex items-center justify-center mb-4 neon-glow">
                  <feature.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24 bg-gradient-to-r from-blue-600 to-purple-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Ace Your Placements?
          </h2>
          <p className="text-lg md:text-xl text-blue-100 mb-10">
            Join thousands of students who have successfully landed their dream jobs
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center space-x-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all transform hover:scale-105"
          >
            <Users className="h-5 w-5" />
            <span>Join Now - It's Free</span>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl text-white">Placement Preparation Platform</span>
            </div>
            <div className="text-gray-400 text-center md:text-right">
              <p>© 2026 Placement Preparation Platform. All rights reserved.</p>
              <p className="text-sm mt-1">Built for students, by students 🚀</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
