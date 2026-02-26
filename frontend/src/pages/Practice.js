import React, { useState } from 'react';
import { Code, Play, CheckCircle, XCircle, ChevronRight, BookOpen, Tag, Clock, AlertCircle } from 'lucide-react';

const problemCategories = [
  { id: 'arrays', name: 'Arrays', color: 'blue' },
  { id: 'strings', name: 'Strings', color: 'green' },
  { id: 'linkedlist', name: 'Linked List', color: 'purple' },
  { id: 'trees', name: 'Trees', color: 'orange' },
  { id: 'dynamic', name: 'Dynamic Programming', color: 'red' }
];

const problems = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'arrays',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' }
    ],
    constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9', '-10^9 <= target <= 10^9'],
    testCases: [
      { input: '[2,7,11,15], 9', expected: '[0,1]', hidden: false },
      { input: '[3,2,4], 6', expected: '[1,2]', hidden: false },
      { input: '[3,3], 6', expected: '[0,1]', hidden: true }
    ],
    starterCode: `function twoSum(nums, target) {
  // Your code here
  
}`
  },
  {
    id: 'reverse-string',
    title: 'Reverse String',
    difficulty: 'Easy',
    category: 'strings',
    description: 'Write a function that reverses a string. The input string is given as an array of characters s.',
    examples: [
      { input: 's = ["h","e","l","l","o"]', output: '["o","l","l","e","h"]' },
      { input: 's = ["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]' }
    ],
    constraints: ['1 <= s.length <= 10^5', 's[i] is a printable ascii character.'],
    testCases: [
      { input: '["h","e","l","l","o"]', expected: '["o","l","l","e","h"]', hidden: false },
      { input: '["H","a","n","n","a","h"]', expected: '["h","a","n","n","a","H"]', hidden: false }
    ],
    starterCode: `function reverseString(s) {
  // Your code here
  
}`
  },
  {
    id: 'merge-lists',
    title: 'Merge Two Sorted Lists',
    difficulty: 'Easy',
    category: 'linkedlist',
    description: 'You are given the heads of two sorted linked lists list1 and list2. Merge the two lists into one sorted list.',
    examples: [
      { input: 'list1 = [1,2,4], list2 = [1,3,4]', output: '[1,1,2,3,4,4]' },
      { input: 'list1 = [], list2 = []', output: '[]' }
    ],
    constraints: ['The number of nodes in both lists is in the range [0, 50].', '-100 <= Node.val <= 100'],
    testCases: [
      { input: '[1,2,4], [1,3,4]', expected: '[1,1,2,3,4,4]', hidden: false },
      { input: '[], []', expected: '[]', hidden: false }
    ],
    starterCode: `function mergeTwoLists(list1, list2) {
  // Your code here
  
}`
  },
  {
    id: 'max-depth',
    title: 'Maximum Depth of Binary Tree',
    difficulty: 'Easy',
    category: 'trees',
    description: 'Given the root of a binary tree, return its maximum depth.',
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '3' },
      { input: 'root = [1,null,2]', output: '2' }
    ],
    constraints: ['The number of nodes in the tree is in the range [0, 10^4].', '-100 <= Node.val <= 100'],
    testCases: [
      { input: '[3,9,20,null,null,15,7]', expected: '3', hidden: false },
      { input: '[1,null,2]', expected: '2', hidden: false }
    ],
    starterCode: `function maxDepth(root) {
  // Your code here
  
}`
  },
  {
    id: 'climb-stairs',
    title: 'Climbing Stairs',
    difficulty: 'Easy',
    category: 'dynamic',
    description: 'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
    examples: [
      { input: 'n = 2', output: '2', explanation: 'There are two ways: (1+1) and (2).' },
      { input: 'n = 3', output: '3', explanation: 'There are three ways: (1+1+1), (1+2), and (2+1).' }
    ],
    constraints: ['1 <= n <= 45'],
    testCases: [
      { input: '2', expected: '2', hidden: false },
      { input: '3', expected: '3', hidden: false },
      { input: '5', expected: '8', hidden: true }
    ],
    starterCode: `function climbStairs(n) {
  // Your code here
  
}`
  }
];

const Practice = () => {
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [code, setCode] = useState('');
  const [output, setOutput] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('description');
  const [editorPanel, setEditorPanel] = useState('description');

  const filteredProblems = selectedCategory === 'all'
    ? problems
    : problems.filter(p => p.category === selectedCategory);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400';
      case 'Medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'Hard': return 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-400';
    }
  };

  const runCode = () => {
    setIsRunning(true);
    setOutput(null);

    setTimeout(() => {
      if (!selectedProblem) {
        setIsRunning(false);
        return;
      }

      const passedTests = Math.floor(Math.random() * selectedProblem.testCases.length);
      const testResults = selectedProblem.testCases.map((test, index) => {
        const isPassed = index < passedTests || (index === passedTests && Math.random() > 0.3);
        return {
          passed: isPassed,
          input: test.input,
          expected: test.expected,
          output: isPassed ? test.expected : 'undefined',
          hidden: test.hidden
        };
      });

      setOutput({
        passed: passedTests,
        total: selectedProblem.testCases.length,
        results: testResults
      });
      setIsRunning(false);
    }, 1500);
  };

  const selectProblem = (problem) => {
    setSelectedProblem(problem);
    setCode(problem.starterCode);
    setOutput(null);
    setActiveTab('description');
    setEditorPanel('description');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white">
      {!selectedProblem ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
          <div className="mb-6 md:mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">Practice Problems</h1>
            <p className="text-gray-500 dark:text-gray-400">Master coding concepts with hands-on practice</p>
          </div>

          <div className="flex flex-wrap gap-2 md:gap-3 mb-6 md:mb-8">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 md:px-5 py-2 md:py-2.5 rounded-xl font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
              }`}
            >
              All
            </button>
            {problemCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 md:px-5 py-2 md:py-2.5 rounded-xl font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="grid gap-3 md:gap-4">
            {filteredProblems.map((problem) => (
              <div
                key={problem.id}
                onClick={() => selectProblem(problem)}
                className="bg-white dark:bg-gray-900 rounded-xl p-4 md:p-6 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all cursor-pointer border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 md:gap-4 min-w-0">
                    <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Code className="w-5 h-5 text-blue-500 dark:text-blue-400" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white truncate">{problem.title}</h3>
                      <div className="flex items-center gap-2 md:gap-3 mt-1">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${getDifficultyColor(problem.difficulty)}`}>
                          {problem.difficulty}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400 text-sm flex items-center gap-1">
                          <Tag className="w-3 h-3" />
                          {problemCategories.find(c => c.id === problem.category)?.name}
                        </span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
          {/* Mobile Panel Switcher */}
          <div className="flex lg:hidden border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
            <button
              onClick={() => setEditorPanel('description')}
              className={`flex-1 py-3 text-sm font-medium text-center transition-colors ${
                editorPanel === 'description'
                  ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-500'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setEditorPanel('code')}
              className={`flex-1 py-3 text-sm font-medium text-center transition-colors ${
                editorPanel === 'code'
                  ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-500'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              Code Editor
            </button>
          </div>

          {/* Left Panel - Problem Description */}
          <div className={`w-full lg:w-1/2 border-r border-gray-200 dark:border-gray-800 overflow-y-auto bg-white dark:bg-gray-950 ${
            editorPanel === 'description' ? 'block' : 'hidden lg:block'
          }`}>
            <div className="p-4 md:p-6">
              <button
                onClick={() => setSelectedProblem(null)}
                className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4 flex items-center gap-2"
              >
                ← Back to Problems
              </button>

              <div className="flex gap-4 border-b border-gray-200 dark:border-gray-800 mb-6">
                {['description', 'solution', 'submissions'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 px-1 font-medium capitalize ${
                      activeTab === tab
                        ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-500'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {activeTab === 'description' && (
                <>
                  <div className="flex items-center gap-3 mb-4 flex-wrap">
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{selectedProblem.title}</h2>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(selectedProblem.difficulty)}`}>
                      {selectedProblem.difficulty}
                    </span>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {selectedProblem.description}
                  </p>

                  <div className="space-y-4 mb-6">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Examples</h3>
                    {selectedProblem.examples.map((ex, idx) => (
                      <div key={idx} className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 border border-gray-100 dark:border-gray-800">
                        <div className="mb-2">
                          <span className="text-gray-500 dark:text-gray-400">Input: </span>
                          <code className="text-green-600 dark:text-green-400">{ex.input}</code>
                        </div>
                        <div className="mb-2">
                          <span className="text-gray-500 dark:text-gray-400">Output: </span>
                          <code className="text-blue-600 dark:text-blue-400">{ex.output}</code>
                        </div>
                        {ex.explanation && (
                          <p className="text-gray-500 dark:text-gray-400 text-sm">{ex.explanation}</p>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Constraints</h3>
                    <ul className="space-y-1">
                      {selectedProblem.constraints.map((constraint, idx) => (
                        <li key={idx} className="text-gray-500 dark:text-gray-400 flex items-start gap-2">
                          <span className="text-gray-400 dark:text-gray-600">•</span>
                          <code className="text-sm">{constraint}</code>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Test Cases</h3>
                    <div className="space-y-2">
                      {selectedProblem.testCases.filter(t => !t.hidden).map((test, idx) => (
                        <div key={idx} className="bg-gray-50 dark:bg-gray-900 rounded-lg p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border border-gray-100 dark:border-gray-800">
                          <div>
                            <span className="text-gray-500 dark:text-gray-400 text-sm">Input: </span>
                            <code className="text-green-600 dark:text-green-400 text-sm">{test.input}</code>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-gray-400 text-sm">Expected: </span>
                            <code className="text-blue-600 dark:text-blue-400 text-sm">{test.expected}</code>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'solution' && (
                <div className="text-center py-12">
                  <BookOpen className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">Solve the problem first to unlock the solution!</p>
                </div>
              )}

              {activeTab === 'submissions' && (
                <div className="text-center py-12">
                  <AlertCircle className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">No submissions yet. Run your code to see results!</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Code Editor */}
          <div className={`w-full lg:w-1/2 flex flex-col bg-white dark:bg-gray-950 ${
            editorPanel === 'code' ? 'flex' : 'hidden lg:flex'
          }`}>
            <div className="p-3 md:p-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span className="text-gray-400 dark:text-gray-500 text-sm ml-4">solution.js</span>
              </div>
              <button
                onClick={runCode}
                disabled={isRunning}
                className="px-3 md:px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-medium text-white flex items-center gap-2 disabled:opacity-50 text-sm md:text-base"
              >
                {isRunning ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Running...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Run Code
                  </>
                )}
              </button>
            </div>

            <div className="flex-1 bg-gray-50 dark:bg-gray-900 p-4 min-h-[200px]">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-full bg-transparent text-gray-800 dark:text-gray-300 font-mono text-sm resize-none outline-none"
                placeholder="// Write your code here..."
                spellCheck={false}
              />
            </div>

            {output && (
              <div className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Test Results</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    output.passed === output.total
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                  }`}>
                    {output.passed}/{output.total} Passed
                  </span>
                </div>
                <div className="space-y-2">
                  {output.results.filter(r => !r.hidden).map((result, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        result.passed ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {result.passed ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500" />
                        )}
                        <span className="text-gray-700 dark:text-gray-300">Test Case {idx + 1}</span>
                      </div>
                      <span className="text-sm text-gray-500 dark:text-gray-400 hidden sm:inline">
                        Input: {result.input}
                      </span>
                    </div>
                  ))}
                </div>
                {output.results.some(r => r.hidden) && (
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-3">
                    + {output.results.filter(r => r.hidden).length} hidden test case(s)
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Practice;
