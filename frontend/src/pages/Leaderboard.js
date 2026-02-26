import React, { useEffect, useState } from 'react';
import { Trophy, Medal, Crown, User, TrendingUp, Flame } from 'lucide-react';
import { getLeaderboard } from '../utils/api';
import { useSocket } from '../context/SocketContext';

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { leaderboard: socketLeaderboard } = useSocket() || {};

  const fetchLeaderboard = async () => {
    try {
      const { data } = await getLeaderboard();
      setLeaders(data);
    } catch (err) {
      setError('Failed to load leaderboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  useEffect(() => {
    const handleFocus = () => fetchLeaderboard();
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  useEffect(() => {
    if (socketLeaderboard && socketLeaderboard.length > 0) {
      setLeaders(socketLeaderboard);
    }
  }, [socketLeaderboard]);

  const getRankIcon = (index) => {
    if (index === 0) return <Crown className="w-6 h-6 text-yellow-400" />;
    if (index === 1) return <Medal className="w-6 h-6 text-gray-300" />;
    if (index === 2) return <Medal className="w-6 h-6 text-amber-600" />;
    return <span className="text-lg font-bold text-gray-500">#{index + 1}</span>;
  };

  const getRankBg = (index) => {
    if (index === 0) return 'from-yellow-400/20 to-yellow-600/20 border-yellow-400';
    if (index === 1) return 'from-gray-300/20 to-gray-400/20 border-gray-300';
    if (index === 2) return 'from-amber-600/20 to-amber-700/20 border-amber-600';
    return 'from-gray-800/50 to-gray-900/50 border-gray-700';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-6 md:py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 md:mb-10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Trophy className="w-10 h-10 text-yellow-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Leaderboard
            </h1>
          </div>
          <p className="text-gray-400">Top performers this month</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-2 rounded-lg mb-4 text-center">
            {error}
          </div>
        )}

        <div className="space-y-3 md:space-y-4">
          {leaders.map((user, index) => (
            <div
              key={user._id || index}
              className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl border bg-white dark:bg-gray-800 ${getRankBg(index)} transition-all hover:scale-[1.01] hover:shadow-lg`}
            >
              <div className="flex-shrink-0 w-10 sm:w-12 h-10 sm:h-12 flex items-center justify-center">
                {getRankIcon(index)}
              </div>
              
              <div className="flex-shrink-0 w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                <User className="w-5 sm:w-6 h-5 sm:h-6 text-gray-500 dark:text-gray-400" />
              </div>
              
              <div className="flex-1 min-w-0 w-full">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white truncate">{user.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  {user.streak > 0 && (
                    <span className="inline-flex items-center gap-1 text-xs text-orange-500">
                      <Flame className="w-3 h-3" />
                      {user.streak} day streak
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-6 w-full sm:w-auto ml-auto">
                <div className="text-center">
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Topics</p>
                  <p className="text-base sm:text-lg font-bold text-purple-500">{user.completedTopics || 0}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Quizzes</p>
                  <p className="text-base sm:text-lg font-bold text-blue-500">{user.quizzesTaken || 0}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-xs text-gray-400">
                    <TrendingUp className="w-3 h-3" />
                    Avg Score
                  </div>
                  <p className="text-lg sm:text-xl font-bold text-green-500">{user.averageScore || 0}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {leaders.length === 0 && !loading && (
          <div className="text-center py-12">
            <Trophy className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No leaders yet. Start learning to be the first!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
