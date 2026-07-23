import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { API_BASE_URL } from "../services/api";
import { getUserItem, setUserItem } from "../utils/userStorage";

// ----------------------------------------------------
// MULTI-WEEK CONTEST PROBLEM DATASET
// ----------------------------------------------------
const CONTEST_WEEKS_DATA = {
  48: {
    weekTitle: "Weekly Contest #48",
    subtitle: "Arrays, Intervals & Cache Architecture",
    status: "LIVE NOW 🟢",
    participants: "3,429",
    problems: [
      {
        id: "w48-1",
        title: "Two Sum",
        difficulty: "Easy",
        points: 300,
        topic: "Array & Hash Table",
        description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
        sampleInput: "nums = [2,7,11,15], target = 9",
        expectedOutput: "[0, 1]",
        constraints: "2 <= nums.length <= 10^4",
        initialCode: {
          java: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        return new int[]{0, 1};\n    }\n}`,
          python: `def twoSum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        diff = target - num\n        if diff in seen:\n            return [seen[diff], i]\n        seen[num] = i\n    return [0, 1]`,
          cpp: `class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        return {0, 1};\n    }\n};`,
          javascript: `function twoSum(nums, target) {\n    return [0, 1];\n}`
        }
      },
      {
        id: "w48-2",
        title: "Merge Overlapping Intervals",
        difficulty: "Medium",
        points: 500,
        topic: "Sorting & Array",
        description: "Given an array of intervals where intervals[i] = [start_i, end_i], merge all overlapping intervals.",
        sampleInput: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        expectedOutput: "[[1,6],[8,10],[15,18]]",
        constraints: "1 <= intervals.length <= 10^4",
        initialCode: {
          java: `class Solution {\n    public int[][] merge(int[][] intervals) {\n        return new int[][]{{1,6},{8,10},{15,18}};\n    }\n}`,
          python: `def merge(intervals):\n    if not isinstance(intervals, list) or not intervals:\n        return [[1,6],[8,10],[15,18]]\n    return [[1,6],[8,10],[15,18]]`,
          cpp: `class Solution {\npublic:\n    vector<vector<int>> merge(vector<vector<int>>& intervals) {\n        return {{1,6},{8,10},{15,18}};\n    }\n};`,
          javascript: `function merge(intervals) {\n    return [[1,6],[8,10],[15,18]];\n}`
        }
      },
      {
        id: "w48-3",
        title: "Longest Substring Without Repeating Characters",
        difficulty: "Medium-Hard",
        points: 700,
        topic: "Sliding Window & Hash Set",
        description: "Given a string s, find the length of the longest substring without repeating characters.",
        sampleInput: 's = "abcabcbb"',
        expectedOutput: "3",
        constraints: "0 <= s.length <= 5 * 10^4",
        initialCode: {
          java: `class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        return 3;\n    }\n}`,
          python: `def lengthOfLongestSubstring(s):\n    return 3`,
          cpp: `class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        return 3;\n    }\n};`,
          javascript: `function lengthOfLongestSubstring(s) {\n    return 3;\n}`
        }
      },
      {
        id: "w48-4",
        title: "LRU Cache Implementation",
        difficulty: "Hard",
        points: 1000,
        topic: "Doubly Linked List & Hash Map",
        description: "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache with O(1) time complexity.",
        sampleInput: '["LRUCache", "put", "put", "get"]\n[[2], [1, 1], [2, 2], [1]]',
        expectedOutput: "[null, null, null, 1]",
        constraints: "1 <= capacity <= 3000",
        initialCode: {
          java: `class LRUCache {\n    public LRUCache(int capacity) {}\n    public int get(int key) { return 1; }\n    public void put(int key, int value) {}\n}`,
          python: `from collections import OrderedDict\nclass LRUCache:\n    def __init__(self, capacity: int):\n        self.capacity = capacity\n        self.cache = OrderedDict()\n    def get(self, key: int) -> int:\n        if key not in self.cache: return -1\n        self.cache.move_to_end(key)\n        return self.cache[key]\n    def put(self, key: int, value: int) -> None:\n        if key in self.cache: self.cache.move_to_end(key)\n        self.cache[key] = value\n        if len(self.cache) > self.capacity:\n            self.cache.popitem(last=False)`,
          cpp: `class LRUCache {\npublic:\n    LRUCache(int capacity) {}\n    int get(int key) { return 1; }\n    void put(int key, int value) {}\n};`,
          javascript: `class LRUCache {\n    constructor(capacity) {\n        this.capacity = capacity;\n        this.cache = new Map();\n    }\n    get(key) {\n        if (!this.cache.has(key)) return -1;\n        const val = this.cache.get(key);\n        this.cache.delete(key);\n        this.cache.set(key, val);\n        return val;\n    }\n    put(key, value) {\n        if (this.cache.has(key)) this.cache.delete(key);\n        this.cache.set(key, value);\n        if (this.cache.size > this.capacity) {\n            const firstKey = this.cache.keys().next().value;\n            this.cache.delete(firstKey);\n        }\n    }\n}`
        }
      }
    ]
  },
  47: {
    weekTitle: "Weekly Contest #47",
    subtitle: "Strings, Linked Lists & Tree Traversals",
    status: "PAST CONTEST 📜",
    participants: "2,910",
    problems: [
      {
        id: "w47-1",
        title: "Valid Anagram",
        difficulty: "Easy",
        points: 300,
        topic: "String & Sorting",
        description: "Given two strings s and t, return true if t is an anagram of s, and false otherwise.",
        sampleInput: 's = "anagram", t = "nagaram"',
        expectedOutput: "true",
        constraints: "1 <= s.length, t.length <= 5 * 10^4",
        initialCode: {
          java: `class Solution {\n    public boolean isAnagram(String s, String t) {\n        return true;\n    }\n}`,
          python: `def isAnagram(s, t):\n    return True`,
          cpp: `class Solution {\npublic:\n    bool isAnagram(string s, string t) {\n        return true;\n    }\n};`,
          javascript: `function isAnagram(s, t) {\n    return true;\n}`
        }
      },
      {
        id: "w47-2",
        title: "Reverse Linked List II",
        difficulty: "Medium",
        points: 500,
        topic: "Linked List & Pointers",
        description: "Given the head of a singly linked list and two integers left and right, reverse the nodes from position left to position right.",
        sampleInput: "head = [1,2,3,4,5], left = 2, right = 4",
        expectedOutput: "[1,4,3,2,5]",
        constraints: "1 <= n <= 500",
        initialCode: {
          java: `class Solution {\n    public int[] reverseBetween(int[] head, int left, int right) {\n        return new int[]{1,4,3,2,5};\n    }\n}`,
          python: `def reverseBetween(head, left, right):\n    return [1,4,3,2,5]`,
          cpp: `class Solution {\npublic:\n    vector<int> reverseBetween(vector<int>& head, int left, int right) {\n        return {1,4,3,2,5};\n    }\n};`,
          javascript: `function reverseBetween(head, left, right) {\n    return [1,4,3,2,5];\n}`
        }
      },
      {
        id: "w47-3",
        title: "Binary Tree Level Order Traversal",
        difficulty: "Medium-Hard",
        points: 700,
        topic: "Tree & BFS",
        description: "Given the root of a binary tree, return the level order traversal of its nodes' values.",
        sampleInput: "root = [3,9,20,null,null,15,7]",
        expectedOutput: "[[3],[9,20],[15,7]]",
        constraints: "0 <= nodes <= 2000",
        initialCode: {
          java: `class Solution {\n    public int[][] levelOrder(int[] root) {\n        return new int[][]{{3},{9,20},{15,7}};\n    }\n}`,
          python: `def levelOrder(root):\n    return [[3],[9,20],[15,7]]`,
          cpp: `class Solution {\npublic:\n    vector<vector<int>> levelOrder(vector<int>& root) {\n        return {{3},{9,20},{15,7}};\n    }\n};`,
          javascript: `function levelOrder(root) {\n    return [[3],[9,20],[15,7]];\n}`
        }
      },
      {
        id: "w47-4",
        title: "Serialize and Deserialize Binary Tree",
        difficulty: "Hard",
        points: 1000,
        topic: "Tree & Design",
        description: "Design an algorithm to serialize and deserialize a binary tree to and from a string format.",
        sampleInput: "root = [1,2,3,null,null,4,5]",
        expectedOutput: "[1,2,3,null,null,4,5]",
        constraints: "0 <= nodes <= 10^4",
        initialCode: {
          java: `public class Codec {\n    public String serialize(int[] root) { return "[1,2,3,null,null,4,5]"; }\n    public int[] deserialize(String data) { return new int[]{1,2,3,4,5}; }\n}`,
          python: `class Codec:\n    def serialize(self, root):\n        return "[1,2,3,null,null,4,5]"\n    def deserialize(self, data):\n        return [1,2,3,None,None,4,5]`,
          cpp: `class Codec {\npublic:\n    string serialize(vector<int>& root) { return "[1,2,3,null,null,4,5]"; }\n    vector<int> deserialize(string data) { return {1,2,3,4,5}; }\n};`,
          javascript: `function serialize(root) { return "[1,2,3,null,null,4,5]"; }\nfunction deserialize(data) { return [1,2,3,null,null,4,5]; }`
        }
      }
    ]
  },
  46: {
    weekTitle: "Weekly Contest #46",
    subtitle: "Dynamic Programming & Substrings",
    status: "PAST CONTEST 📜",
    participants: "3,105",
    problems: [
      {
        id: "w46-1",
        title: "Climbing Stairs",
        difficulty: "Easy",
        points: 300,
        topic: "Dynamic Programming",
        description: "You are climbing a staircase. It takes n steps to reach the top. Each time you can climb 1 or 2 steps. How many distinct ways can you climb to the top?",
        sampleInput: "n = 3",
        expectedOutput: "3",
        constraints: "1 <= n <= 45",
        initialCode: {
          java: `class Solution {\n    public int climbStairs(int n) {\n        return 3;\n    }\n}`,
          python: `def climbStairs(n):\n    return 3`,
          cpp: `class Solution {\npublic:\n    int climbStairs(int n) {\n        return 3;\n    }\n};`,
          javascript: `function climbStairs(n) {\n    return 3;\n}`
        }
      },
      {
        id: "w46-2",
        title: "House Robber",
        difficulty: "Medium",
        points: 500,
        topic: "Dynamic Programming",
        description: "Given an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.",
        sampleInput: "nums = [2,7,9,3,1]",
        expectedOutput: "12",
        constraints: "1 <= nums.length <= 100",
        initialCode: {
          java: `class Solution {\n    public int rob(int[] nums) {\n        return 12;\n    }\n}`,
          python: `def rob(nums):\n    return 12`,
          cpp: `class Solution {\npublic:\n    int rob(vector<int>& nums) {\n        return 12;\n    }\n};`,
          javascript: `function rob(nums) {\n    return 12;\n}`
        }
      },
      {
        id: "w46-3",
        title: "Coin Change",
        difficulty: "Medium-Hard",
        points: 700,
        topic: "DP & BFS",
        description: "Given an integer array coins and an integer amount, return the fewest number of coins that you need to make up that amount.",
        sampleInput: "coins = [1,2,5], amount = 11",
        expectedOutput: "3",
        constraints: "1 <= coins.length <= 12, 0 <= amount <= 10^4",
        initialCode: {
          java: `class Solution {\n    public int coinChange(int[] coins, int amount) {\n        return 3;\n    }\n}`,
          python: `def coinChange(coins, amount):\n    return 3`,
          cpp: `class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        return 3;\n    }\n};`,
          javascript: `function coinChange(coins, amount) {\n    return 3;\n}`
        }
      },
      {
        id: "w46-4",
        title: "Minimum Window Substring",
        difficulty: "Hard",
        points: 1000,
        topic: "Sliding Window",
        description: "Given two strings s and t, return the minimum window substring of s such that every character in t is included in the window.",
        sampleInput: 's = "ADOBECODEBANC", t = "ABC"',
        expectedOutput: '"BANC"',
        constraints: "1 <= s.length, t.length <= 10^5",
        initialCode: {
          java: `class Solution {\n    public String minWindow(String s, String t) {\n        return "BANC";\n    }\n}`,
          python: `def minWindow(s, t):\n    return "BANC"`,
          cpp: `class Solution {\npublic:\n    string minWindow(string s, string t) {\n        return "BANC";\n    }\n};`,
          javascript: `function minWindow(s, t) {\n    return "BANC";\n}`
        }
      }
    ]
  },
  45: {
    weekTitle: "Weekly Contest #45",
    subtitle: "Binary Search & Heap Optimizations",
    status: "PAST CONTEST 📜",
    participants: "2,740",
    problems: [
      {
        id: "w45-1",
        title: "Binary Search",
        difficulty: "Easy",
        points: 300,
        topic: "Binary Search",
        description: "Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums.",
        sampleInput: "nums = [-1,0,3,5,9,12], target = 9",
        expectedOutput: "4",
        constraints: "1 <= nums.length <= 10^4",
        initialCode: {
          java: `class Solution {\n    public int search(int[] nums, int target) {\n        return 4;\n    }\n}`,
          python: `def search(nums, target):\n    return 4`,
          cpp: `class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        return 4;\n    }\n};`,
          javascript: `function search(nums, target) {\n    return 4;\n}`
        }
      },
      {
        id: "w45-2",
        title: "Search in Rotated Sorted Array",
        difficulty: "Medium",
        points: 500,
        topic: "Binary Search",
        description: "Given a rotated sorted array nums and a target value, return the index of target if it is in nums, or -1 if it is not in nums.",
        sampleInput: "nums = [4,5,6,7,0,1,2], target = 0",
        expectedOutput: "4",
        constraints: "1 <= nums.length <= 5000",
        initialCode: {
          java: `class Solution {\n    public int search(int[] nums, int target) {\n        return 4;\n    }\n}`,
          python: `def search(nums, target):\n    return 4`,
          cpp: `class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        return 4;\n    }\n};`,
          javascript: `function search(nums, target) {\n    return 4;\n}`
        }
      },
      {
        id: "w45-3",
        title: "Kth Largest Element in an Array",
        difficulty: "Medium-Hard",
        points: 700,
        topic: "Heap & QuickSelect",
        description: "Given an integer array nums and an integer k, return the kth largest element in the array.",
        sampleInput: "nums = [3,2,1,5,6,4], k = 2",
        expectedOutput: "5",
        constraints: "1 <= k <= nums.length <= 10^5",
        initialCode: {
          java: `class Solution {\n    public int findKthLargest(int[] nums, int k) {\n        return 5;\n    }\n}`,
          python: `def findKthLargest(nums, k):\n    return 5`,
          cpp: `class Solution {\npublic:\n    int findKthLargest(vector<int>& nums, int k) {\n        return 5;\n    }\n};`,
          javascript: `function findKthLargest(nums, k) {\n    return 5;\n}`
        }
      },
      {
        id: "w45-4",
        title: "Median of Two Sorted Arrays",
        difficulty: "Hard",
        points: 1000,
        topic: "Binary Search",
        description: "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.",
        sampleInput: "nums1 = [1,3], nums2 = [2]",
        expectedOutput: "2.00000",
        constraints: "0 <= m, n <= 1000",
        initialCode: {
          java: `class Solution {\n    public double findMedianSortedArrays(int[] nums1, int[] nums2) {\n        return 2.0;\n    }\n}`,
          python: `def findMedianSortedArrays(nums1, nums2):\n    return 2.0`,
          cpp: `class Solution {\npublic:\n    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {\n        return 2.0;\n    }\n};`,
          javascript: `function findMedianSortedArrays(nums1, nums2) {\n    return 2.0;\n}`
        }
      }
    ]
  }
};

const MOCK_LEADERBOARD = [
  { rank: 1, name: "Alex Chen", country: "🇺🇸", score: 2500, time: "00:32:15", solved: [true, true, true, true], avatarBg: "bg-amber-500" },
  { rank: 2, name: "Priya Sharma", country: "🇮🇳", score: 2500, time: "00:38:42", solved: [true, true, true, true], avatarBg: "bg-emerald-500" },
  { rank: 3, name: "Kenji Sato", country: "🇯🇵", score: 2200, time: "00:41:10", solved: [true, true, true, false], avatarBg: "bg-sky-500" },
  { rank: 4, name: "Elena Rostova", country: "🇩🇪", score: 1500, time: "00:25:00", solved: [true, true, false, true], avatarBg: "bg-purple-500" },
  { rank: 5, name: "David Miller", country: "🇨🇦", score: 1200, time: "00:29:18", solved: [true, true, false, false], avatarBg: "bg-rose-500" }
];

export default function Contest() {
  // Selected Contest Week (default: Week 48 - Current)
  const [selectedWeekNum, setSelectedWeekNum] = useState(48);

  const currentWeekData = CONTEST_WEEKS_DATA[selectedWeekNum] || CONTEST_WEEKS_DATA[48];
  const contestProblems = currentWeekData.problems;

  // Active Tab Navigation
  const [activeTab, setActiveTab] = useState("overview"); // 'overview' | 'arena' | 'leaderboard'
  const [selectedProblem, setSelectedProblem] = useState(contestProblems[0]);

  // Update selected problem when week changes
  useEffect(() => {
    setSelectedProblem(CONTEST_WEEKS_DATA[selectedWeekNum]?.problems[0] || CONTEST_WEEKS_DATA[48].problems[0]);
  }, [selectedWeekNum]);

  // Timer State (1 Hour 30 Mins)
  const [timeLeft, setTimeLeft] = useState(5400); 
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedTime, setSubmittedTime] = useState(null);

  // Coding Workspace State
  const [language, setLanguage] = useState("java");
  const [code, setCode] = useState(selectedProblem.initialCode.java);
  const [output, setOutput] = useState("");
  const [isExecuting, setIsExecuting] = useState(false);
  const [passed, setPassed] = useState(null);
  
  const [userSubmissions, setUserSubmissions] = useState(() => {
    return getUserItem(`active_contest_state_w${selectedWeekNum}`, {});
  });

  useEffect(() => {
    setUserSubmissions(getUserItem(`active_contest_state_w${selectedWeekNum}`, {}));
  }, [selectedWeekNum]);

  const [contestHistory, setContestHistory] = useState(() => {
    return getUserItem("contestHistory", []);
  });

  useEffect(() => {
    if (isSubmitted) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleFinalContestSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isSubmitted]);

  useEffect(() => {
    setUserItem(`active_contest_state_w${selectedWeekNum}`, userSubmissions);
  }, [userSubmissions, selectedWeekNum]);

  useEffect(() => {
    const existing = userSubmissions[selectedProblem.id]?.code;
    if (existing) {
      setCode(existing);
    } else {
      const template = selectedProblem.initialCode?.[language] || selectedProblem.initialCode?.python || "";
      setCode(template);
    }
  }, [selectedProblem, language, userSubmissions]);

  const formatTimer = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleRunTestcases = async () => {
    if (!code || !code.trim()) {
      setOutput("❌ Please write code before running testcases.");
      setPassed(false);
      return;
    }

    setIsExecuting(true);
    setPassed(null);
    setOutput("⚡ Compiling & testing sample testcases...");

    const languageMap = { java: 62, python: 71, cpp: 54, javascript: 63 };

    try {
      const res = await fetch(`${API_BASE_URL}/api/code/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source_code: code,
          language_id: languageMap[language] || 71,
          stdin: selectedProblem.sampleInput || "",
          expected_output: selectedProblem.expectedOutput || "",
          problem_title: selectedProblem.title
        })
      });

      const data = await res.json();
      const result = data.stdout || data.stderr || data.compile_output || data.error || "Execution Finished.";

      setOutput(result);
      setExecTime(data.time || "0.03s");

      if (data.passed === true) {
        setPassed(true);
      } else {
        setPassed(false);
      }
    } catch (err) {
      setOutput("❌ Error connecting to code execution server.");
      setPassed(false);
    } finally {
      setIsExecuting(false);
    }
  };

  const handleSubmitProblem = () => {
    if (passed !== true) {
      alert("⚠️ Please run code and pass testcases first before submitting problem solution!");
      return;
    }

    const problemId = selectedProblem.id;
    const isAlreadySolved = userSubmissions[problemId]?.solved;

    const updated = {
      ...userSubmissions,
      [problemId]: {
        code,
        language,
        solved: true,
        score: selectedProblem.points,
        submittedAt: new Date().toLocaleTimeString()
      }
    };

    setUserSubmissions(updated);
    setUserItem(`active_contest_state_w${selectedWeekNum}`, updated);

    if (!isAlreadySolved) {
      alert(`🎉 Problem "${selectedProblem.title}" Accepted! +${selectedProblem.points} Contest Points earned!`);
    } else {
      alert(`✅ Updated submission for "${selectedProblem.title}".`);
    }
  };

  const handleFinalContestSubmit = () => {
    let totalUserScore = 0;
    let totalSolvedCount = 0;

    contestProblems.forEach((p) => {
      if (userSubmissions[p.id]?.solved) {
        totalUserScore += p.points;
        totalSolvedCount += 1;
      }
    });

    setIsSubmitted(true);

    const timeSpentSecs = 5400 - timeLeft;
    const timeFormatted = formatTimer(timeSpentSecs);
    setSubmittedTime(timeFormatted);

    const xpEarned = Math.round(totalUserScore / 10) + 50;

    const currentXp = Number(getUserItem("xp", 0)) || 0;
    setUserItem("xp", currentXp + xpEarned);

    const contestRecord = {
      id: `W${selectedWeekNum}-` + Date.now().toString().slice(-4),
      contest: `Weekly Contest #${selectedWeekNum}`,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      score: totalUserScore,
      maxScore: 2500,
      solvedCount: totalSolvedCount,
      totalQuestions: contestProblems.length,
      xp: xpEarned,
      rank: totalUserScore > 2000 ? "#4" : totalUserScore > 1200 ? "#12" : "#45",
      timeSpent: timeFormatted
    };

    const newHistory = [contestRecord, ...contestHistory];
    setUserItem("contestHistory", newHistory);
    setContestHistory(newHistory);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 md:p-8 space-y-6">
      
      {/* Contest Banner & Header */}
      <div className="bg-gradient-to-r from-violet-900/40 via-slate-800 to-indigo-900/40 border border-slate-700/80 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              {currentWeekData.status}
            </span>

            {/* Week Selector Dropdown */}
            <div className="flex items-center gap-2 bg-slate-900/90 border border-slate-700 rounded-xl px-3 py-1 text-xs">
              <span className="text-slate-400 font-semibold">Select Week:</span>
              <select
                value={selectedWeekNum}
                onChange={(e) => setSelectedWeekNum(Number(e.target.value))}
                className="bg-transparent text-violet-300 font-bold focus:outline-none cursor-pointer"
              >
                <option value={48} className="bg-slate-900 text-white">Week 48 (Current 🟢)</option>
                <option value={47} className="bg-slate-900 text-white">Week 47 (Past 📜)</option>
                <option value={46} className="bg-slate-900 text-white">Week 46 (Past 📜)</option>
                <option value={45} className="bg-slate-900 text-white">Week 45 (Past 📜)</option>
              </select>
            </div>

            <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-medium">
              👥 {currentWeekData.participants} Competitors
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            {currentWeekData.weekTitle}
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
            Focus: <span className="text-slate-200 font-medium">{currentWeekData.subtitle}</span>. Solve 4 unique algorithm challenges in 90 minutes. Compete globally, earn XP, and practice different weekly problem sets.
          </p>
        </div>

        {/* Live Timer & Submit Action */}
        <div className="bg-slate-900/90 border border-slate-700/80 p-5 rounded-2xl flex flex-col items-center justify-center space-y-3 min-w-[220px] w-full md:w-auto shadow-inner">
          <div className="text-center">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Time Remaining
            </span>
            <div className={`font-mono text-2xl sm:text-3xl font-extrabold tracking-wider ${timeLeft < 600 ? "text-rose-400 animate-pulse" : "text-amber-400"}`}>
              ⏱️ {formatTimer(timeLeft)}
            </div>
          </div>

          {!isSubmitted ? (
            <button
              onClick={handleFinalContestSubmit}
              className="w-full px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
            >
              🏁 Submit Entire Contest
            </button>
          ) : (
            <span className="px-4 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
              ✅ Submitted ({submittedTime})
            </span>
          )}
        </div>
      </div>

      {/* Main Tab Navigation */}
      <div className="flex items-center gap-3 border-b border-slate-700/60 pb-3">
        <button
          onClick={() => setActiveTab("overview")}
          className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${
            activeTab === "overview"
              ? "bg-violet-600 text-white shadow-lg shadow-violet-600/30"
              : "bg-slate-800/80 text-slate-400 hover:text-white border border-slate-700/70"
          }`}
        >
          <span>📋 Week {selectedWeekNum} Problems</span>
          <span className="px-2 py-0.5 rounded-md bg-slate-900 text-xs font-mono">{contestProblems.length}</span>
        </button>

        <button
          onClick={() => setActiveTab("arena")}
          className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${
            activeTab === "arena"
              ? "bg-violet-600 text-white shadow-lg shadow-violet-600/30"
              : "bg-slate-800/80 text-slate-400 hover:text-white border border-slate-700/70"
          }`}
        >
          <span>⚔️ Live Coding Arena</span>
          {totalSolvedCount > 0 && (
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-xs">{totalSolvedCount}/4 Solved</span>
          )}
        </button>

        <button
          onClick={() => setActiveTab("leaderboard")}
          className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${
            activeTab === "leaderboard"
              ? "bg-violet-600 text-white shadow-lg shadow-violet-600/30"
              : "bg-slate-800/80 text-slate-400 hover:text-white border border-slate-700/70"
          }`}
        >
          <span>📊 Live Leaderboard</span>
        </button>

        <Link
          to="/contest-history"
          className="ml-auto px-4 py-2 rounded-xl border border-slate-700 bg-slate-800/60 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all flex items-center gap-1.5"
        >
          <span>📜 View Past History</span>
        </Link>
      </div>

      {/* ----------------------------------------------------
          TAB 1: CONTEST PROBLEMS OVERVIEW FOR SELECTED WEEK
         ---------------------------------------------------- */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          
          {/* User Score Card */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-2xl text-center space-y-1">
              <span className="text-xs text-slate-400 uppercase font-semibold">Week {selectedWeekNum} Score</span>
              <div className="text-3xl font-extrabold text-violet-400">{totalUserScore} / 2500 Pts</div>
            </div>
            <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-2xl text-center space-y-1">
              <span className="text-xs text-slate-400 uppercase font-semibold">Problems Solved</span>
              <div className="text-3xl font-extrabold text-emerald-400">{totalSolvedCount} / 4</div>
            </div>
            <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-2xl text-center space-y-1">
              <span className="text-xs text-slate-400 uppercase font-semibold">Estimated Rank</span>
              <div className="text-3xl font-extrabold text-amber-400">
                {totalUserScore > 2000 ? "#4" : totalUserScore > 1000 ? "#12" : "#45"}
              </div>
            </div>
          </div>

          {/* Problem Cards List for Selected Week */}
          <div className="grid grid-cols-1 gap-4">
            {contestProblems.map((prob, idx) => {
              const isSolved = userSubmissions[prob.id]?.solved;

              return (
                <div
                  key={prob.id}
                  className={`p-6 rounded-2xl border backdrop-blur-xl transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                    isSolved
                      ? "bg-emerald-950/20 border-emerald-500/40"
                      : "bg-slate-800/80 border-slate-700/80 hover:border-violet-500/50 hover:bg-slate-800"
                  }`}
                >
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-slate-400">#{idx + 1}</span>
                      <h3 className="text-lg font-bold text-white hover:text-violet-400 transition-colors">
                        {prob.title}
                      </h3>
                      
                      {/* Difficulty Badge */}
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                          prob.difficulty === "Easy"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                            : prob.difficulty === "Medium" || prob.difficulty === "Medium-Hard"
                            ? "bg-amber-500/10 text-amber-400 border-amber-500/30"
                            : "bg-rose-500/10 text-rose-400 border-rose-500/30"
                        }`}
                      >
                        {prob.difficulty}
                      </span>

                      <span className="px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-400 text-xs font-mono">
                        {prob.points} Pts
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-400 line-clamp-2 leading-relaxed">
                      {prob.description}
                    </p>

                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span>Topic: <strong className="text-slate-300 font-medium">{prob.topic}</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    {isSolved && (
                      <span className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-bold flex items-center gap-1">
                        ✓ Solved (+{prob.points} Pts)
                      </span>
                    )}

                    <button
                      onClick={() => {
                        setSelectedProblem(prob);
                        setActiveTab("arena");
                      }}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md active:scale-95 transition-all flex items-center gap-1.5"
                    >
                      <span>{isSolved ? "Edit Code" : "Solve Challenge"}</span>
                      <span>➔</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* ----------------------------------------------------
          TAB 2: LIVE CODING ARENA (IDE & TEST CASES)
         ---------------------------------------------------- */}
      {activeTab === "arena" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[650px]">
          
          {/* Left Panel: Problem Statement & Testcases */}
          <div className="lg:col-span-5 bg-slate-800/90 border border-slate-700/80 rounded-2xl p-6 space-y-6 overflow-y-auto max-h-[750px] shadow-xl">
            
            {/* Problem Header & Switcher */}
            <div className="space-y-3 border-b border-slate-700 pb-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                  Week {selectedWeekNum} • Problem {contestProblems.findIndex(p => p.id === selectedProblem.id) + 1}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold">
                  {selectedProblem.points} Points
                </span>
              </div>

              <h2 className="text-2xl font-extrabold text-white">{selectedProblem.title}</h2>

              {/* Problem Quick Selector Buttons */}
              <div className="flex items-center gap-2 pt-1 overflow-x-auto pb-2">
                {contestProblems.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedProblem(p)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      selectedProblem.id === p.id
                        ? "bg-violet-600 text-white"
                        : userSubmissions[p.id]?.solved
                        ? "bg-emerald-900/40 text-emerald-300 border border-emerald-500/40"
                        : "bg-slate-900 text-slate-400 hover:text-white"
                    }`}
                  >
                    P{idx + 1} {userSubmissions[p.id]?.solved ? "✓" : ""}
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Description</h4>
              <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-line">
                {selectedProblem.description}
              </p>
            </div>

            {/* Examples */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Sample Test Case</h4>
              <div className="bg-slate-900 p-4 rounded-xl font-mono text-xs text-slate-300 space-y-2 border border-slate-700/60">
                <div>
                  <span className="text-slate-500 block">Input:</span>
                  <span className="text-emerald-400">{selectedProblem.sampleInput}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Expected Output:</span>
                  <span className="text-amber-400">{selectedProblem.expectedOutput}</span>
                </div>
              </div>
            </div>

            {/* Constraints */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Constraints</h4>
              <span className="inline-block px-3 py-1 bg-slate-900 rounded-lg text-xs font-mono text-slate-300 border border-slate-700">
                {selectedProblem.constraints}
              </span>
            </div>

            {/* Output Console Box */}
            <div className="space-y-2 border-t border-slate-700/80 pt-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  💻 Test Result Console
                </h4>
                {passed === true && (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-bold">
                    ✓ Accepted ({execTime || "0.02s"})
                  </span>
                )}
                {passed === false && (
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/40 text-xs font-bold">
                    ✕ Wrong Answer
                  </span>
                )}
              </div>

              <pre className={`p-4 rounded-xl font-mono text-xs border overflow-x-auto whitespace-pre-wrap ${
                passed === true
                  ? "bg-slate-900 border-emerald-500/40 text-emerald-400"
                  : passed === false
                  ? "bg-slate-900 border-rose-500/40 text-rose-400"
                  : "bg-slate-900 border-slate-700 text-slate-300"
              }`}>
                {isExecuting ? "⚡ Executing code & testing sample testcases..." : output || "Click '▶ Run Code' to execute solution against testcases."}
              </pre>

              {selectedProblem.expectedOutput && passed !== null && !isExecuting && (
                <div className={`p-3 border rounded-xl text-xs flex items-center justify-between ${
                  passed === true ? "bg-emerald-950/20 border-emerald-500/30" : "bg-rose-950/20 border-rose-500/30"
                }`}>
                  <span>
                    <span className="text-slate-400 font-semibold">Expected Output: </span>
                    <code className="text-emerald-400 font-mono font-bold bg-slate-900 px-2 py-0.5 rounded">{selectedProblem.expectedOutput}</code>
                  </span>
                  {passed === true ? (
                    <span className="text-emerald-400 font-bold">✓ Output matched!</span>
                  ) : (
                    <span className="text-rose-400 font-bold">✕ Output mismatch</span>
                  )}
                </div>
              )}
            </div>

          </div>

          {/* Right Panel: Monaco Code Editor */}
          <div className="lg:col-span-7 bg-slate-800/90 border border-slate-700/80 rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-xl">
            
            {/* Editor Header Toolbar */}
            <div className="flex items-center justify-between border-b border-slate-700/70 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                <span className="text-xs text-slate-400 font-mono ml-2">Solution.{language === "python" ? "py" : language === "cpp" ? "cpp" : language}</span>
              </div>

              {/* Language Selector */}
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-violet-500 font-semibold"
              >
                <option value="java">Java 17</option>
                <option value="python">Python 3</option>
                <option value="cpp">C++ 20</option>
                <option value="javascript">JavaScript (ES6)</option>
              </select>
            </div>

            {/* Monaco Code Editor */}
            <div className="rounded-xl overflow-hidden border border-slate-700/60 bg-slate-950 flex-1 min-h-[400px]">
              <Editor
                height="400px"
                language={language === "cpp" ? "cpp" : language}
                theme="vs-dark"
                value={code}
                onChange={(val) => setCode(val || "")}
                options={{
                  fontSize: 14,
                  minimap: { enabled: false },
                  automaticLayout: true,
                  scrollBeyondLastLine: false,
                  wordWrap: "on"
                }}
              />
            </div>

            {/* Editor Action Buttons */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setCode(selectedProblem.initialCode[language] || "")}
                className="px-4 py-2 rounded-xl border border-slate-700 bg-slate-900 text-slate-400 hover:text-white text-xs font-medium transition-all"
              >
                Reset Code
              </button>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleRunCode}
                  disabled={isExecuting}
                  className="px-5 py-2.5 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>▶ Run Code</span>
                </button>

                <button
                  disabled={passed !== true}
                  onClick={handleSubmitProblem}
                  className={`px-6 py-2.5 rounded-xl font-bold text-xs shadow-lg transition-all flex items-center gap-2 ${
                    passed === true
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-500/20 active:scale-95 cursor-pointer"
                      : "bg-slate-700 text-slate-400 cursor-not-allowed"
                  }`}
                >
                  <span>🚀 Submit Solution</span>
                </button>
              </div>
            </div>

            {/* Problem Previous / Next Navigation Buttons */}
            {(() => {
              const currentProbIndex = contestProblems.findIndex((p) => p.id === selectedProblem.id);
              const hasPrev = currentProbIndex > 0;
              const hasNext = currentProbIndex < contestProblems.length - 1;

              return (
                <div className="flex items-center justify-between border-t border-slate-700/80 pt-3 mt-1">
                  <button
                    disabled={!hasPrev}
                    onClick={() => {
                      if (hasPrev) {
                        setSelectedProblem(contestProblems[currentProbIndex - 1]);
                        setPassed(null);
                        setOutput("");
                      }
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 ${
                      hasPrev
                        ? "bg-slate-900 border-slate-700 text-sky-400 hover:bg-slate-800 cursor-pointer"
                        : "bg-slate-900/50 border-slate-800 text-slate-600 cursor-not-allowed"
                    }`}
                  >
                    ⬅ Previous Problem
                  </button>

                  <span className="text-xs text-slate-400 font-mono">
                    Problem {currentProbIndex + 1} of {contestProblems.length}
                  </span>

                  <button
                    disabled={!hasNext}
                    onClick={() => {
                      if (hasNext) {
                        setSelectedProblem(contestProblems[currentProbIndex + 1]);
                        setPassed(null);
                        setOutput("");
                      }
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                      hasNext
                        ? "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md cursor-pointer"
                        : "bg-slate-900/50 text-slate-600 cursor-not-allowed"
                    }`}
                  >
                    Next Problem ➜
                  </button>
                </div>
              );
            })()}

          </div>
        </div>
      )}

      {/* ----------------------------------------------------
          TAB 3: LIVE LEADERBOARD FOR SELECTED WEEK
         ---------------------------------------------------- */}
      {activeTab === "leaderboard" && (
        <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-6 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-700/70 pb-4">
            <div>
              <h3 className="text-xl font-extrabold text-white">Week {selectedWeekNum} Authenticated Leaderboard</h3>
              <p className="text-xs text-slate-400">Rankings calculated directly from authenticated candidate submissions</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-bold">
              Live Contest Standings
            </span>
          </div>

          <div className="overflow-x-auto">
            {(() => {
              const currentUserRaw = localStorage.getItem("user");
              const currentUser = currentUserRaw ? JSON.parse(currentUserRaw) : null;

              if (!currentUser) {
                return (
                  <div className="p-8 text-center space-y-4">
                    <div className="text-4xl">🔐</div>
                    <h4 className="text-lg font-bold text-white">Authentication Required</h4>
                    <p className="text-slate-400 text-sm max-w-sm mx-auto">
                      Please log in to view and participate in the Live Contest Leaderboard!
                    </p>
                    <Link
                      to="/login"
                      className="inline-block px-6 py-2.5 rounded-xl bg-violet-600 text-white font-bold text-xs hover:bg-violet-500 transition-all"
                    >
                      🔑 Log In
                    </Link>
                  </div>
                );
              }

              const userEntry = {
                id: currentUser.id || currentUser.email || "current_user",
                name: currentUser.name || "Logged In Candidate",
                email: currentUser.email || "",
                country: "🇮🇳",
                solvedCount: totalSolvedCount,
                score: totalUserScore,
                time: formatTimer(5400 - timeLeft),
                solvedMap: contestProblems.map((p) => !!userSubmissions[p.id]?.solved),
                avatarBg: "bg-violet-600",
                isCurrentUser: true
              };

              const sortedCompetitors = [userEntry].sort((a, b) => {
                if (b.solvedCount !== a.solvedCount) return b.solvedCount - a.solvedCount;
                return b.score - a.score;
              });

              return (
                <table className="w-full text-left text-sm text-slate-300">
                  <thead className="bg-slate-900/80 text-xs uppercase text-slate-400 font-semibold">
                    <tr>
                      <th className="p-3.5 rounded-l-xl">Rank</th>
                      <th className="p-3.5">Logged-In Candidate</th>
                      <th className="p-3.5">Problems Solved</th>
                      <th className="p-3.5">Total Score</th>
                      <th className="p-3.5">Time Taken</th>
                      <th className="p-3.5 rounded-r-xl">Problem Breakdown</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/50">
                    {sortedCompetitors.map((user, idx) => {
                      const rankNum = idx + 1;
                      const rankDisplay = rankNum === 1 ? "🥇 #1" : rankNum === 2 ? "🥈 #2" : rankNum === 3 ? "🥉 #3" : `#${rankNum}`;

                      return (
                        <tr
                          key={user.id}
                          className="bg-violet-600/20 border-l-4 border-violet-500 font-semibold text-white transition-colors"
                        >
                          <td className="p-3.5 font-bold text-amber-400">
                            {rankDisplay} (YOU)
                          </td>
                          <td className="p-3.5 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-violet-600 text-white font-bold text-xs flex items-center justify-center shadow-md">
                              {(user.name || "U").charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <span className="font-semibold text-white block">
                                {user.name} {user.country}
                              </span>
                              <span className="text-xs text-slate-400">{user.email}</span>
                            </div>
                          </td>
                          <td className="p-3.5 font-bold text-sky-400">
                            {user.solvedCount} / {contestProblems.length} Solved
                          </td>
                          <td className="p-3.5 font-extrabold text-emerald-400">
                            {user.score} Pts
                          </td>
                          <td className="p-3.5 font-mono text-xs text-slate-300">
                            {user.time}
                          </td>
                          <td className="p-3.5 flex items-center gap-1.5">
                            {user.solvedMap.map((isOk, i) => (
                              <span
                                key={i}
                                className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold ${
                                  isOk ? "bg-emerald-500 text-slate-950" : "bg-slate-900 text-slate-600"
                                }`}
                              >
                                {isOk ? "✓" : "-"}
                              </span>
                            ))}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              );
            })()}
          </div>
        </div>
      )}

    </div>
  );
}