import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { updateProgress } from '../utils/api';
import { BookOpen, CheckCircle, Clock, ChevronRight, Code, Database, Server, Cpu } from 'lucide-react';

const roadmaps = [
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    description: 'Master arrays, linked lists, trees, graphs, and essential algorithms',
    icon: Code,
    color: 'from-blue-500 to-cyan-500',
    topics: [
      'Arrays & Strings',
      'Linked Lists',
      'Stacks & Queues',
      'Trees',
      'Graphs',
      'Dynamic Programming',
      'Sorting & Searching',
      'Greedy Algorithms'
    ]
  },
  {
    id: 'dbms',
    title: 'Database Management Systems',
    description: 'Learn SQL, normalization, indexing, and transaction management',
    icon: Database,
    color: 'from-green-500 to-emerald-500',
    topics: [
      'SQL Fundamentals',
      'Database Design',
      'Normalization',
      'Indexing',
      'Transactions',
      'Concurrency Control',
      'Query Optimization',
      'NoSQL Basics'
    ]
  },
  {
    id: 'os',
    title: 'Operating Systems',
    description: 'Understand processes, memory management, and system concepts',
    icon: Cpu,
    color: 'from-purple-500 to-pink-500',
    topics: [
      'Process Management',
      'Memory Management',
      'CPU Scheduling',
      'Deadlocks',
      'File Systems',
      'I/O Management',
      'Synchronization',
      'Virtualization'
    ]
  },
  {
    id: 'system-design',
    title: 'System Design',
    description: 'Design scalable systems, microservices, and distributed architectures',
    icon: Server,
    color: 'from-orange-500 to-red-500',
    topics: [
      'Scalability Basics',
      'Load Balancing',
      'Caching',
      'Databases',
      'Microservices',
      'Message Queues',
      'API Design',
      'System Patterns'
    ]
  }
];

const Roadmaps = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [selectedRoadmap, setSelectedRoadmap] = useState(null);
  const completedTopics = user?.progress?.completedTopics || [];

  const handleTopicComplete = async (topic) => {
    if (!completedTopics.includes(topic)) {
      try {
        const { data } = await updateProgress({ completedTopics: [topic] });
        updateUser(data);
      } catch (error) {
        console.error('Error updating progress:', error);
      }
    }
  };

  const getProgress = (topics) => {
    const completed = topics.filter(t => completedTopics.includes(t)).length;
    return Math.round((completed / topics.length) * 100);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 animated-bg min-h-screen">
      <div className="mb-6 md:mb-8 animate-fade-in">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Learning Roadmaps</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Choose a roadmap and start learning</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {roadmaps.map((roadmap, index) => (
          <div
            key={roadmap.id}
            className={`glass-card rounded-2xl overflow-hidden animate-slide-up cursor-pointer transition-all duration-300 ${
              selectedRoadmap === roadmap.id ? 'ring-2 ring-blue-500' : ''
            }`}
            style={{ animationDelay: `${index * 0.1}s` }}
            onClick={() => setSelectedRoadmap(selectedRoadmap === roadmap.id ? null : roadmap.id)}
          >
            <div className={`bg-gradient-to-r ${roadmap.color} p-6`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <roadmap.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{roadmap.title}</h3>
                    <p className="text-white/80 text-sm">{roadmap.topics.length} Topics</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-white">{getProgress(roadmap.topics)}%</div>
                  <div className="text-white/80 text-sm">Complete</div>
                </div>
              </div>
              <div className="mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white progress-bar rounded-full"
                  style={{ width: `${getProgress(roadmap.topics)}%` }}
                ></div>
              </div>
            </div>
            
            <div className="p-6">
              <p className="text-gray-600 dark:text-gray-400 mb-4">{roadmap.description}</p>
              
              {selectedRoadmap === roadmap.id && (
                <div className="space-y-2 animate-fade-in">
                  {roadmap.topics.map((topic, idx) => {
                    const isCompleted = completedTopics.includes(topic);
                    return (
                      <div
                        key={idx}
                        className={`flex items-center justify-between p-3 rounded-lg transition-all ${
                          isCompleted ? 'bg-green-50 dark:bg-green-900/20' : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          {isCompleted ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : (
                            <Clock className="h-5 w-5 text-gray-400" />
                          )}
                          <span className={`font-medium ${isCompleted ? 'text-green-700 dark:text-green-400' : 'text-gray-700 dark:text-gray-300'}`}>
                            {topic}
                          </span>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleTopicComplete(topic);
                          }}
                          className={`px-4 py-1 rounded-full text-sm font-medium transition-all ${
                            isCompleted
                              ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 cursor-default'
                              : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 hover:bg-blue-500 hover:text-white'
                          }`}
                        >
                          {isCompleted ? 'Completed' : 'Mark Complete'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
              
              {selectedRoadmap !== roadmap.id && (
                <div className="flex items-center text-blue-600 dark:text-blue-400 font-medium">
                  <span>View Topics</span>
                  <ChevronRight className="h-5 w-5" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Roadmaps;
