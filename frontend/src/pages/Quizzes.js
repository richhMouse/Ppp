import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { updateProgress } from '../utils/api';
import { BrainCircuit, Clock, Trophy, ArrowRight, Zap, Calculator, Lightbulb, BookOpen, Grid } from 'lucide-react';

const quizCategories = [
  { id: 'all', name: 'All', icon: Grid, color: 'gray' },
  { id: 'technical', name: 'Technical', icon: BrainCircuit, color: 'blue' },
  { id: 'aptitude', name: 'Aptitude', icon: Calculator, color: 'green' },
  { id: 'reasoning', name: 'Reasoning', icon: Lightbulb, color: 'purple' },
  { id: 'verbal', name: 'Verbal', icon: BookOpen, color: 'orange' }
];

const quizData = [
  // Technical Quizzes
  {
    id: 'dsa-basics',
    category: 'technical',
    title: 'DSA Basics',
    description: 'Test your fundamental knowledge of Data Structures & Algorithms',
    questions: 5,
    time: '15 min',
    difficulty: 'Easy',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'dbms-fundamentals',
    category: 'technical',
    title: 'DBMS Fundamentals',
    description: 'SQL, normalization, and database design concepts',
    questions: 5,
    time: '15 min',
    difficulty: 'Easy',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 'os-concepts',
    category: 'technical',
    title: 'OS Concepts',
    description: 'Process management, memory, and scheduling',
    questions: 5,
    time: '12 min',
    difficulty: 'Medium',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'system-design',
    category: 'technical',
    title: 'System Design',
    description: 'Scalability, load balancing, and architecture patterns',
    questions: 5,
    time: '10 min',
    difficulty: 'Hard',
    color: 'from-orange-500 to-red-500'
  },
  // Aptitude Quizzes
  {
    id: 'aptitude-numerical',
    category: 'aptitude',
    title: 'Numerical Ability',
    description: 'Percentage, profit & loss, ratio, and number systems',
    questions: 5,
    time: '15 min',
    difficulty: 'Easy',
    color: 'from-emerald-500 to-teal-500'
  },
  {
    id: 'aptitude-speed',
    category: 'aptitude',
    title: 'Time & Work',
    description: 'Work efficiency, pipes & cisterns, and time management',
    questions: 5,
    time: '12 min',
    difficulty: 'Medium',
    color: 'from-teal-500 to-cyan-500'
  },
  // Reasoning Quizzes
  {
    id: 'reasoning-logical',
    category: 'reasoning',
    title: 'Logical Reasoning',
    description: 'Syllogisms, blood relations, and logical sequences',
    questions: 5,
    time: '15 min',
    difficulty: 'Easy',
    color: 'from-violet-500 to-purple-500'
  },
  {
    id: 'reasoning-analytical',
    category: 'reasoning',
    title: 'Analytical Reasoning',
    description: 'Coding-decoding, seating arrangement, and puzzles',
    questions: 5,
    time: '15 min',
    difficulty: 'Medium',
    color: 'from-purple-500 to-fuchsia-500'
  },
  // Verbal Quizzes
  {
    id: 'verbal-grammar',
    category: 'verbal',
    title: 'Grammar & Vocabulary',
    description: 'Tenses, prepositions, and word usage',
    questions: 5,
    time: '12 min',
    difficulty: 'Easy',
    color: 'from-amber-500 to-orange-500'
  },
  {
    id: 'verbal-comprehension',
    category: 'verbal',
    title: 'Reading Comprehension',
    description: 'Passage analysis and inference questions',
    questions: 5,
    time: '15 min',
    difficulty: 'Medium',
    color: 'from-orange-500 to-red-500'
  }
];

const sampleQuestions = {
  'dsa-basics': [
    { q: 'What is the time complexity of accessing an element in an array?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correct: 0 },
    { q: 'Which data structure follows LIFO principle?', options: ['Queue', 'Stack', 'Linked List', 'Tree'], correct: 1 },
    { q: 'What is the worst-case time complexity of QuickSort?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], correct: 2 },
    { q: 'Which traversal visits root node first?', options: ['Inorder', 'Preorder', 'Postorder', 'Level order'], correct: 1 },
    { q: 'What is a binary heap?', options: ['Tree', 'Array', 'Graph', 'Hash Table'], correct: 1 },
  ],
  'dbms-fundamentals': [
    { q: 'What does SQL stand for?', options: ['Structured Query Language', 'Simple Query Language', 'Standard Query Language', 'System Query Language'], correct: 0 },
    { q: 'Which normal form removes transitive dependencies?', options: ['1NF', '2NF', '3NF', 'BCNF'], correct: 2 },
    { q: 'What is a primary key?', options: ['Unique identifier', 'Foreign identifier', 'Multiple identifiers', 'No identifier'], correct: 0 },
    { q: 'Which join returns all rows from left table?', options: ['Right Join', 'Inner Join', 'Left Join', 'Full Join'], correct: 2 },
    { q: 'What is denormalization?', options: ['Adding redundancy', 'Reducing redundancy', 'Deleting data', 'Encrypting data'], correct: 0 },
  ],
  'os-concepts': [
    { q: 'What is a process?', options: ['A program in execution', 'A file', 'A thread', 'Memory'], correct: 0 },
    { q: 'What is paging?', options: ['Memory management', 'CPU scheduling', 'File storage', 'Network'], correct: 0 },
    { q: 'Which scheduling algorithm is preemptive?', options: ['FCFS', 'SJF', 'Round Robin', 'Priority'], correct: 2 },
    { q: 'What is a deadlock?', options: ['Process waiting forever', 'Process crash', 'Memory overflow', 'CPU overload'], correct: 0 },
    { q: 'What is virtual memory?', options: ['Physical memory', 'Disk space used as RAM', 'Cache', 'Register'], correct: 1 },
  ],
  'system-design': [
    { q: 'What is horizontal scaling?', options: ['Adding more hardware', 'Adding more servers', 'Upgrading CPU', 'Adding memory'], correct: 1 },
    { q: 'What does load balancing do?', options: ['Increases storage', 'Distributes traffic', 'Creates backups', 'Encrypts data'], correct: 1 },
    { q: 'What is caching?', options: ['Data storage', 'Fast data access', 'Data deletion', 'Data encryption'], correct: 1 },
    { q: 'What is a microservice?', options: ['Large application', 'Small independent service', 'Database', 'Server'], correct: 1 },
    { q: 'What is CAP theorem?', options: ['Programming language', 'Consistency, Availability, Partition tolerance', 'Network protocol', 'Security standard'], correct: 1 },
  ],
  'aptitude-numerical': [
    { q: 'What is 25% of 80?', options: ['20', '25', '30', '35'], correct: 0 },
    { q: 'If a shirt costs $40 after 20% discount, what was the original price?', options: ['$45', '$48', '$50', '$52'], correct: 2 },
    { q: 'What is the ratio of 45 minutes to 2 hours?', options: ['3:8', '9:24', '45:120', '3:4'], correct: 0 },
    { q: 'A car travels 300km in 5 hours. What is its average speed?', options: ['50 km/h', '60 km/h', '70 km/h', '80 km/h'], correct: 1 },
    { q: 'What is 15% of 200?', options: ['25', '30', '35', '40'], correct: 1 },
  ],
  'aptitude-speed': [
    { q: 'If 6 workers complete a job in 10 days, how long would 15 workers take?', options: ['4 days', '5 days', '6 days', '8 days'], correct: 0 },
    { q: 'A pipe fills a tank in 10 hours. What part is filled in 2 hours?', options: ['1/5', '1/4', '1/3', '1/2'], correct: 0 },
    { q: 'If 5 men can build a wall in 20 days, how many days would 10 men take?', options: ['5 days', '8 days', '10 days', '15 days'], correct: 2 },
    { q: 'A man works 8 hours daily and earns $200 in 5 days. What is his daily rate?', options: ['$30', '$40', '$50', '$60'], correct: 2 },
    { q: 'If 3 pipes fill a tank in 12 hours, how many pipes are needed to fill it in 4 hours?', options: ['6', '9', '12', '15'], correct: 1 },
  ],
  'reasoning-logical': [
    { q: 'All roses are flowers. Some flowers fade quickly. Therefore:', options: ['All roses fade quickly', 'Some roses fade quickly', 'No conclusion possible', 'Some flowers are roses'], correct: 2 },
    { q: 'If A is taller than B, and B is taller than C, who is the shortest?', options: ['A', 'B', 'C', 'Cannot be determined'], correct: 2 },
    { q: 'Complete the series: 2, 6, 12, 20, ?', options: ['28', '30', '32', '36'], correct: 1 },
    { q: 'If CLOUD is coded as DMPVE, how is RAIN coded?', options: ['SBJO', 'QBIL', 'QBJM', 'SBJO'], correct: 2 },
    { q: 'Pointing to a man, a woman said "His mother is the only daughter of my mother." How is the woman related to the man?', options: ['Sister', 'Mother', 'Daughter', 'Aunt'], correct: 1 },
  ],
  'reasoning-analytical': [
    { q: 'In a certain code, SISTER is written as RHRSDQ. How is BROTHER written?', options: ['AQNSGDQ', 'BQNSGDQ', 'CQNSGDQ', 'AQNSGER'], correct: 0 },
    { q: 'Find the missing number: 2, 3, 5, 7, 11, ?', options: ['12', '13', '14', '15'], correct: 1 },
    { q: 'Five people A, B, C, D, E are standing in a line. A is between C and D. B is between A and E. Who is in the middle?', options: ['A', 'B', 'C', 'D'], correct: 0 },
    { q: 'If FATHER is coded as FBVJGT, how is MOTHER coded?', options: ['NPUVGT', 'NPUWGS', 'NPUWFS', 'NPTVGS'], correct: 1 },
    { q: 'Which number comes next: 1, 1, 2, 3, 5, 8, ?', options: ['10', '11', '12', '13'], correct: 3 },
  ],
  'verbal-grammar': [
    { q: 'Choose the correct sentence:', options: ["She don't like apples", "She doesn't like apples", "She not like apples", "She no like apples"], correct: 1 },
    { q: 'Select the correct preposition: The cat is ___ the table.', options: ['in', 'on', 'at', 'to'], correct: 1 },
    { q: 'Choose the correct form: Neither the teacher ___ the students were present.', options: ['or', 'nor', 'and', 'but'], correct: 1 },
    { q: 'Select the antonym of "Benevolent"', options: ['Cruel', 'Kind', 'Generous', 'Happy'], correct: 0 },
    { q: 'Choose the correct article: ___ honest man', options: ['A', 'An', 'The', 'No article'], correct: 1 },
  ],
  'verbal-comprehension': [
    { q: 'Which word is a synonym of "Meticulous"?', options: ['Careless', 'Thorough', 'Quick', 'Lazy'], correct: 1 },
    { q: 'Choose the correct spelling:', options: ['Accomodate', 'Accommodate', 'Acommodate', 'Acomodate'], correct: 1 },
    { q: 'Select the correct meaning of the idiom "Break a leg"', options: ['Get injured', 'Good luck', 'Stop talking', 'Be careful'], correct: 1 },
    { q: 'Choose the correct preposition: "She arrived ___ 5 PM"', options: ['in', 'at', 'on', 'by'], correct: 1 },
    { q: 'Select the correct word: "Neither the manager ___ the staff were present."', options: ['or', 'nor', 'and', 'but'], correct: 1 },
  ]
};

const Quizzes = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredQuizzes = selectedCategory === 'all' 
    ? quizData 
    : quizData.filter(q => q.category === selectedCategory);

  const startQuiz = (quiz) => {
    setSelectedQuiz(quiz);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswers([]);
  };

  const handleAnswer = async () => {
    const questions = sampleQuestions[selectedQuiz.id];
    const isCorrect = selectedAnswer === questions[currentQuestion].correct;
    
    setAnswers([...answers, { question: currentQuestion, selected: selectedAnswer, correct: isCorrect }]);
    
    if (isCorrect) {
      setScore(score + 1);
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      const finalScore = Math.round(((score + (isCorrect ? 1 : 0)) / questions.length) * 100);
      setShowResult(true);
      try {
        const { data } = await updateProgress({ quizScore: finalScore });
        if (data) {
          updateUser(data);
        }
      } catch (error) {
        console.error('Error saving quiz progress:', error);
      }
    }
  };

  const resetQuiz = () => {
    setSelectedQuiz(null);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswers([]);
  };

  if (selectedQuiz) {
    const questions = sampleQuestions[selectedQuiz.id];
    
    if (showResult) {
      const percentage = Math.round((score / questions.length) * 100);
      return (
        <div className="max-w-2xl mx-auto px-4 py-6 md:py-8">
          <div className="glass-card rounded-2xl p-6 md:p-8 text-center animate-slide-up">
            <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-6 ${
              percentage >= 80 ? 'bg-green-100 dark:bg-green-900/30' : percentage >= 60 ? 'bg-yellow-100 dark:bg-yellow-900/30' : 'bg-red-100 dark:bg-red-900/30'
            }`}>
              <Trophy className={`h-12 w-12 ${
                percentage >= 80 ? 'text-green-600' : percentage >= 60 ? 'text-yellow-600' : 'text-red-600'
              }`} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Quiz Complete!</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">You scored {score} out of {questions.length}</p>
            
            <div className="text-5xl font-bold gradient-text mb-6">{percentage}%</div>
            
            <div className="flex justify-center space-x-4 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{answers.filter(a => a.correct).length}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Correct</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{answers.filter(a => !a.correct).length}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Wrong</div>
              </div>
            </div>
            
            <button
              onClick={resetQuiz}
              className="btn-primary px-8 py-3 rounded-xl text-white font-semibold"
            >
              Take Another Quiz
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-2xl mx-auto px-4 py-6 md:py-8">
        <div className="glass-card rounded-2xl p-4 md:p-6 animate-slide-up">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={resetQuiz}
              className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 font-medium"
            >
              ← Back to Quizzes
            </button>
            <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400">
              <Clock className="h-4 w-4" />
              <span>Question {currentQuestion + 1} of {questions.length}</span>
            </div>
          </div>

          <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full mb-8">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-600 progress-bar rounded-full"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>

          <h3 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white mb-6">
            {questions[currentQuestion].q}
          </h3>

          <div className="space-y-3 mb-8">
            {questions[currentQuestion].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedAnswer(idx)}
                className={`w-full p-3 md:p-4 rounded-xl text-left transition-all ${
                  selectedAnswer === idx
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedAnswer === idx ? 'border-white' : 'border-gray-300'
                  }`}>
                    {selectedAnswer === idx && <div className="w-3 h-3 bg-white rounded-full"></div>}
                  </div>
                  <span className="font-medium">{option}</span>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={handleAnswer}
            disabled={selectedAnswer === null}
            className="w-full btn-primary py-3 rounded-xl text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            <span>{currentQuestion === questions.length - 1 ? 'Submit Quiz' : 'Next Question'}</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
      <div className="mb-6 md:mb-8 animate-fade-in">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Practice Quizzes</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Test your knowledge and track your progress</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 md:gap-3 mb-6 md:mb-8">
        {quizCategories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${
                selectedCategory === category.id
                  ? category.color === 'gray'
                    ? 'bg-gray-900 text-white'
                    : `bg-${category.color}-500 text-white shadow-lg shadow-${category.color}-500/30`
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              {category.name}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {filteredQuizzes.map((quiz, index) => {
          const CategoryIcon = quizCategories.find(c => c.id === quiz.category)?.icon || BrainCircuit;
          return (
            <div
              key={quiz.id}
              className="glass-card rounded-2xl overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`bg-gradient-to-r ${quiz.color} p-6`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-white/20 p-3 rounded-xl">
                      <CategoryIcon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">{quiz.title}</h3>
                      <p className="text-white/80 text-sm">{quiz.questions} Questions • {quiz.time}</p>
                    </div>
                  </div>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-white text-sm font-medium">
                    {quiz.difficulty}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 dark:text-gray-400 mb-6">{quiz.description}</p>
                
                <button
                  onClick={() => startQuiz(quiz)}
                  className="w-full btn-primary py-3 rounded-xl text-white font-semibold flex items-center justify-center space-x-2"
                >
                  <Zap className="h-5 w-5" />
                  <span>Start Quiz</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Quizzes;
