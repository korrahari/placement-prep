const codingQuestions = [
  {
  id: 1, title: "Two Sum", difficulty: "Easy", topic: "Array", companies: ["Amazon", "Google"], description: "Find two numbers whose sum equals target.", example: "nums=[2,7,11,15], target=9 → [0,1]", constraints: "2 <= n <= 10^4", sampleInput: "[2,7,11,15]\n9", expectedOutput: "[0,1]", hint: "Use a hash map to store previously seen numbers and their indices.", solution: "Loop through array, check if target - num exists in hash map."
},

{
  id: 2, title: "Reverse String", difficulty: "Easy", topic: "String", companies: ["Microsoft"], description: "Reverse a string.", example: "hello → olleh", constraints: "1 <= n <= 10^5", sampleInput: "hello", expectedOutput: "olleh", hint: "Use two pointers from start and end of string.", solution: "Swap characters at left and right pointers moving inward."
},

{
  id: 3, title: "Valid Parentheses", difficulty: "Easy", topic: "Stack", companies: ["Amazon"], description: "Check valid brackets.", example: "()[]{} → true", constraints: "1 <= n <= 10^4", sampleInput: "()[]{}", expectedOutput: "true", hint: "Use a stack to keep track of open brackets.", solution: "Push open brackets, pop and match when encountering closing brackets."
},

{
  id: 4, title: "Binary Search", difficulty: "Easy", topic: "Binary Search", companies: ["Google"], description: "Find target in sorted array.", example: "[1,2,3,4,5], target=4 → 3", constraints: "1 <= n <= 10^4", sampleInput: "[1,2,3,4,5]\n4", expectedOutput: "3", hint: "Compare target with mid element of sorted array.", solution: "Binary search divides search interval in half each step."
},

{
  id: 5, title: "Merge Intervals", difficulty: "Medium", topic: "Array", companies: ["Adobe"], description: "Merge overlapping intervals.", example: "[[1,3],[2,6]] → [[1,6]]", constraints: "1 <= n <= 10^4", sampleInput: "[[1,3],[2,6]]", expectedOutput: "[[1,6]]", hint: "Sort intervals by start time and merge overlapping ones.", solution: "Iterate intervals, if current.start <= prev.end, merge."
},

{
  id: 6, title: "Longest Substring Without Repeating Characters", difficulty: "Medium", topic: "String", companies: ["Amazon", "Microsoft"], description: "Longest substring without duplicates.", example: "\"abcabcbb\" → 3", constraints: "0 <= n <= 5*10^4", sampleInput: "\"abcabcbb\"", expectedOutput: "3", hint: "Use sliding window with set/map of characters.", solution: "Expand right pointer, contract left pointer when duplicate seen."
},

{
  id: 7, title: "LRU Cache", difficulty: "Hard", topic: "Design", companies: ["Google", "Meta"], description: "Implement LRU Cache.", example: "LRUCache(2)", constraints: "1 <= capacity <= 3000", sampleInput: "LRUCache(2)", expectedOutput: "LRUCache initialized", hint: "Use HashMap + Doubly Linked List.", solution: "Doubly Linked List enables O(1) removal and insertion."
},

{
  id: 8, title: "Median of Two Sorted Arrays", difficulty: "Hard", topic: "Array", companies: ["Amazon", "Adobe"], description: "Find median of two arrays.", example: "[1,3],[2] → 2", constraints: "1 <= m+n <= 2000", sampleInput: "[1,3]\n[2]", expectedOutput: "2.0", hint: "Use binary search on smaller array.", solution: "Partition both arrays into equal left and right halves."
},

{
  id: 9, title: "Best Time to Buy and Sell Stock", difficulty: "Easy", topic: "Array", companies: ["Amazon", "Microsoft"], description: "Find maximum profit.", example: "[7,1,5,3,6,4] → 5", constraints: "1 <= n <= 10^5", sampleInput: "[7,1,5,3,6,4]", expectedOutput: "5", hint: "Track minimum price seen so far.", solution: "Profit = max(profit, price - min_price)."
},

{
  id: 10, title: "Contains Duplicate", difficulty: "Easy", topic: "Array", companies: ["Google"], description: "Check duplicates.", example: "[1,2,3,1] → true", constraints: "1 <= n <= 10^5", sampleInput: "[1,2,3,1]", expectedOutput: "true", hint: "Use a Hash Set to track seen numbers.", solution: "Return true if number is already in Hash Set."
},

{
  id: 11, title: "Maximum Subarray", difficulty: "Medium", topic: "Array", companies: ["Amazon"], description: "Maximum contiguous subarray sum.", example: "[-2,1,-3,4,-1,2,1,-5,4]", constraints: "1 <= n <= 10^5", sampleInput: "[-2,1,-3,4,-1,2,1,-5,4]", expectedOutput: "6", hint: "Use Kadane's Algorithm.", solution: "curr_sum = max(num, curr_sum + num); max_sum = max(max_sum, curr_sum)."
},

{
  id: 12, title: "Move Zeroes", difficulty: "Easy", topic: "Array", companies: ["Meta"], description: "Move zeros to end.", example: "[0,1,0,3,12]", constraints: "1 <= n <= 10^4", sampleInput: "[0,1,0,3,12]", expectedOutput: "[1,3,12,0,0]", hint: "Use two pointers: non-zero write index and scan index.", solution: "Swap non-zero elements to front."
},

{
  id: 13, title: "Valid Anagram", difficulty: "Easy", topic: "String", companies: ["Google"], description: "Check anagrams.", example: "anagram,nagaram", constraints: "1 <= n <= 5*10^4", sampleInput: "anagram\nnagaram", expectedOutput: "true", hint: "Count character frequencies.", solution: "Compare character count arrays or hash maps."
},

{
  id: 14, title: "Palindrome Number", difficulty: "Easy", topic: "Math", companies: ["Microsoft"], description: "Check palindrome integer.", example: "121 → true", constraints: "-2^31 <= x <= 2^31-1", sampleInput: "121", expectedOutput: "true", hint: "Revert half of the integer number.", solution: "Compare reversed right half with left half."
},

{
  id: 15, title: "Climbing Stairs", difficulty: "Easy", topic: "DP", companies: ["Amazon"], description: "Count ways to climb stairs.", example: "3 → 3", constraints: "1 <= n <= 45", sampleInput: "3", expectedOutput: "3", hint: "dp[i] = dp[i-1] + dp[i-2]", solution: "Fibonacci sequence variation."
},

{
  id: 16, title: "House Robber", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Maximum money without adjacent robbery.", example: "[1,2,3,1]", constraints: "1 <= n <= 100", sampleInput: "[1,2,3,1]", expectedOutput: "4", hint: "dp[i] = max(dp[i-1], dp[i-2] + val)", solution: "Track max money robbed so far."
},

{
  id: 17, title: "3Sum", difficulty: "Medium", topic: "Two Pointers", companies: ["Amazon"], description: "Find triplets summing to zero.", example: "[-1,0,1,2,-1,-4]", constraints: "1 <= n <= 3000", sampleInput: "[-1,0,1,2,-1,-4]", expectedOutput: "[[-1,-1,2],[-1,0,1]]", hint: "Sort array and use two pointers for remaining pair.", solution: "Fix one element i, find two sum zero for rest."
},

{
  id: 18, title: "Container With Most Water", difficulty: "Medium", topic: "Two Pointers", companies: ["Meta"], description: "Maximum water area.", example: "[1,8,6,2,5,4,8,3,7]", constraints: "2 <= n <= 10^5", sampleInput: "[1,8,6,2,5,4,8,3,7]", expectedOutput: "49", hint: "Two pointers at start and end, move shorter line inward.", solution: "Area = min(height[left], height[right]) * (right - left)."
},

{
  id: 19, title: "Top K Frequent Elements", difficulty: "Medium", topic: "Heap", companies: ["Google"], description: "Return k frequent elements.", example: "[1,1,1,2,2,3]", constraints: "1 <= n <= 10^5", sampleInput: "[1,1,1,2,2,3]\n2", expectedOutput: "[1,2]", hint: "Use Hash Map for frequencies and Min-Heap.", solution: "Keep top K frequent elements in Min-Heap."
},

{
  id: 20, title: "Coin Change", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Minimum coins to make amount.", example: "[1,2,5],11", constraints: "1 <= amount <= 10^4", sampleInput: "[1,2,5]\n11", expectedOutput: "3", hint: "dp[i] = min coins to make amount i", solution: "Bottom-up dynamic programming."
},
{
  id: 21, title: "Product of Array Except Self", difficulty: "Medium", topic: "Array", companies: ["Amazon"], description: "Return product except self.", example: "[1,2,3,4] → [24,12,8,6]", constraints: "2 <= n <= 10^5", sampleInput: "[1,2,3,4]", expectedOutput: "[24,12,8,6]", hint: "Compute prefix products and suffix products.", solution: "out[i] = prefix[i-1] * suffix[i+1]."
},

{
  id: 22, title: "Find Minimum in Rotated Sorted Array", difficulty: "Medium", topic: "Binary Search", companies: ["Google"], description: "Find minimum element.", example: "[3,4,5,1,2] → 1", constraints: "1 <= n <= 5000", sampleInput: "[3,4,5,1,2]", expectedOutput: "1", hint: "Binary search comparing mid with right element.", solution: "If mid > right, min is in right half."
},

{
  id: 23, title: "Search in Rotated Sorted Array", difficulty: "Medium", topic: "Binary Search", companies: ["Amazon"], description: "Search target in rotated array.", example: "[4,5,6,7,0,1,2],0 → 4", constraints: "1 <= n <= 5000", sampleInput: "[4,5,6,7,0,1,2]\n0", expectedOutput: "4", hint: "One half of rotated sorted array is always sorted.", solution: "Determine which half is sorted and check if target lies in range."
},

{
  id: 24, title: "Longest Consecutive Sequence", difficulty: "Medium", topic: "Array", companies: ["Meta"], description: "Find longest consecutive sequence.", example: "[100,4,200,1,3,2] → 4", constraints: "0 <= n <= 10^5", sampleInput: "[100,4,200,1,3,2]", expectedOutput: "4", hint: "Store elements in Set. Start sequence only if num-1 not in set.", solution: "Count consecutive numbers in O(N)."
},

{
  id: 25, title: "Group Anagrams", difficulty: "Medium", topic: "String", companies: ["Google"], description: "Group anagrams together.", example: "[eat,tea,tan] → groups", constraints: "1 <= n <= 10^4", sampleInput: "[\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]", expectedOutput: "[[\"bat\"],[\"nat\",\"ate\"],[\"tan\",\"tea\",\"eat\"]]", hint: "Use sorted string as Hash Map key.", solution: "Group strings having identical sorted character keys."
},

{
  id: 26, title: "Longest Palindromic Substring", difficulty: "Medium", topic: "String", companies: ["Amazon"], description: "Find longest palindrome.", example: "babad → bab", constraints: "1 <= n <= 1000"
},

{
  id: 27, title: "Valid Palindrome", difficulty: "Easy", topic: "String", companies: ["Microsoft"], description: "Check palindrome ignoring symbols.", example: "A man, a plan → true", constraints: "1 <= n <= 2*10^5"
},

{
  id: 28, title: "Minimum Window Substring", difficulty: "Hard", topic: "Sliding Window", companies: ["Amazon"], description: "Find minimum covering substring.", example: "ADOBECODEBANC → BANC", constraints: "1 <= n <= 10^5"
},

{
  id: 29, title: "Longest Repeating Character Replacement", difficulty: "Medium", topic: "Sliding Window", companies: ["Google"], description: "Longest repeating substring after replacements.", example: "ABAB,2 → 4", constraints: "1 <= n <= 10^5"
},

{
  id: 30, title: "Permutation in String", difficulty: "Medium", topic: "Sliding Window", companies: ["Meta"], description: "Check permutation exists.", example: "ab,eidbaooo → true", constraints: "1 <= n <= 10^4"
},

{
  id: 31, title: "Linked List Cycle", difficulty: "Easy", topic: "Linked List", companies: ["Amazon", "Meta", "Google"], description: "Given head, the head of a linked list, determine if the linked list has a cycle in it. There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer.", example: "Input: head = [3,2,0,-4], pos = 1\nOutput: true\nExplanation: There is a cycle in the linked list, where the tail connects to the 1st node (0-indexed).", constraints: "0 <= Number of nodes <= 10^4\n-10^5 <= Node.val <= 10^5", sampleInput: "3 2 0 -4", expectedOutput: "true", hint: "Use Floyd's Cycle Finding Algorithm with two pointers (slow moving 1 step, fast moving 2 steps).", solution: "Maintain two pointers: slow and fast. If fast or fast.next becomes null, there is no cycle (return false). If slow and fast meet, a cycle exists (return true)."
},

{
  id: 32, title: "Reverse Linked List", difficulty: "Easy", topic: "Linked List", companies: ["Microsoft", "Amazon", "Apple", "Google"], description: "Given the head of a singly linked list, reverse the list, and return the reversed list.", example: "Input: head = [1,2,3,4,5]\nOutput: [5,4,3,2,1]", constraints: "0 <= Number of nodes <= 5000\n-5000 <= Node.val <= 5000", sampleInput: "1 2 3 4 5", expectedOutput: "5 4 3 2 1", hint: "Iterate through the list using three pointers: prev (null), curr (head), and next.", solution: "Initialize prev = null, curr = head. While curr != null: store next = curr.next, reverse link curr.next = prev, move prev = curr and curr = next. Return prev."
},

{
  id: 33, title: "Merge Two Sorted Lists", difficulty: "Easy", topic: "Linked List", companies: ["Google", "Amazon", "Meta", "Microsoft"], description: "You are given the heads of two sorted linked lists list1 and list2. Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.", example: "Input: list1 = [1,2,4], list2 = [1,3,4]\nOutput: [1,1,2,3,4]", constraints: "0 <= Number of nodes <= 50\n-100 <= Node.val <= 100", sampleInput: "1 2 4\n1 3 4", expectedOutput: "1 1 2 3 4", hint: "Create a dummy head node. Compare current nodes of list1 and list2 and append the smaller one.", solution: "Use dummy node dummy = new ListNode(0). While list1 and list2 exist, append smaller val node to tail. Attach any remaining nodes at the end."
},

{
  id: 34, title: "Remove Nth Node From End of List", difficulty: "Medium", topic: "Linked List", companies: ["Amazon", "Meta", "Google", "Microsoft"], description: "Given the head of a linked list, remove the nth node from the end of the list and return its head.", example: "Input: head = [1,2,3,4,5], n = 2\nOutput: [1,2,3,5]", constraints: "1 <= Number of nodes <= 30\n1 <= n <= size of list", sampleInput: "1 2 3 4 5\n2", expectedOutput: "1 2 3 5", hint: "Maintain two pointers with an n-node gap between them.", solution: "Advance fast pointer n steps ahead. Then move dummy/slow and fast simultaneously until fast reaches the end. Update slow.next = slow.next.next."
},

{
  id: 35, title: "Add Two Numbers", difficulty: "Medium", topic: "Linked List", companies: ["Meta", "Amazon", "Microsoft", "Google"], description: "You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.", example: "Input: l1 = [2,4,3], l2 = [5,6,4]\nOutput: [7,0,8]\nExplanation: 342 + 465 = 807.", constraints: "1 <= Number of nodes <= 100\n0 <= Node.val <= 9", sampleInput: "2 4 3\n5 6 4", expectedOutput: "7 0 8", hint: "Simulate elementary math addition column-by-column keeping track of the carry.", solution: "Loop while l1 != null || l2 != null || carry != 0. Sum = val1 + val2 + carry. New node value = sum % 10, carry = sum / 10."
},

{
  id: 36, title: "Implement Queue using Stacks", difficulty: "Easy", topic: "Stack", companies: ["Google"], description: "Queue using stacks.", example: "push,pop operations", constraints: "1 <= ops <= 100"
},

{
  id: 37, title: "Min Stack", difficulty: "Medium", topic: "Stack", companies: ["Amazon"], description: "Stack with min retrieval.", example: "push,pop,getMin", constraints: "1 <= ops <= 3*10^4"
},

{
  id: 38, title: "Daily Temperatures", difficulty: "Medium", topic: "Stack", companies: ["Google"], description: "Days until warmer temperature.", example: "[73,74,75] → [1,1,0]", constraints: "1 <= n <= 10^5"
},

{
  id: 39, title: "Evaluate Reverse Polish Notation", difficulty: "Medium", topic: "Stack", companies: ["Amazon"], description: "Evaluate postfix expression.", example: "[2,1,+,3,*] → 9", constraints: "1 <= n <= 10^4"
},

{
  id: 40, title: "Generate Parentheses", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Generate valid parentheses.", example: "n=3", constraints: "1 <= n <= 8"
},{
  id: 41, title: "Binary Tree Inorder Traversal", difficulty: "Easy", topic: "Tree", companies: ["Amazon"], description: "Return inorder traversal.", example: "[1,null,2,3]", constraints: "0 <= n <= 100"
},

{
  id: 42, title: "Maximum Depth of Binary Tree", difficulty: "Easy", topic: "Tree", companies: ["Google"], description: "Find tree depth.", example: "[3,9,20,null,null,15,7] → 3", constraints: "0 <= n <= 10^4"
},

{
  id: 43, title: "Same Tree", difficulty: "Easy", topic: "Tree", companies: ["Microsoft"], description: "Check if trees are identical.", example: "[1,2,3],[1,2,3]", constraints: "0 <= n <= 100"
},

{
  id: 44, title: "Invert Binary Tree", difficulty: "Easy", topic: "Tree", companies: ["Google"], description: "Invert a binary tree.", example: "[4,2,7,1,3,6,9]", constraints: "0 <= n <= 100"
},

{
  id: 45, title: "Balanced Binary Tree", difficulty: "Easy", topic: "Tree", companies: ["Amazon"], description: "Check tree balance.", example: "[3,9,20,null,null,15,7]", constraints: "0 <= n <= 5000"
},

{
  id: 46, title: "Diameter of Binary Tree", difficulty: "Easy", topic: "Tree", companies: ["Meta"], description: "Find longest path.", example: "[1,2,3,4,5] → 3", constraints: "1 <= n <= 10^4"
},

{
  id: 47, title: "Path Sum", difficulty: "Easy", topic: "Tree", companies: ["Google"], description: "Check root-to-leaf path sum.", example: "target=22", constraints: "0 <= n <= 5000"
},

{
  id: 48, title: "Binary Tree Level Order Traversal", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Return level order traversal.", example: "[3,9,20,null,null,15,7]", constraints: "0 <= n <= 2000"
},

{
  id: 49, title: "Validate Binary Search Tree", difficulty: "Medium", topic: "BST", companies: ["Google"], description: "Validate BST.", example: "[2,1,3] → true", constraints: "1 <= n <= 10^4"
},

{
  id: 50, title: "Kth Smallest Element in BST", difficulty: "Medium", topic: "BST", companies: ["Amazon"], description: "Find kth smallest node.", example: "k=1", constraints: "1 <= n <= 10^4"
},

{
  id: 51, title: "Lowest Common Ancestor of BST", difficulty: "Medium", topic: "BST", companies: ["Microsoft"], description: "Find common ancestor.", example: "p=2,q=8", constraints: "2 <= n <= 10^5"
},

{
  id: 52, title: "Construct Binary Tree from Traversals", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Build tree from traversals.", example: "preorder,inorder", constraints: "1 <= n <= 3000"
},

{
  id: 53, title: "Number of Islands", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Count islands in grid.", example: "grid → 3", constraints: "1 <= m,n <= 300"
},

{
  id: 54, title: "Clone Graph", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Deep copy graph.", example: "Connected graph", constraints: "0 <= nodes <= 100"
},

{
  id: 55, title: "Course Schedule", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Check if courses can be finished.", example: "2,[[1,0]]", constraints: "1 <= n <= 2000"
},

{
  id: 56, title: "Pacific Atlantic Water Flow", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Cells reaching both oceans.", example: "heights matrix", constraints: "1 <= m,n <= 200"
},

{
  id: 57, title: "Graph Valid Tree", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Check if graph is tree.", example: "n=5", constraints: "1 <= n <= 2000"
},

{
  id: 58, title: "Word Ladder", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Shortest transformation sequence.", example: "hit → cog", constraints: "1 <= n <= 5000"
},

{
  id: 59, title: "Network Delay Time", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Find signal delay.", example: "times=[[2,1,1]]", constraints: "1 <= n <= 100"
},

{
  id: 60, title: "Alien Dictionary", difficulty: "Hard", topic: "Graph", companies: ["Meta"], description: "Determine character order.", example: "[wrt,wrf,er]", constraints: "1 <= n <= 100"
},{
  id: 61, title: "Meeting Rooms", difficulty: "Easy", topic: "Intervals", companies: ["Google"], description: "Check meeting conflicts.", example: "[[0,30],[5,10]]", constraints: "1 <= n <= 10^4"
},

{
  id: 62, title: "Meeting Rooms II", difficulty: "Medium", topic: "Heap", companies: ["Amazon"], description: "Minimum meeting rooms required.", example: "[[0,30],[5,10],[15,20]]", constraints: "1 <= n <= 10^4"
},

{
  id: 63, title: "Insert Interval", difficulty: "Medium", topic: "Intervals", companies: ["Google"], description: "Insert and merge interval.", example: "[[1,3],[6,9]], [2,5]", constraints: "1 <= n <= 10^4"
},

{
  id: 64, title: "Non-overlapping Intervals", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Remove minimum intervals.", example: "[[1,2],[2,3],[3,4],[1,3]]", constraints: "1 <= n <= 10^5"
},

{
  id: 65, title: "Task Scheduler", difficulty: "Medium", topic: "Heap", companies: ["Amazon"], description: "Minimum intervals to finish tasks.", example: "[A,A,A,B,B,B], n=2", constraints: "1 <= n <= 10^4"
},

{
  id: 66, title: "K Closest Points to Origin", difficulty: "Medium", topic: "Heap", companies: ["Google"], description: "Return k closest points.", example: "[[1,3],[-2,2]], k=1", constraints: "1 <= n <= 10^4"
},

{
  id: 67, title: "Last Stone Weight", difficulty: "Easy", topic: "Heap", companies: ["Amazon"], description: "Simulate stone smashing.", example: "[2,7,4,1,8,1]", constraints: "1 <= n <= 30"
},

{
  id: 68, title: "Find K Largest Elements", difficulty: "Medium", topic: "Heap", companies: ["Microsoft"], description: "Return k largest numbers.", example: "[3,2,1,5,6,4], k=2", constraints: "1 <= n <= 10^5"
},

{
  id: 69, title: "Merge K Sorted Lists", difficulty: "Hard", topic: "Heap", companies: ["Google"], description: "Merge linked lists.", example: "[[1,4,5],[1,3,4]]", constraints: "k <= 10^4"
},

{
  id: 70, title: "Find Median from Data Stream", difficulty: "Hard", topic: "Heap", companies: ["Amazon"], description: "Maintain running median.", example: "addNum(), findMedian()", constraints: "1 <= ops <= 5*10^4"
},

{
  id: 71, title: "Jump Game", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Reach last index.", example: "[2,3,1,1,4] → true", constraints: "1 <= n <= 10^4"
},

{
  id: 72, title: "Jump Game II", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "Minimum jumps required.", example: "[2,3,1,1,4] → 2", constraints: "1 <= n <= 10^4"
},

{
  id: 73, title: "Gas Station", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Complete circular route.", example: "gas=[1,2,3,4,5]", constraints: "1 <= n <= 10^5"
},

{
  id: 74, title: "Hand of Straights", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Arrange consecutive groups.", example: "[1,2,3,6,2,3,4,7,8]", constraints: "1 <= n <= 10^4"
},

{
  id: 75, title: "Partition Labels", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "Partition string labels.", example: "ababcbacadefegdehijhklij", constraints: "1 <= n <= 500"
},

{
  id: 76, title: "Maximum Product Subarray", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Maximum product subarray.", example: "[2,3,-2,4] → 6", constraints: "1 <= n <= 2*10^4"
},

{
  id: 77, title: "Word Break", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Check valid word segmentation.", example: "leetcode", constraints: "1 <= n <= 300"
},

{
  id: 78, title: "Longest Increasing Subsequence", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Find LIS length.", example: "[10,9,2,5,3,7,101,18]", constraints: "1 <= n <= 2500"
},

{
  id: 79, title: "Partition Equal Subset Sum", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Split into equal subsets.", example: "[1,5,11,5]", constraints: "1 <= n <= 200"
},

{
  id: 80, title: "Decode Ways", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Count decoding ways.", example: "\"226\" → 3", constraints: "1 <= n <= 100"
},{
  id: 81, title: "Combination Sum", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Find all combinations reaching target.", example: "[2,3,6,7], target=7", constraints: "1 <= n <= 30"
},

{
  id: 82, title: "Combination Sum II", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Unique combinations reaching target.", example: "[10,1,2,7,6,1,5]", constraints: "1 <= n <= 100"
},

{
  id: 83, title: "Subsets", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Generate all subsets.", example: "[1,2,3]", constraints: "1 <= n <= 10"
},

{
  id: 84, title: "Subsets II", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Generate unique subsets.", example: "[1,2,2]", constraints: "1 <= n <= 10"
},

{
  id: 85, title: "Permutations", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Generate all permutations.", example: "[1,2,3]", constraints: "1 <= n <= 6"
},

{
  id: 86, title: "Permutations II", difficulty: "Medium", topic: "Backtracking", companies: ["Microsoft"], description: "Generate unique permutations.", example: "[1,1,2]", constraints: "1 <= n <= 8"
},

{
  id: 87, title: "Word Search", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Find word in board.", example: "ABCCED", constraints: "1 <= m,n <= 6"
},

{
  id: 88, title: "Palindrome Partitioning", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Partition string into palindromes.", example: "\"aab\"", constraints: "1 <= n <= 16"
},

{
  id: 89, title: "Letter Combinations of Phone Number", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Generate phone combinations.", example: "\"23\"", constraints: "0 <= n <= 4"
},

{
  id: 90, title: "N-Queens", difficulty: "Hard", topic: "Backtracking", companies: ["Amazon"], description: "Place N queens safely.", example: "n=4", constraints: "1 <= n <= 9"
},

{
  id: 91, title: "Implement Trie", difficulty: "Medium", topic: "Trie", companies: ["Google"], description: "Build Trie data structure.", example: "insert/search", constraints: "1 <= words <= 3000"
},

{
  id: 92, title: "Design Add and Search Words", difficulty: "Medium", topic: "Trie", companies: ["Amazon"], description: "Trie with wildcard search.", example: "addWord/search", constraints: "1 <= ops <= 10^4"
},

{
  id: 93, title: "Word Search II", difficulty: "Hard", topic: "Trie", companies: ["Google"], description: "Find multiple words in board.", example: "board + words", constraints: "1 <= words <= 3*10^4"
},

{
  id: 94, title: "Redundant Connection", difficulty: "Medium", topic: "Union Find", companies: ["Meta"], description: "Find extra edge.", example: "[[1,2],[1,3],[2,3]]", constraints: "3 <= n <= 1000"
},

{
  id: 95, title: "Number of Connected Components", difficulty: "Medium", topic: "Union Find", companies: ["Amazon"], description: "Count graph components.", example: "n=5", constraints: "1 <= n <= 2000"
},

{
  id: 96, title: "Accounts Merge", difficulty: "Medium", topic: "Union Find", companies: ["Google"], description: "Merge common accounts.", example: "accounts list", constraints: "1 <= n <= 1000"
},

{
  id: 97, title: "Graph Bipartite", difficulty: "Medium", topic: "Graph", companies: ["Microsoft"], description: "Check bipartite graph.", example: "[[1,3],[0,2]]", constraints: "1 <= n <= 100"
},

{
  id: 98, title: "Rotting Oranges", difficulty: "Medium", topic: "BFS", companies: ["Amazon"], description: "Minutes until all oranges rot.", example: "grid", constraints: "1 <= m,n <= 10"
},

{
  id: 99, title: "Walls and Gates", difficulty: "Medium", topic: "BFS", companies: ["Google"], description: "Fill distances to gates.", example: "rooms matrix", constraints: "1 <= m,n <= 250"
},

{
  id: 100, title: "Shortest Path in Binary Matrix", difficulty: "Medium", topic: "BFS", companies: ["Meta"], description: "Find shortest clear path.", example: "grid", constraints: "1 <= n <= 100"
},{
  id: 101, title: "Unique Paths", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Count unique paths in grid.", example: "m=3,n=7 → 28", constraints: "1 <= m,n <= 100"
},

{
  id: 102, title: "Unique Paths II", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Count paths with obstacles.", example: "grid with obstacles", constraints: "1 <= m,n <= 100"
},

{
  id: 103, title: "Minimum Path Sum", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Minimum sum path.", example: "grid", constraints: "1 <= m,n <= 200"
},

{
  id: 104, title: "Dungeon Game", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Minimum health required.", example: "dungeon matrix", constraints: "1 <= m,n <= 200"
},

{
  id: 105, title: "Edit Distance", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Minimum operations to convert string.", example: "horse → ros", constraints: "1 <= n <= 500"
},

{
  id: 106, title: "Distinct Subsequences", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Count distinct subsequences.", example: "rabbbit → rabbit", constraints: "1 <= n <= 1000"
},

{
  id: 107, title: "Longest Common Subsequence", difficulty: "Medium", topic: "DP", companies: ["Microsoft"], description: "Find LCS length.", example: "abcde,ace → 3", constraints: "1 <= n <= 1000"
},

{
  id: 108, title: "Target Sum", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Ways to assign signs.", example: "[1,1,1,1,1],3", constraints: "1 <= n <= 20"
},

{
  id: 109, title: "Burst Balloons", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Maximum coins collected.", example: "[3,1,5,8]", constraints: "1 <= n <= 300"
},

{
  id: 110, title: "Interleaving String", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Check interleaving strings.", example: "aabcc,dbbca", constraints: "1 <= n <= 200"
},

{
  id: 111, title: "Reconstruct Itinerary", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Find valid itinerary.", example: "tickets list", constraints: "1 <= n <= 300"
},

{
  id: 112, title: "Cheapest Flights Within K Stops", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Minimum flight cost.", example: "n=3", constraints: "1 <= n <= 100"
},

{
  id: 113, title: "Path With Maximum Probability", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Maximum success path.", example: "edges", constraints: "1 <= n <= 10^4"
},

{
  id: 114, title: "Swim in Rising Water", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Minimum time to reach end.", example: "grid", constraints: "2 <= n <= 50"
},

{
  id: 115, title: "Minimum Cost to Connect Points", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Minimum spanning tree.", example: "points", constraints: "1 <= n <= 1000"
},

{
  id: 116, title: "Word Break II", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Return all valid sentences.", example: "catsanddog", constraints: "1 <= n <= 20"
},

{
  id: 117, title: "Serialize and Deserialize Binary Tree", difficulty: "Hard", topic: "Tree", companies: ["Amazon"], description: "Encode and decode tree.", example: "serialize(root)", constraints: "0 <= n <= 10^4"
},

{
  id: 118, title: "Binary Tree Maximum Path Sum", difficulty: "Hard", topic: "Tree", companies: ["Meta"], description: "Maximum path sum.", example: "[1,2,3] → 6", constraints: "1 <= n <= 3*10^4"
},

{
  id: 119, title: "Count Good Nodes in Binary Tree", difficulty: "Medium", topic: "Tree", companies: ["Google"], description: "Count good nodes.", example: "[3,1,4,3]", constraints: "1 <= n <= 10^5"
},

{
  id: 120, title: "House Robber III", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Rob houses in tree.", example: "[3,2,3,null,3,null,1]", constraints: "1 <= n <= 10^4"
},{
  id: 121, title: "Single Number", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Google"], description: "Find unique element.", example: "[2,2,1] → 1", constraints: "1 <= n <= 3*10^4"
},

{
  id: 122, title: "Number of 1 Bits", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Amazon"], description: "Count set bits.", example: "11 → 3", constraints: "32-bit integer"
},

{
  id: 123, title: "Counting Bits", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Meta"], description: "Count bits from 0 to n.", example: "2 → [0,1,1]", constraints: "0 <= n <= 10^5"
},

{
  id: 124, title: "Missing Number", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Microsoft"], description: "Find missing number.", example: "[3,0,1] → 2", constraints: "1 <= n <= 10^4"
},

{
  id: 125, title: "Reverse Bits", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Google"], description: "Reverse binary bits.", example: "43261596", constraints: "32-bit integer"
},

{
  id: 126, title: "Sum of Two Integers", difficulty: "Medium", topic: "Bit Manipulation", companies: ["Amazon"], description: "Add without + operator.", example: "1+2 → 3", constraints: "-1000 <= a,b <= 1000"
},

{
  id: 127, title: "Counting Primes", difficulty: "Medium", topic: "Math", companies: ["Google"], description: "Count prime numbers.", example: "10 → 4", constraints: "0 <= n <= 5*10^6"
},

{
  id: 128, title: "Pow(x,n)", difficulty: "Medium", topic: "Math", companies: ["Amazon"], description: "Calculate power.", example: "2^10 → 1024", constraints: "-100 <= x <= 100"
},

{
  id: 129, title: "Happy Number", difficulty: "Easy", topic: "Math", companies: ["Meta"], description: "Determine happy number.", example: "19 → true", constraints: "1 <= n <= 2^31-1"
},

{
  id: 130, title: "Rotate Image", difficulty: "Medium", topic: "Matrix", companies: ["Google"], description: "Rotate matrix 90 degrees.", example: "3x3 matrix", constraints: "1 <= n <= 20"
},

{
  id: 131, title: "Set Matrix Zeroes", difficulty: "Medium", topic: "Matrix", companies: ["Amazon"], description: "Set rows and columns to zero.", example: "matrix", constraints: "1 <= m,n <= 200"
},

{
  id: 132, title: "Spiral Matrix", difficulty: "Medium", topic: "Matrix", companies: ["Microsoft"], description: "Return spiral order.", example: "matrix", constraints: "1 <= m,n <= 10"
},

{
  id: 133, title: "Search a 2D Matrix", difficulty: "Medium", topic: "Matrix", companies: ["Google"], description: "Search target in matrix.", example: "target=3", constraints: "1 <= m,n <= 100"
},

{
  id: 134, title: "Kth Largest Element in Array", difficulty: "Medium", topic: "Heap", companies: ["Amazon"], description: "Find kth largest element.", example: "[3,2,1,5,6,4], k=2", constraints: "1 <= n <= 10^5"
},

{
  id: 135, title: "Find Peak Element", difficulty: "Medium", topic: "Binary Search", companies: ["Google"], description: "Find peak index.", example: "[1,2,3,1]", constraints: "1 <= n <= 1000"
},

{
  id: 136, title: "Search Insert Position", difficulty: "Easy", topic: "Binary Search", companies: ["Meta"], description: "Find insert position.", example: "[1,3,5,6],5 → 2", constraints: "1 <= n <= 10^4"
},

{
  id: 137, title: "First Bad Version", difficulty: "Easy", topic: "Binary Search", companies: ["Microsoft"], description: "Find first bad version.", example: "n=5", constraints: "1 <= n <= 2^31-1"
},

{
  id: 138, title: "Find First and Last Position", difficulty: "Medium", topic: "Binary Search", companies: ["Amazon"], description: "Find target range.", example: "[5,7,7,8,8,10]", constraints: "0 <= n <= 10^5"
},

{
  id: 139, title: "Time Based Key Value Store", difficulty: "Medium", topic: "Binary Search", companies: ["Google"], description: "Store values by timestamp.", example: "set/get", constraints: "1 <= ops <= 2*10^5"
},

{
  id: 140, title: "Search Suggestions System", difficulty: "Medium", topic: "Trie", companies: ["Amazon"], description: "Suggest products.", example: "mouse", constraints: "1 <= products <= 1000"
},{
  id: 141, title: "Next Greater Element I", difficulty: "Easy", topic: "Monotonic Stack", companies: ["Google"], description: "Find next greater element.", example: "[4,1,2],[1,3,4,2]", constraints: "1 <= n <= 1000"
},

{
  id: 142, title: "Next Greater Element II", difficulty: "Medium", topic: "Monotonic Stack", companies: ["Amazon"], description: "Circular next greater element.", example: "[1,2,1]", constraints: "1 <= n <= 10^4"
},

{
  id: 143, title: "Largest Rectangle in Histogram", difficulty: "Hard", topic: "Monotonic Stack", companies: ["Google"], description: "Find largest rectangle area.", example: "[2,1,5,6,2,3]", constraints: "1 <= n <= 10^5"
},

{
  id: 144, title: "Trapping Rain Water", difficulty: "Hard", topic: "Monotonic Stack", companies: ["Amazon"], description: "Calculate trapped rain water.", example: "[0,1,0,2,1,0,1,3]", constraints: "1 <= n <= 2*10^4"
},

{
  id: 145, title: "Online Stock Span", difficulty: "Medium", topic: "Monotonic Stack", companies: ["Meta"], description: "Calculate stock span.", example: "prices stream", constraints: "1 <= ops <= 10^4"
},

{
  id: 146, title: "Range Sum Query", difficulty: "Medium", topic: "Segment Tree", companies: ["Google"], description: "Range sum with updates.", example: "sumRange()", constraints: "1 <= n <= 3*10^4"
},

{
  id: 147, title: "Range Minimum Query", difficulty: "Medium", topic: "Segment Tree", companies: ["Amazon"], description: "Range minimum query.", example: "query(l,r)", constraints: "1 <= n <= 10^5"
},

{
  id: 148, title: "Count of Smaller Numbers After Self", difficulty: "Hard", topic: "Segment Tree", companies: ["Google"], description: "Count smaller elements after index.", example: "[5,2,6,1]", constraints: "1 <= n <= 10^5"
},

{
  id: 149, title: "My Calendar I", difficulty: "Medium", topic: "Segment Tree", companies: ["Meta"], description: "Calendar booking system.", example: "book(start,end)", constraints: "1 <= ops <= 1000"
},

{
  id: 150, title: "Skyline Problem", difficulty: "Hard", topic: "Heap", companies: ["Google"], description: "Find city skyline.", example: "buildings array", constraints: "1 <= n <= 10^4"
},

{
  id: 151, title: "Find Median from Data Stream", difficulty: "Hard", topic: "Heap", companies: ["Amazon"], description: "Maintain running median.", example: "addNum(), findMedian()", constraints: "1 <= ops <= 5*10^4"
},

{
  id: 152, title: "IPO", difficulty: "Hard", topic: "Heap", companies: ["Google"], description: "Maximize capital.", example: "profits, capital", constraints: "1 <= n <= 10^5"
},

{
  id: 153, title: "Sliding Window Maximum", difficulty: "Hard", topic: "Deque", companies: ["Amazon"], description: "Maximum in sliding window.", example: "[1,3,-1,-3,5,3,6,7]", constraints: "1 <= n <= 10^5"
},

{
  id: 154, title: "Minimum Size Subarray Sum", difficulty: "Medium", topic: "Sliding Window", companies: ["Meta"], description: "Smallest subarray meeting target.", example: "target=7", constraints: "1 <= n <= 10^5"
},

{
  id: 155, title: "Fruit Into Baskets", difficulty: "Medium", topic: "Sliding Window", companies: ["Google"], description: "Longest subarray with 2 types.", example: "[1,2,1]", constraints: "1 <= n <= 10^5"
},

{
  id: 156, title: "Subarray Product Less Than K", difficulty: "Medium", topic: "Sliding Window", companies: ["Amazon"], description: "Count valid subarrays.", example: "[10,5,2,6],100", constraints: "1 <= n <= 3*10^4"
},

{
  id: 157, title: "Longest Mountain in Array", difficulty: "Medium", topic: "Array", companies: ["Google"], description: "Find longest mountain.", example: "[2,1,4,7,3,2,5]", constraints: "1 <= n <= 10^4"
},

{
  id: 158, title: "Minimum Domino Rotations", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "Minimum rotations required.", example: "tops,bottoms", constraints: "2 <= n <= 2*10^4"
},

{
  id: 159, title: "Split Array Largest Sum", difficulty: "Hard", topic: "Binary Search", companies: ["Google"], description: "Minimize largest split sum.", example: "[7,2,5,10,8],2", constraints: "1 <= n <= 1000"
},

{
  id: 160, title: "Capacity To Ship Packages", difficulty: "Medium", topic: "Binary Search", companies: ["Amazon"], description: "Minimum ship capacity.", example: "[1,2,3,4,5],5", constraints: "1 <= n <= 5*10^4"
},{
  id: 161, title: "Dijkstra Algorithm", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Shortest path in weighted graph.", example: "source=0", constraints: "1 <= V <= 10^4"
},
{
  id: 162, title: "Bellman Ford", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Shortest path with negative weights.", example: "graph", constraints: "1 <= V <= 500"
},
{
  id: 163, title: "Floyd Warshall", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "All pairs shortest path.", example: "matrix", constraints: "1 <= V <= 100"
},
{
  id: 164, title: "Topological Sort", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Order vertices in DAG.", example: "graph", constraints: "1 <= V <= 10^4"
},
{
  id: 165, title: "Detect Cycle in Graph", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Check cycle existence.", example: "graph", constraints: "1 <= V <= 10^4"
},
{
  id: 166, title: "Strongly Connected Components", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Find SCCs.", example: "graph", constraints: "1 <= V <= 10^4"
},
{
  id: 167, title: "Articulation Points", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Find cut vertices.", example: "graph", constraints: "1 <= V <= 10^4"
},
{
  id: 168, title: "Bridges in Graph", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Find bridges.", example: "graph", constraints: "1 <= V <= 10^4"
},
{
  id: 169, title: "Minimum Spanning Tree", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Find MST.", example: "graph", constraints: "1 <= E <= 10^5"
},
{
  id: 170, title: "Disjoint Set Union", difficulty: "Medium", topic: "DSU", companies: ["Amazon"], description: "Union Find operations.", example: "union(), find()", constraints: "1 <= n <= 10^5"
},
{
  id: 171, title: "Kruskal Algorithm", difficulty: "Medium", topic: "DSU", companies: ["Google"], description: "Build MST.", example: "edges", constraints: "1 <= E <= 10^5"
},
{
  id: 172, title: "Prim Algorithm", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Minimum spanning tree.", example: "graph", constraints: "1 <= V <= 10^4"
},
{
  id: 173, title: "Shortest Bridge", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Connect two islands.", example: "grid", constraints: "2 <= n <= 100"
},
{
  id: 174, title: "Open the Lock", difficulty: "Medium", topic: "BFS", companies: ["Meta"], description: "Minimum moves to unlock.", example: "0000 → target", constraints: "1 <= deadends <= 500"
},
{
  id: 175, title: "Bus Routes", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Minimum buses to destination.", example: "routes", constraints: "1 <= routes <= 500"
},
{
  id: 176, title: "Course Schedule II", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Return course order.", example: "prerequisites", constraints: "1 <= n <= 2000"
},
{
  id: 177, title: "Evaluate Division", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Evaluate equations.", example: "a/b=2", constraints: "1 <= equations <= 20"
},
{
  id: 178, title: "Find Eventual Safe States", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Find safe nodes.", example: "graph", constraints: "1 <= n <= 10^4"
},
{
  id: 179, title: "Shortest Path Visiting All Nodes", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Visit every node.", example: "graph", constraints: "1 <= n <= 12"
},
{
  id: 180, title: "Network Connectivity", difficulty: "Medium", topic: "DSU", companies: ["Meta"], description: "Connect computers.", example: "connections", constraints: "1 <= n <= 10^5"
},
{
  id: 181, title: "Maximum XOR of Two Numbers", difficulty: "Medium", topic: "Trie", companies: ["Google"], description: "Find maximum XOR.", example: "[3,10,5,25]", constraints: "1 <= n <= 2*10^5"
},
{
  id: 182, title: "Map Sum Pairs", difficulty: "Medium", topic: "Trie", companies: ["Amazon"], description: "Prefix sum Trie.", example: "insert,sum", constraints: "1 <= ops <= 50"
},
{
  id: 183, title: "Longest Word in Dictionary", difficulty: "Medium", topic: "Trie", companies: ["Google"], description: "Find longest valid word.", example: "words", constraints: "1 <= words <= 1000"
},
{
  id: 184, title: "Implement Magic Dictionary", difficulty: "Medium", topic: "Trie", companies: ["Meta"], description: "Search one modified char.", example: "buildDict", constraints: "1 <= words <= 100"
},
{
  id: 185, title: "Prefix and Suffix Search", difficulty: "Hard", topic: "Trie", companies: ["Amazon"], description: "Prefix suffix lookup.", example: "WordFilter", constraints: "1 <= words <= 10^4"
},
{
  id: 186, title: "Maximum Depth N-ary Tree", difficulty: "Easy", topic: "Tree", companies: ["Google"], description: "Find depth.", example: "root", constraints: "0 <= n <= 10^4"
},
{
  id: 187, title: "Symmetric Tree", difficulty: "Easy", topic: "Tree", companies: ["Amazon"], description: "Check symmetry.", example: "[1,2,2,3,4,4,3]", constraints: "1 <= n <= 1000"
},
{
  id: 188, title: "Convert Sorted Array to BST", difficulty: "Easy", topic: "BST", companies: ["Meta"], description: "Create balanced BST.", example: "[-10,-3,0,5,9]", constraints: "1 <= n <= 10^4"
},
{
  id: 189, title: "Recover Binary Search Tree", difficulty: "Hard", topic: "BST", companies: ["Google"], description: "Fix swapped BST.", example: "tree", constraints: "2 <= n <= 1000"
},
{
  id: 190, title: "Populating Next Right Pointers", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Connect nodes level wise.", example: "tree", constraints: "1 <= n <= 6000"
},
{
  id: 191, title: "Flatten Binary Tree", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Flatten to linked list.", example: "tree", constraints: "1 <= n <= 2000"
},
{
  id: 192, title: "Sum Root to Leaf Numbers", difficulty: "Medium", topic: "Tree", companies: ["Google"], description: "Sum path numbers.", example: "tree", constraints: "1 <= n <= 1000"
},
{
  id: 193, title: "Path Sum II", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "All valid paths.", example: "targetSum", constraints: "0 <= n <= 5000"
},
{
  id: 194, title: "Binary Tree Zigzag Traversal", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Zigzag order.", example: "tree", constraints: "0 <= n <= 2000"
},
{
  id: 195, title: "Boundary Traversal", difficulty: "Medium", topic: "Tree", companies: ["Google"], description: "Print boundary nodes.", example: "tree", constraints: "1 <= n <= 10^4"
},
{
  id: 196, title: "Vertical Order Traversal", difficulty: "Hard", topic: "Tree", companies: ["Amazon"], description: "Vertical tree traversal.", example: "tree", constraints: "1 <= n <= 1000"
},
{
  id: 197, title: "Kth Largest in BST", difficulty: "Medium", topic: "BST", companies: ["Meta"], description: "Find kth largest node.", example: "k=2", constraints: "1 <= n <= 10^4"
},
{
  id: 198, title: "Lowest Common Ancestor", difficulty: "Medium", topic: "Tree", companies: ["Google"], description: "Find common ancestor.", example: "p,q", constraints: "2 <= n <= 10^5"
},
{
  id: 199, title: "BST Iterator", difficulty: "Medium", topic: "BST", companies: ["Amazon"], description: "Implement BST iterator.", example: "next(),hasNext()", constraints: "1 <= n <= 10^5"
},
{
  id: 200, title: "Serialize BST", difficulty: "Medium", topic: "BST", companies: ["Meta"], description: "Serialize BST.", example: "tree", constraints: "0 <= n <= 10^4"
},
{
  id: 201, title: "Sudoku Solver", difficulty: "Hard", topic: "Backtracking", companies: ["Google"], description: "Solve Sudoku board.", example: "9x9 board", constraints: "Fixed size"
},
{
  id: 202, title: "Rat in a Maze", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Find all paths.", example: "matrix", constraints: "1 <= n <= 10"
},
{
  id: 203, title: "M Coloring Problem", difficulty: "Hard", topic: "Backtracking", companies: ["Meta"], description: "Color graph using M colors.", example: "graph", constraints: "1 <= V <= 20"
},
{
  id: 204, title: "Knight Tour", difficulty: "Hard", topic: "Backtracking", companies: ["Google"], description: "Knight visits all cells.", example: "8x8 board", constraints: "1 <= n <= 8"
},
{
  id: 205, title: "Combination Sum III", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Choose k numbers.", example: "k=3,n=7", constraints: "1 <= k <= 9"
},
{
  id: 206, title: "Restore IP Addresses", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Generate valid IPs.", example: "25525511135", constraints: "1 <= n <= 20"
},
{
  id: 207, title: "Beautiful Arrangement", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Count arrangements.", example: "n=3", constraints: "1 <= n <= 15"
},
{
  id: 208, title: "Matchsticks to Square", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Form square.", example: "[1,1,2,2,2]", constraints: "1 <= n <= 15"
},
{
  id: 209, title: "Partition to K Equal Sum Subsets", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Partition array.", example: "[4,3,2,3,5,2,1]", constraints: "1 <= n <= 16"
},
{
  id: 210, title: "Expression Add Operators", difficulty: "Hard", topic: "Backtracking", companies: ["Google"], description: "Add operators to target.", example: "123,target=6", constraints: "1 <= n <= 10"
},{
  id: 211, title: "Longest Valid Parentheses", difficulty: "Hard", topic: "Stack", companies: ["Google"], description: "Find longest valid parentheses substring.", example: "(() → 2", constraints: "1 <= n <= 3*10^4"
},

{
  id: 212, title: "Basic Calculator", difficulty: "Hard", topic: "Stack", companies: ["Amazon"], description: "Evaluate expression.", example: "1+(2-3)", constraints: "1 <= n <= 3*10^5"
},

{
  id: 213, title: "Basic Calculator II", difficulty: "Medium", topic: "Stack", companies: ["Meta"], description: "Evaluate arithmetic expression.", example: "3+2*2", constraints: "1 <= n <= 3*10^5"
},

{
  id: 214, title: "Decode String", difficulty: "Medium", topic: "Stack", companies: ["Google"], description: "Decode encoded string.", example: "3[a2[c]]", constraints: "1 <= n <= 30"
},

{
  id: 215, title: "Asteroid Collision", difficulty: "Medium", topic: "Stack", companies: ["Amazon"], description: "Simulate collisions.", example: "[5,10,-5]", constraints: "2 <= n <= 10^4"
},

{
  id: 216, title: "Remove K Digits", difficulty: "Medium", topic: "Stack", companies: ["Google"], description: "Smallest number after removal.", example: "1432219, k=3", constraints: "1 <= n <= 10^5"
},

{
  id: 217, title: "Daily Temperatures II", difficulty: "Medium", topic: "Stack", companies: ["Meta"], description: "Next warmer day.", example: "[73,74,75]", constraints: "1 <= n <= 10^5"
},

{
  id: 218, title: "Car Fleet", difficulty: "Medium", topic: "Stack", companies: ["Amazon"], description: "Count fleets reaching target.", example: "target=12", constraints: "1 <= n <= 10^5"
},

{
  id: 219, title: "Score of Parentheses", difficulty: "Medium", topic: "Stack", companies: ["Google"], description: "Compute score.", example: "()() → 2", constraints: "2 <= n <= 50"
},

{
  id: 220, title: "Simplify Path", difficulty: "Medium", topic: "Stack", companies: ["Amazon"], description: "Simplify Unix path.", example: "/a/./b/../../c/", constraints: "1 <= n <= 3000"
},

{
  id: 221, title: "Longest Increasing Path in Matrix", difficulty: "Hard", topic: "DFS", companies: ["Google"], description: "Find longest path.", example: "matrix", constraints: "1 <= m,n <= 200"
},

{
  id: 222, title: "Surrounded Regions", difficulty: "Medium", topic: "DFS", companies: ["Amazon"], description: "Capture surrounded regions.", example: "board", constraints: "1 <= m,n <= 200"
},

{
  id: 223, title: "Max Area of Island", difficulty: "Medium", topic: "DFS", companies: ["Meta"], description: "Largest island area.", example: "grid", constraints: "1 <= m,n <= 50"
},

{
  id: 224, title: "Flood Fill", difficulty: "Easy", topic: "DFS", companies: ["Google"], description: "Fill connected cells.", example: "image", constraints: "1 <= m,n <= 50"
},

{
  id: 225, title: "Island Perimeter", difficulty: "Easy", topic: "DFS", companies: ["Amazon"], description: "Find island perimeter.", example: "grid", constraints: "1 <= m,n <= 100"
},

{
  id: 226, title: "Count Sub Islands", difficulty: "Medium", topic: "DFS", companies: ["Meta"], description: "Count valid sub-islands.", example: "grid1, grid2", constraints: "1 <= m,n <= 500"
},

{
  id: 227, title: "Keys and Rooms", difficulty: "Medium", topic: "DFS", companies: ["Google"], description: "Visit all rooms.", example: "[[1],[2],[3],[]]", constraints: "1 <= n <= 1000"
},

{
  id: 228, title: "Number of Provinces", difficulty: "Medium", topic: "DFS", companies: ["Amazon"], description: "Count connected provinces.", example: "matrix", constraints: "1 <= n <= 200"
},

{
  id: 229, title: "Clone Graph DFS", difficulty: "Medium", topic: "DFS", companies: ["Meta"], description: "Clone graph using DFS.", example: "graph", constraints: "0 <= nodes <= 100"
},

{
  id: 230, title: "Pacific Atlantic Water Flow II", difficulty: "Medium", topic: "DFS", companies: ["Google"], description: "Reach both oceans.", example: "heights", constraints: "1 <= m,n <= 200"
},

{
  id: 231, title: "Find Duplicate Number", difficulty: "Medium", topic: "Linked List", companies: ["Amazon", "Microsoft", "Google"], description: "Given an array of integers nums containing n + 1 integers where each integer is in the range [1, n] inclusive. There is only one repeated number in nums, return this repeated number.", example: "Input: nums = [1,3,4,2,2]\nOutput: 2", constraints: "1 <= n <= 10^5\nnums[i] is in range [1, n]", sampleInput: "1 3 4 2 2", expectedOutput: "2", hint: "Treat the array as a linked list where nums[i] points to index nums[i], then apply Floyd's Cycle Detection.", solution: "Phase 1: Move slow = nums[slow] and fast = nums[nums[fast]] until they meet. Phase 2: Reset slow to 0, advance slow and fast by 1 step until they meet."
},

{
  id: 232, title: "Reorder List", difficulty: "Medium", topic: "Linked List", companies: ["Google", "Amazon", "Meta"], description: "You are given the head of a singly linked-list L0 \u2192 L1 \u2192 \u2026 \u2192 Ln-1 \u2192 Ln. Reorder the list to be: L0 \u2192 Ln \u2192 L1 \u2192 Ln-1 \u2192 L2 \u2192 Ln-2 \u2192 \u2026 You may not modify the values in the list's nodes.", example: "Input: head = [1,2,3,4,5]\nOutput: [1,5,2,4,3]", constraints: "1 <= Number of nodes <= 5*10^4", sampleInput: "1 2 3 4 5", expectedOutput: "1 5 2 4 3", hint: "1. Find middle node. 2. Reverse second half of list. 3. Merge first half and reversed second half alternately.", solution: "Use slow/fast to find middle. Reverse second half in place. Interleave nodes from first and second half."
},

{
  id: 233, title: "Copy List with Random Pointer", difficulty: "Medium", topic: "Linked List", companies: ["Meta", "Amazon", "Microsoft"], description: "A linked list of length n is given where each node contains an additional random pointer, which could point to any node in the list, or null. Construct a deep copy of the list.", example: "Input: head = [[7,null],[13,0],[11,4],[10,2],[1,0]]\nOutput: Deep copied list", constraints: "0 <= n <= 1000", sampleInput: "7 13 11 10 1", expectedOutput: "7 13 11 10 1", hint: "Use interleaving: create copy node and insert right after original node.", solution: "1. Create interleaved nodes: A -> A' -> B -> B'. 2. Set copy.random = orig.random.next. 3. Separate original and copied lists."
},

{
  id: 234, title: "Sort List", difficulty: "Medium", topic: "Linked List", companies: ["Amazon", "Google", "Meta"], description: "Given the head of a linked list, return the list after sorting it in ascending order in O(n log n) time and O(1) space complexity.", example: "Input: head = [4,2,1,3]\nOutput: [1,2,3,4]", constraints: "0 <= Number of nodes <= 5*10^4", sampleInput: "4 2 1 3", expectedOutput: "1 2 3 4", hint: "Apply Merge Sort recursively: divide the list using slow/fast pointers, sort both halves, and merge.", solution: "Find middle node, disconnect left and right halves. Recursively call sortList on both, then merge two sorted lists."
},

{
  id: 235, title: "Odd Even Linked List", difficulty: "Medium", topic: "Linked List", companies: ["Google", "Amazon", "Microsoft"], description: "Given the head of a singly linked list, group all the nodes with odd indices together followed by the nodes with even indices, and return the reordered list.", example: "Input: head = [1,2,3,4,5]\nOutput: [1,3,5,2,4]", constraints: "0 <= Number of nodes <= 10^4", sampleInput: "1 2 3 4 5", expectedOutput: "1 3 5 2 4", hint: "Maintain odd and even pointers alongside evenHead.", solution: "odd.next = even.next; odd = odd.next; even.next = odd.next; even = even.next. Connect odd.next = evenHead."
},

{
  id: 236, title: "Intersection of Two Linked Lists", difficulty: "Easy", topic: "Linked List", companies: ["Meta", "Amazon", "Apple"], description: "Given the heads of two singly linked-lists headA and headB, return the node at which the two lists intersect. If the two linked lists have no intersection at all, return null.", example: "Input: intersectVal = 8, listA = [4,1,8,4,5], listB = [5,6,1,8,4,5]\nOutput: Intersected at '8'", constraints: "1 <= Number of nodes <= 3*10^4", sampleInput: "4 1 8 4 5\n5 6 1 8 4 5", expectedOutput: "8", hint: "Traverse both lists with two pointers pA and pB. When pA reaches null, redirect to headB; when pB reaches null, redirect to headA.", solution: "Both pointers traverse lenA + lenB. They will meet at the intersection node or both reach null."
},

{
  id: 237, title: "Remove Duplicates from Sorted List", difficulty: "Easy", topic: "Linked List", companies: ["Amazon", "Adobe", "Microsoft"], description: "Given the head of a sorted linked list, delete all duplicates such that each element appears only once. Return the linked list sorted as well.", example: "Input: head = [1,1,2,3,3]\nOutput: [1,2,3]", constraints: "0 <= Number of nodes <= 300", sampleInput: "1 1 2 3 3", expectedOutput: "1 2 3", hint: "Traverse current node: if curr.val == curr.next.val, skip curr.next by curr.next = curr.next.next.", solution: "Single loop pass over the list updating next pointers whenever duplicate adjacent values are found."
},

{
  id: 238, title: "Swap Nodes in Pairs", difficulty: "Medium", topic: "Linked List", companies: ["Google", "Amazon", "Meta"], description: "Given a linked list, swap every two adjacent nodes and return its head. You must solve the problem without modifying the values in the list's nodes.", example: "Input: head = [1,2,3,4]\nOutput: [2,1,4,3]", constraints: "0 <= Number of nodes <= 100", sampleInput: "1 2 3 4", expectedOutput: "2 1 4 3", hint: "Use dummy node. Swap first (p1) and second (p2) nodes by adjusting dummy.next, p1.next, and p2.next.", solution: "Iterate through pairs. Point prev.next to second, second.next to first, and first.next to next pair head."
},

{
  id: 239, title: "Reverse Nodes in k-Group", difficulty: "Hard", topic: "Linked List", companies: ["Meta", "Microsoft", "Amazon"], description: "Given the head of a linked list, reverse the nodes of a list k at a time, and return its modified list.", example: "Input: head = [1,2,3,4,5], k = 2\nOutput: [2,1,4,3,5]", constraints: "1 <= k <= n <= 5000", sampleInput: "1 2 3 4 5\n2", expectedOutput: "2 1 4 3 5", hint: "Count k nodes forward. If k nodes exist, reverse them and recursively attach remaining group.", solution: "Find kth node. Reverse the k nodes. Connect tail of reversed group to result of recursive call on (kth.next)."
},

{
  id: 240, title: "Palindrome Linked List", difficulty: "Easy", topic: "Linked List", companies: ["Amazon", "Microsoft", "Google"], description: "Given the head of a singly linked list, return true if it is a palindrome or false otherwise.", example: "Input: head = [1,2,2,1]\nOutput: true", constraints: "1 <= Number of nodes <= 10^5", sampleInput: "1 2 2 1", expectedOutput: "true", hint: "1. Find middle with slow/fast. 2. Reverse second half. 3. Compare values from head and reversed second half.", solution: "Time complexity O(N), Space complexity O(1) in-place algorithm."
},

{
  id: 241, title: "Implement HashMap", difficulty: "Easy", topic: "Design", companies: ["Google"], description: "Design HashMap.", example: "put/get/remove", constraints: "1 <= ops <= 10^4"
},

{
  id: 242, title: "Implement HashSet", difficulty: "Easy", topic: "Design", companies: ["Amazon"], description: "Design HashSet.", example: "add/remove", constraints: "1 <= ops <= 10^4"
},

{
  id: 243, title: "Design Browser History", difficulty: "Medium", topic: "Design", companies: ["Meta"], description: "Browser navigation.", example: "visit/back/forward", constraints: "1 <= ops <= 5000"
},

{
  id: 244, title: "Design Underground System", difficulty: "Medium", topic: "Design", companies: ["Google"], description: "Track travel times.", example: "checkIn/checkOut", constraints: "1 <= ops <= 2*10^4"
},

{
  id: 245, title: "Design Circular Queue", difficulty: "Medium", topic: "Design", companies: ["Amazon"], description: "Implement circular queue.", example: "enqueue/dequeue", constraints: "1 <= k <= 1000"
},

{
  id: 246, title: "Design Twitter", difficulty: "Medium", topic: "Design", companies: ["Meta"], description: "Mini Twitter system.", example: "postTweet()", constraints: "1 <= ops <= 3*10^4"
},

{
  id: 247, title: "LFU Cache", difficulty: "Hard", topic: "Design", companies: ["Google"], description: "Least frequently used cache.", example: "get/put", constraints: "1 <= capacity <= 10^4"
},

{
  id: 248, title: "Design Snake Game", difficulty: "Medium", topic: "Design", companies: ["Amazon"], description: "Snake game simulation.", example: "move()", constraints: "1 <= moves <= 10^4"
},

{
  id: 249, title: "Design Tic Tac Toe", difficulty: "Medium", topic: "Design", companies: ["Meta"], description: "Efficient TicTacToe.", example: "move()", constraints: "2 <= n <= 100"
},

{
  id: 250, title: "Design File System", difficulty: "Hard", topic: "Design", companies: ["Google"], description: "Create file system.", example: "createPath()", constraints: "1 <= ops <= 10^4"
},{
  id: 251, title: "Jump Game", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "Reach last index.", example: "[2,3,1,1,4]", constraints: "1 <= n <= 10^4"
},

{
  id: 252, title: "Jump Game II", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Minimum jumps required.", example: "[2,3,1,1,4]", constraints: "1 <= n <= 10^4"
},

{
  id: 253, title: "Gas Station", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Complete circuit.", example: "gas,cost", constraints: "1 <= n <= 10^5"
},

{
  id: 254, title: "Candy", difficulty: "Hard", topic: "Greedy", companies: ["Amazon"], description: "Distribute minimum candies.", example: "[1,0,2]", constraints: "1 <= n <= 2*10^4"
},

{
  id: 255, title: "Task Scheduler", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Minimum intervals.", example: "tasks,n", constraints: "1 <= tasks <= 10^4"
},

{
  id: 256, title: "Partition Labels", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Partition string.", example: "ababcbacadefegde", constraints: "1 <= n <= 500"
},

{
  id: 257, title: "Queue Reconstruction by Height", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "Reconstruct queue.", example: "people", constraints: "1 <= n <= 2000"
},

{
  id: 258, title: "Non Overlapping Intervals", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Remove minimum intervals.", example: "intervals", constraints: "1 <= n <= 10^5"
},

{
  id: 259, title: "Minimum Arrows to Burst Balloons", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Burst all balloons.", example: "points", constraints: "1 <= n <= 10^5"
},

{
  id: 260, title: "Hand of Straights", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "Arrange cards in groups.", example: "hand,k", constraints: "1 <= n <= 10^4"
},

{
  id: 261, title: "Word Ladder", difficulty: "Hard", topic: "BFS", companies: ["Google"], description: "Shortest transformation sequence.", example: "hit→cog", constraints: "1 <= n <= 5000"
},

{
  id: 262, title: "Word Ladder II", difficulty: "Hard", topic: "BFS", companies: ["Amazon"], description: "All shortest paths.", example: "hit→cog", constraints: "1 <= n <= 5000"
},

{
  id: 263, title: "Rotting Oranges", difficulty: "Medium", topic: "BFS", companies: ["Meta"], description: "Minutes to rot oranges.", example: "grid", constraints: "1 <= m,n <= 10"
},

{
  id: 264, title: "Walls and Gates", difficulty: "Medium", topic: "BFS", companies: ["Google"], description: "Fill nearest gate distance.", example: "rooms", constraints: "1 <= m,n <= 250"
},

{
  id: 265, title: "Shortest Path in Binary Matrix", difficulty: "Medium", topic: "BFS", companies: ["Amazon"], description: "Shortest clear path.", example: "grid", constraints: "1 <= n <= 100"
},

{
  id: 266, title: "Nearest Exit from Maze", difficulty: "Medium", topic: "BFS", companies: ["Meta"], description: "Find nearest exit.", example: "maze", constraints: "1 <= m,n <= 100"
},

{
  id: 267, title: "Minimum Genetic Mutation", difficulty: "Medium", topic: "BFS", companies: ["Google"], description: "Minimum mutations.", example: "AACCGGTT", constraints: "1 <= bank <= 10"
},

{
  id: 268, title: "Snakes and Ladders", difficulty: "Medium", topic: "BFS", companies: ["Amazon"], description: "Minimum moves.", example: "board", constraints: "2 <= n <= 20"
},

{
  id: 269, title: "Race Car", difficulty: "Hard", topic: "BFS", companies: ["Google"], description: "Reach target position.", example: "target=3", constraints: "1 <= target <= 10^4"
},

{
  id: 270, title: "Shortest Path to Get All Keys", difficulty: "Hard", topic: "BFS", companies: ["Meta"], description: "Collect all keys.", example: "grid", constraints: "1 <= m,n <= 30"
},

{
  id: 271, title: "Longest Consecutive Sequence", difficulty: "Medium", topic: "Hashing", companies: ["Amazon"], description: "Longest consecutive numbers.", example: "[100,4,200,1,3,2]", constraints: "0 <= n <= 10^5"
},

{
  id: 272, title: "Group Anagrams", difficulty: "Medium", topic: "Hashing", companies: ["Google"], description: "Group similar anagrams.", example: "eat,tea,tan", constraints: "1 <= n <= 10^4"
},

{
  id: 273, title: "Isomorphic Strings", difficulty: "Easy", topic: "Hashing", companies: ["Meta"], description: "Check mapping.", example: "egg,add", constraints: "1 <= n <= 5*10^4"
},

{
  id: 274, title: "Subarray Sum Equals K", difficulty: "Medium", topic: "Hashing", companies: ["Amazon"], description: "Count valid subarrays.", example: "[1,1,1],2", constraints: "1 <= n <= 2*10^4"
},

{
  id: 275, title: "Longest Harmonious Subsequence", difficulty: "Easy", topic: "Hashing", companies: ["Google"], description: "Longest harmonious subsequence.", example: "[1,3,2,2,5,2,3,7]", constraints: "1 <= n <= 2*10^4"
},

{
  id: 276, title: "Find All Anagrams in String", difficulty: "Medium", topic: "Sliding Window", companies: ["Meta"], description: "Find all anagram indices.", example: "cbaebabacd", constraints: "1 <= n <= 3*10^4"
},

{
  id: 277, title: "Permutation in String", difficulty: "Medium", topic: "Sliding Window", companies: ["Amazon"], description: "Check permutation existence.", example: "ab,eidbaooo", constraints: "1 <= n <= 10^4"
},

{
  id: 278, title: "Minimum Window Substring", difficulty: "Hard", topic: "Sliding Window", companies: ["Google"], description: "Smallest valid window.", example: "ADOBECODEBANC", constraints: "1 <= n <= 10^5"
},

{
  id: 279, title: "Longest Repeating Character Replacement", difficulty: "Medium", topic: "Sliding Window", companies: ["Meta"], description: "Longest valid substring.", example: "ABAB,k=2", constraints: "1 <= n <= 10^5"
},

{
  id: 280, title: "Max Consecutive Ones III", difficulty: "Medium", topic: "Sliding Window", companies: ["Amazon"], description: "Longest sequence after flips.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 281, title: "Meeting Rooms", difficulty: "Easy", topic: "Intervals", companies: ["Google"], description: "Check meeting overlap.", example: "intervals", constraints: "1 <= n <= 10^4"
},

{
  id: 282, title: "Meeting Rooms II", difficulty: "Medium", topic: "Intervals", companies: ["Amazon"], description: "Minimum meeting rooms.", example: "intervals", constraints: "1 <= n <= 10^4"
},

{
  id: 283, title: "Insert Interval", difficulty: "Medium", topic: "Intervals", companies: ["Meta"], description: "Insert and merge interval.", example: "interval,newInterval", constraints: "0 <= n <= 10^4"
},

{
  id: 284, title: "Interval List Intersections", difficulty: "Medium", topic: "Intervals", companies: ["Google"], description: "Find intersections.", example: "A,B", constraints: "0 <= n <= 1000"
},

{
  id: 285, title: "Employee Free Time", difficulty: "Hard", topic: "Intervals", companies: ["Amazon"], description: "Find free intervals.", example: "schedule", constraints: "1 <= employees <= 50"
},

{
  id: 286, title: "Insert Delete GetRandom O(1)", difficulty: "Medium", topic: "Design", companies: ["Meta"], description: "Randomized set.", example: "insert/remove", constraints: "1 <= ops <= 2*10^5"
},

{
  id: 287, title: "Random Pick with Weight", difficulty: "Medium", topic: "Binary Search", companies: ["Google"], description: "Weighted random index.", example: "weights", constraints: "1 <= n <= 10^4"
},

{
  id: 288, title: "Shuffle an Array", difficulty: "Medium", topic: "Design", companies: ["Amazon"], description: "Shuffle uniformly.", example: "nums", constraints: "1 <= n <= 200"
},

{
  id: 289, title: "Insert Delete GetRandom Duplicates", difficulty: "Hard", topic: "Design", companies: ["Meta"], description: "Randomized collection.", example: "insert/remove", constraints: "1 <= ops <= 2*10^5"
},

{
  id: 290, title: "Random Point in Circle", difficulty: "Medium", topic: "Math", companies: ["Google"], description: "Generate random point.", example: "radius", constraints: "1 <= radius <= 10^8"
},

{
  id: 291, title: "N Queens", difficulty: "Hard", topic: "Backtracking", companies: ["Amazon"], description: "Return all solutions.", example: "n=4", constraints: "1 <= n <= 9"
},

{
  id: 292, title: "N Queens II", difficulty: "Hard", topic: "Backtracking", companies: ["Google"], description: "Count solutions.", example: "n=4", constraints: "1 <= n <= 9"
},

{
  id: 293, title: "Generate Parentheses", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Generate valid parentheses.", example: "n=3", constraints: "1 <= n <= 8"
},

{
  id: 294, title: "Letter Combinations Phone Number", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Generate combinations.", example: "23", constraints: "0 <= digits <= 4"
},

{
  id: 295, title: "Subsets", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Generate all subsets.", example: "[1,2,3]", constraints: "1 <= n <= 10"
},

{
  id: 296, title: "Subsets II", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Subsets with duplicates.", example: "[1,2,2]", constraints: "1 <= n <= 10"
},

{
  id: 297, title: "Permutations", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Generate permutations.", example: "[1,2,3]", constraints: "1 <= n <= 6"
},

{
  id: 298, title: "Permutations II", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Unique permutations.", example: "[1,1,2]", constraints: "1 <= n <= 8"
},

{
  id: 299, title: "Combination Sum", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Find valid combinations.", example: "[2,3,6,7]", constraints: "1 <= n <= 30"
},

{
  id: 300, title: "Combination Sum II", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Unique combinations.", example: "[10,1,2,7,6,1,5]", constraints: "1 <= n <= 100"
},{
  id: 301, title: "Wildcard Matching", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Pattern matching with ? and *.", example: "aa,a*", constraints: "1 <= n <= 2000"
},

{
  id: 302, title: "Regular Expression Matching", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Regex matching.", example: "aa,a*", constraints: "1 <= n <= 30"
},

{
  id: 303, title: "Best Time to Buy and Sell Stock II", difficulty: "Easy", topic: "Greedy", companies: ["Meta"], description: "Maximum profit multiple transactions.", example: "[7,1,5,3,6,4]", constraints: "1 <= n <= 3*10^4"
},

{
  id: 304, title: "Best Time to Buy and Sell Stock III", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "At most two transactions.", example: "[3,3,5,0,0,3,1,4]", constraints: "1 <= n <= 10^5"
},

{
  id: 305, title: "Best Time to Buy and Sell Stock IV", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "At most k transactions.", example: "k=2", constraints: "1 <= k <= 100"
},

{
  id: 306, title: "Best Time to Buy and Sell Stock with Cooldown", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Cooldown after selling.", example: "[1,2,3,0,2]", constraints: "1 <= n <= 5000"
},

{
  id: 307, title: "Best Time to Buy and Sell Stock with Fee", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Transaction fee.", example: "[1,3,2,8,4,9]", constraints: "1 <= n <= 5*10^4"
},

{
  id: 308, title: "Longest Palindromic Substring", difficulty: "Medium", topic: "String", companies: ["Amazon"], description: "Find longest palindrome.", example: "babad", constraints: "1 <= n <= 1000"
},

{
  id: 309, title: "Palindromic Substrings", difficulty: "Medium", topic: "String", companies: ["Google"], description: "Count palindromes.", example: "aaa", constraints: "1 <= n <= 1000"
},

{
  id: 310, title: "Longest Palindrome", difficulty: "Easy", topic: "String", companies: ["Meta"], description: "Longest palindrome length.", example: "abccccdd", constraints: "1 <= n <= 2000"
},

{
  id: 311, title: "Longest Common Prefix", difficulty: "Easy", topic: "String", companies: ["Amazon"], description: "Find common prefix.", example: "[flower,flow,flight]", constraints: "1 <= n <= 200"
},

{
  id: 312, title: "String Compression", difficulty: "Medium", topic: "String", companies: ["Google"], description: "Compress string in-place.", example: "[a,a,b,b,c,c,c]", constraints: "1 <= n <= 2000"
},

{
  id: 313, title: "Zigzag Conversion", difficulty: "Medium", topic: "String", companies: ["Meta"], description: "Convert zigzag pattern.", example: "PAYPALISHIRING", constraints: "1 <= n <= 1000"
},

{
  id: 314, title: "Multiply Strings", difficulty: "Medium", topic: "Math", companies: ["Amazon"], description: "Multiply big numbers.", example: "123×456", constraints: "1 <= n <= 200"
},

{
  id: 315, title: "Add Strings", difficulty: "Easy", topic: "Math", companies: ["Google"], description: "Add large numbers.", example: "11+123", constraints: "1 <= n <= 10^4"
},

{
  id: 316, title: "Plus One", difficulty: "Easy", topic: "Math", companies: ["Meta"], description: "Increment number array.", example: "[1,2,3]", constraints: "1 <= n <= 100"
},

{
  id: 317, title: "Sqrt(x)", difficulty: "Easy", topic: "Binary Search", companies: ["Amazon"], description: "Find integer square root.", example: "8 → 2", constraints: "0 <= x <= 2^31-1"
},

{
  id: 318, title: "Valid Sudoku", difficulty: "Medium", topic: "Matrix", companies: ["Google"], description: "Validate board.", example: "9x9 board", constraints: "Fixed size"
},

{
  id: 319, title: "Spiral Matrix II", difficulty: "Medium", topic: "Matrix", companies: ["Meta"], description: "Generate spiral matrix.", example: "n=3", constraints: "1 <= n <= 20"
},

{
  id: 320, title: "Toeplitz Matrix", difficulty: "Easy", topic: "Matrix", companies: ["Amazon"], description: "Check diagonals.", example: "matrix", constraints: "1 <= m,n <= 20"
},

{
  id: 321, title: "Search in Rotated Sorted Array", difficulty: "Medium", topic: "Binary Search", companies: ["Google"], description: "Search rotated array.", example: "[4,5,6,7,0,1,2]", constraints: "1 <= n <= 5000"
},

{
  id: 322, title: "Find Minimum in Rotated Sorted Array", difficulty: "Medium", topic: "Binary Search", companies: ["Amazon"], description: "Find minimum element.", example: "[3,4,5,1,2]", constraints: "1 <= n <= 5000"
},

{
  id: 323, title: "Peak Index in Mountain Array", difficulty: "Easy", topic: "Binary Search", companies: ["Meta"], description: "Find peak index.", example: "[0,1,0]", constraints: "3 <= n <= 10^4"
},

{
  id: 324, title: "Koko Eating Bananas", difficulty: "Medium", topic: "Binary Search", companies: ["Google"], description: "Minimum eating speed.", example: "piles,h", constraints: "1 <= n <= 10^4"
},

{
  id: 325, title: "Aggressive Cows", difficulty: "Medium", topic: "Binary Search", companies: ["Amazon"], description: "Maximize minimum distance.", example: "stalls", constraints: "1 <= n <= 10^5"
},

{
  id: 326, title: "Book Allocation Problem", difficulty: "Medium", topic: "Binary Search", companies: ["Google"], description: "Allocate books.", example: "pages", constraints: "1 <= n <= 10^5"
},

{
  id: 327, title: "Painter Partition Problem", difficulty: "Hard", topic: "Binary Search", companies: ["Meta"], description: "Minimum painting time.", example: "boards", constraints: "1 <= n <= 10^5"
},

{
  id: 328, title: "Median in Row Wise Sorted Matrix", difficulty: "Hard", topic: "Binary Search", companies: ["Amazon"], description: "Find matrix median.", example: "matrix", constraints: "1 <= m,n <= 500"
},

{
  id: 329, title: "Find Pivot Index", difficulty: "Easy", topic: "Prefix Sum", companies: ["Google"], description: "Find equilibrium index.", example: "[1,7,3,6,5,6]", constraints: "1 <= n <= 10^4"
},

{
  id: 330, title: "Range Sum Query Immutable", difficulty: "Easy", topic: "Prefix Sum", companies: ["Meta"], description: "Range sum queries.", example: "sumRange()", constraints: "1 <= n <= 10^4"
},

{
  id: 331, title: "Corporate Flight Bookings", difficulty: "Medium", topic: "Prefix Sum", companies: ["Amazon"], description: "Flight seat bookings.", example: "bookings", constraints: "1 <= n <= 2*10^4"
},

{
  id: 332, title: "Car Pooling", difficulty: "Medium", topic: "Prefix Sum", companies: ["Google"], description: "Check car capacity.", example: "trips", constraints: "1 <= trips <= 1000"
},

{
  id: 333, title: "Contiguous Array", difficulty: "Medium", topic: "Prefix Sum", companies: ["Meta"], description: "Equal 0s and 1s.", example: "[0,1]", constraints: "1 <= n <= 10^5"
},

{
  id: 334, title: "Product of Array Except Self", difficulty: "Medium", topic: "Prefix Sum", companies: ["Amazon"], description: "Product except self.", example: "[1,2,3,4]", constraints: "2 <= n <= 10^5"
},

{
  id: 335, title: "Maximum Product Subarray", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Maximum product.", example: "[2,3,-2,4]", constraints: "1 <= n <= 2*10^4"
},

{
  id: 336, title: "Delete and Earn", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Maximum points earned.", example: "[3,4,2]", constraints: "1 <= n <= 2*10^4"
},

{
  id: 337, title: "Partition Equal Subset Sum", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Equal partition possible.", example: "[1,5,11,5]", constraints: "1 <= n <= 200"
},

{
  id: 338, title: "Perfect Squares", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Least squares count.", example: "12 → 3", constraints: "1 <= n <= 10^4"
},

{
  id: 339, title: "Integer Break", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Maximum product split.", example: "10 → 36", constraints: "2 <= n <= 58"
},

{
  id: 340, title: "Longest Increasing Subsequence", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Find LIS length.", example: "[10,9,2,5,3,7]", constraints: "1 <= n <= 2500"
},

{
  id: 341, title: "Russian Doll Envelopes", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Maximum nesting envelopes.", example: "envelopes", constraints: "1 <= n <= 10^5"
},

{
  id: 342, title: "Wiggle Subsequence", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Longest wiggle sequence.", example: "[1,7,4,9,2,5]", constraints: "1 <= n <= 1000"
},

{
  id: 343, title: "Can Place Flowers", difficulty: "Easy", topic: "Greedy", companies: ["Amazon"], description: "Plant flowers.", example: "[1,0,0,0,1]", constraints: "1 <= n <= 2*10^4"
},

{
  id: 344, title: "Lemonade Change", difficulty: "Easy", topic: "Greedy", companies: ["Google"], description: "Provide change.", example: "[5,5,5,10,20]", constraints: "1 <= bills <= 10^5"
},

{
  id: 345, title: "Boats to Save People", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Minimum boats.", example: "people,limit", constraints: "1 <= n <= 5*10^4"
},

{
  id: 346, title: "Bag of Tokens", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "Maximum score.", example: "tokens,power", constraints: "0 <= n <= 1000"
},

{
  id: 347, title: "Monotone Increasing Digits", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Largest monotone number.", example: "332 → 299", constraints: "0 <= n <= 10^9"
},

{
  id: 348, title: "Reorganize String", difficulty: "Medium", topic: "Heap", companies: ["Meta"], description: "Avoid adjacent duplicates.", example: "aab", constraints: "1 <= n <= 500"
},

{
  id: 349, title: "Furthest Building You Can Reach", difficulty: "Medium", topic: "Heap", companies: ["Amazon"], description: "Reach furthest building.", example: "heights", constraints: "1 <= n <= 10^5"
},

{
  id: 350, title: "Smallest Range Covering Elements", difficulty: "Hard", topic: "Heap", companies: ["Google"], description: "Find smallest range.", example: "lists", constraints: "1 <= k <= 3500"
},{
  id: 351, title: "Alien Dictionary", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Find character order.", example: "words list", constraints: "1 <= n <= 100"
},

{
  id: 352, title: "Clone Graph", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Deep copy graph.", example: "graph", constraints: "0 <= nodes <= 100"
},

{
  id: 353, title: "Redundant Connection", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Find extra edge.", example: "edges", constraints: "3 <= n <= 1000"
},

{
  id: 354, title: "Graph Valid Tree", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Check valid tree.", example: "nodes,edges", constraints: "1 <= n <= 2000"
},

{
  id: 355, title: "Minimum Height Trees", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Find MHT roots.", example: "n,edges", constraints: "1 <= n <= 2*10^4"
},

{
  id: 356, title: "Critical Connections", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Find bridges.", example: "connections", constraints: "1 <= n <= 10^5"
},

{
  id: 357, title: "Network Delay Time", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Signal propagation time.", example: "times,n,k", constraints: "1 <= n <= 100"
},

{
  id: 358, title: "Path With Minimum Effort", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Minimum effort path.", example: "heights", constraints: "1 <= m,n <= 100"
},

{
  id: 359, title: "Number of Connected Components", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Count components.", example: "n,edges", constraints: "1 <= n <= 2000"
},

{
  id: 360, title: "Find the Town Judge", difficulty: "Easy", topic: "Graph", companies: ["Google"], description: "Identify town judge.", example: "trust", constraints: "1 <= n <= 1000"
},

{
  id: 361, title: "Word Search", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Search word in grid.", example: "board,word", constraints: "1 <= m,n <= 6"
},

{
  id: 362, title: "Word Search II", difficulty: "Hard", topic: "Trie", companies: ["Google"], description: "Find all words.", example: "board,words", constraints: "1 <= words <= 3*10^4"
},

{
  id: 363, title: "Palindrome Partitioning", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Partition palindrome substrings.", example: "aab", constraints: "1 <= n <= 16"
},

{
  id: 364, title: "Palindrome Partitioning II", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Minimum cuts.", example: "aab", constraints: "1 <= n <= 2000"
},

{
  id: 365, title: "Combination Sum IV", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Count combinations.", example: "[1,2,3],4", constraints: "1 <= target <= 1000"
},

{
  id: 366, title: "Decode Ways", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Count decodings.", example: "226", constraints: "1 <= n <= 100"
},

{
  id: 367, title: "Decode Ways II", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Decode with wildcards.", example: "*", constraints: "1 <= n <= 10^5"
},

{
  id: 368, title: "Word Break", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Check segmentation.", example: "leetcode", constraints: "1 <= n <= 300"
},

{
  id: 369, title: "Longest Arithmetic Subsequence", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Longest arithmetic subsequence.", example: "[3,6,9,12]", constraints: "2 <= n <= 1000"
},

{
  id: 370, title: "Maximum Length Pair Chain", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Longest chain.", example: "pairs", constraints: "1 <= n <= 1000"
},

{
  id: 371, title: "Minimum Falling Path Sum", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Minimum falling sum.", example: "matrix", constraints: "1 <= n <= 100"
},

{
  id: 372, title: "Triangle", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Minimum path in triangle.", example: "triangle", constraints: "1 <= rows <= 200"
},

{
  id: 373, title: "Cherry Pickup", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Maximum cherries.", example: "grid", constraints: "1 <= n <= 50"
},

{
  id: 374, title: "Stone Game", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Optimal game strategy.", example: "piles", constraints: "2 <= n <= 500"
},

{
  id: 375, title: "Stone Game II", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Advanced stone game.", example: "piles", constraints: "1 <= n <= 100"
},

{
  id: 376, title: "Stone Game III", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Determine winner.", example: "stoneValue", constraints: "1 <= n <= 5*10^4"
},

{
  id: 377, title: "Burst Balloons II", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Maximum coins variation.", example: "nums", constraints: "1 <= n <= 300"
},

{
  id: 378, title: "Knight Probability in Chessboard", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Knight stay probability.", example: "n,k,row,col", constraints: "1 <= n <= 25"
},

{
  id: 379, title: "Out of Boundary Paths", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Count exit paths.", example: "m,n,maxMove", constraints: "1 <= m,n <= 50"
},

{
  id: 380, title: "Dungeon Game II", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Minimum health path.", example: "dungeon", constraints: "1 <= m,n <= 200"
},

{
  id: 381, title: "Merge K Sorted Lists", difficulty: "Hard", topic: "Heap", companies: ["Amazon"], description: "Merge k linked lists.", example: "lists", constraints: "0 <= k <= 10^4"
},

{
  id: 382, title: "K Closest Points to Origin", difficulty: "Medium", topic: "Heap", companies: ["Google"], description: "Find k closest points.", example: "points,k", constraints: "1 <= n <= 10^4"
},

{
  id: 383, title: "Connect Sticks", difficulty: "Medium", topic: "Heap", companies: ["Meta"], description: "Minimum cost connection.", example: "[2,4,3]", constraints: "1 <= n <= 10^4"
},

{
  id: 384, title: "Last Stone Weight", difficulty: "Easy", topic: "Heap", companies: ["Amazon"], description: "Smash stones.", example: "[2,7,4,1,8,1]", constraints: "1 <= n <= 30"
},

{
  id: 385, title: "Ugly Number II", difficulty: "Medium", topic: "Heap", companies: ["Google"], description: "Nth ugly number.", example: "n=10", constraints: "1 <= n <= 1690"
},

{
  id: 386, title: "Super Ugly Number", difficulty: "Medium", topic: "Heap", companies: ["Meta"], description: "Nth super ugly number.", example: "n,primes", constraints: "1 <= n <= 10^5"
},

{
  id: 387, title: "Kth Smallest Element in Matrix", difficulty: "Medium", topic: "Heap", companies: ["Amazon"], description: "Find kth smallest.", example: "matrix,k", constraints: "1 <= n <= 300"
},

{
  id: 388, title: "Find K Pairs with Smallest Sums", difficulty: "Medium", topic: "Heap", companies: ["Google"], description: "Smallest pair sums.", example: "nums1,nums2,k", constraints: "1 <= n <= 10^5"
},

{
  id: 389, title: "Median Finder", difficulty: "Hard", topic: "Heap", companies: ["Meta"], description: "Running median structure.", example: "addNum()", constraints: "1 <= ops <= 5*10^4"
},

{
  id: 390, title: "IPO II", difficulty: "Hard", topic: "Heap", companies: ["Amazon"], description: "Maximize project capital.", example: "profits,capital", constraints: "1 <= n <= 10^5"
},

{
  id: 391, title: "Find Median of Data Stream", difficulty: "Hard", topic: "Heap", companies: ["Google"], description: "Median stream processing.", example: "stream", constraints: "1 <= ops <= 5*10^4"
},

{
  id: 392, title: "Maximum Frequency Stack", difficulty: "Hard", topic: "Stack", companies: ["Meta"], description: "Pop most frequent.", example: "push/pop", constraints: "1 <= ops <= 2*10^4"
},

{
  id: 393, title: "Min Stack", difficulty: "Easy", topic: "Stack", companies: ["Amazon"], description: "Stack with min retrieval.", example: "push/pop", constraints: "1 <= ops <= 3*10^4"
},

{
  id: 394, title: "Evaluate Reverse Polish Notation", difficulty: "Medium", topic: "Stack", companies: ["Google"], description: "Evaluate postfix expression.", example: "tokens", constraints: "1 <= n <= 10^4"
},

{
  id: 395, title: "Remove All Adjacent Duplicates", difficulty: "Easy", topic: "Stack", companies: ["Meta"], description: "Remove adjacent duplicates.", example: "abbaca", constraints: "1 <= n <= 10^5"
},

{
  id: 396, title: "132 Pattern", difficulty: "Medium", topic: "Stack", companies: ["Amazon"], description: "Detect 132 pattern.", example: "[3,1,4,2]", constraints: "1 <= n <= 2*10^5"
},

{
  id: 397, title: "Maximum Width Ramp", difficulty: "Medium", topic: "Monotonic Stack", companies: ["Google"], description: "Find widest ramp.", example: "[6,0,8,2,1,5]", constraints: "2 <= n <= 5*10^4"
},

{
  id: 398, title: "Remove Duplicate Letters", difficulty: "Medium", topic: "Monotonic Stack", companies: ["Meta"], description: "Lexicographically smallest string.", example: "bcabc", constraints: "1 <= n <= 10^4"
},

{
  id: 399, title: "Sum of Subarray Minimums", difficulty: "Medium", topic: "Monotonic Stack", companies: ["Amazon"], description: "Sum minimums of subarrays.", example: "[3,1,2,4]", constraints: "1 <= n <= 3*10^4"
},

{
  id: 400, title: "Maximum Subarray Min Product", difficulty: "Medium", topic: "Monotonic Stack", companies: ["Google"], description: "Maximum min-product.", example: "[1,2,3,2]", constraints: "1 <= n <= 10^5"
},{
  id: 401, title: "Maximum XOR Queries", difficulty: "Hard", topic: "Trie", companies: ["Google"], description: "Answer max XOR queries.", example: "nums,queries", constraints: "1 <= n <= 10^5"
},

{
  id: 402, title: "Implement Trie", difficulty: "Medium", topic: "Trie", companies: ["Amazon"], description: "Insert and search words.", example: "insert(),search()", constraints: "1 <= ops <= 3*10^4"
},

{
  id: 403, title: "Replace Words", difficulty: "Medium", topic: "Trie", companies: ["Meta"], description: "Replace words with roots.", example: "dictionary,sentence", constraints: "1 <= words <= 1000"
},

{
  id: 404, title: "Stream of Characters", difficulty: "Hard", topic: "Trie", companies: ["Google"], description: "Query stream words.", example: "query()", constraints: "1 <= ops <= 4*10^4"
},

{
  id: 405, title: "Design Search Autocomplete", difficulty: "Hard", topic: "Trie", companies: ["Amazon"], description: "Autocomplete system.", example: "input()", constraints: "1 <= sentences <= 100"
},

{
  id: 406, title: "Maximum XOR Pair", difficulty: "Medium", topic: "Trie", companies: ["Meta"], description: "Maximum XOR value.", example: "[3,10,5,25]", constraints: "1 <= n <= 2*10^5"
},

{
  id: 407, title: "Shortest Unique Prefix", difficulty: "Medium", topic: "Trie", companies: ["Google"], description: "Find unique prefixes.", example: "words", constraints: "1 <= n <= 10^4"
},

{
  id: 408, title: "Phone Directory", difficulty: "Medium", topic: "Trie", companies: ["Amazon"], description: "Contact suggestions.", example: "contacts", constraints: "1 <= n <= 10^4"
},

{
  id: 409, title: "Count Prefix Matches", difficulty: "Easy", topic: "Trie", companies: ["Meta"], description: "Count matching prefixes.", example: "words,prefix", constraints: "1 <= n <= 10^4"
},

{
  id: 410, title: "Lexicographical Numbers", difficulty: "Medium", topic: "Trie", companies: ["Google"], description: "Numbers in lexicographic order.", example: "n=13", constraints: "1 <= n <= 5*10^4"
},

{
  id: 411, title: "Segment Tree Range Sum", difficulty: "Medium", topic: "Segment Tree", companies: ["Amazon"], description: "Range sum updates.", example: "query()", constraints: "1 <= n <= 10^5"
},

{
  id: 412, title: "Segment Tree Range Max", difficulty: "Medium", topic: "Segment Tree", companies: ["Google"], description: "Range maximum query.", example: "query()", constraints: "1 <= n <= 10^5"
},

{
  id: 413, title: "Lazy Propagation", difficulty: "Hard", topic: "Segment Tree", companies: ["Meta"], description: "Range updates efficiently.", example: "update()", constraints: "1 <= n <= 10^5"
},

{
  id: 414, title: "Fenwick Tree", difficulty: "Medium", topic: "BIT", companies: ["Amazon"], description: "Prefix sum structure.", example: "update(),query()", constraints: "1 <= n <= 10^5"
},

{
  id: 415, title: "Count Inversions", difficulty: "Hard", topic: "BIT", companies: ["Google"], description: "Count inversions.", example: "[8,4,2,1]", constraints: "1 <= n <= 10^5"
},

{
  id: 416, title: "Range Update Query", difficulty: "Medium", topic: "BIT", companies: ["Meta"], description: "Range updates.", example: "queries", constraints: "1 <= n <= 10^5"
},

{
  id: 417, title: "Kth Smallest Query", difficulty: "Hard", topic: "Segment Tree", companies: ["Amazon"], description: "Find kth smallest.", example: "queries", constraints: "1 <= n <= 10^5"
},

{
  id: 418, title: "Merge Sort Tree", difficulty: "Hard", topic: "Segment Tree", companies: ["Google"], description: "Range order statistics.", example: "queries", constraints: "1 <= n <= 10^5"
},

{
  id: 419, title: "Persistent Segment Tree", difficulty: "Hard", topic: "Segment Tree", companies: ["Meta"], description: "Versioned queries.", example: "versions", constraints: "1 <= n <= 10^5"
},

{
  id: 420, title: "Range GCD Query", difficulty: "Medium", topic: "Segment Tree", companies: ["Amazon"], description: "Range GCD.", example: "query(l,r)", constraints: "1 <= n <= 10^5"
},

{
  id: 421, title: "Travelling Salesman Problem", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Minimum Hamiltonian cycle.", example: "graph", constraints: "1 <= n <= 20"
},

{
  id: 422, title: "Hamiltonian Path", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Find Hamiltonian path.", example: "graph", constraints: "1 <= n <= 20"
},

{
  id: 423, title: "Euler Path", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Find Euler path.", example: "graph", constraints: "1 <= V <= 10^4"
},

{
  id: 424, title: "Euler Circuit", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Find Euler circuit.", example: "graph", constraints: "1 <= V <= 10^4"
},

{
  id: 425, title: "Kosaraju Algorithm", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Strongly connected components.", example: "graph", constraints: "1 <= V <= 10^5"
},

{
  id: 426, title: "Tarjan SCC", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Find SCCs.", example: "graph", constraints: "1 <= V <= 10^5"
},

{
  id: 427, title: "Johnson Algorithm", difficulty: "Hard", topic: "Graph", companies: ["Meta"], description: "All pairs shortest path.", example: "graph", constraints: "1 <= V <= 1000"
},

{
  id: 428, title: "Dinic Max Flow", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Maximum flow.", example: "network", constraints: "1 <= V <= 500"
},

{
  id: 429, title: "Ford Fulkerson", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Maximum flow algorithm.", example: "graph", constraints: "1 <= V <= 500"
},

{
  id: 430, title: "Minimum Cut", difficulty: "Hard", topic: "Graph", companies: ["Meta"], description: "Find minimum cut.", example: "graph", constraints: "1 <= V <= 500"
},

{
  id: 431, title: "Longest Common Substring", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Longest common substring.", example: "abc,abd", constraints: "1 <= n <= 1000"
},

{
  id: 432, title: "Shortest Common Supersequence", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Shortest supersequence.", example: "str1,str2", constraints: "1 <= n <= 1000"
},

{
  id: 433, title: "Matrix Chain Multiplication", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Minimum multiplication cost.", example: "arr", constraints: "2 <= n <= 100"
},

{
  id: 434, title: "Egg Dropping Puzzle", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Minimum trials.", example: "eggs,floors", constraints: "1 <= n <= 200"
},

{
  id: 435, title: "Boolean Parenthesization", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Count true evaluations.", example: "T|F&T", constraints: "1 <= n <= 200"
},

{
  id: 436, title: "Optimal BST", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Optimal search tree.", example: "keys,freq", constraints: "1 <= n <= 250"
},

{
  id: 437, title: "Rod Cutting", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Maximum profit cut.", example: "prices", constraints: "1 <= n <= 1000"
},

{
  id: 438, title: "Box Stacking", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Maximum stack height.", example: "boxes", constraints: "1 <= n <= 100"
},

{
  id: 439, title: "Job Scheduling", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Maximum profit schedule.", example: "jobs", constraints: "1 <= n <= 5*10^4"
},

{
  id: 440, title: "Weighted Interval Scheduling", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Maximum interval profit.", example: "intervals", constraints: "1 <= n <= 5*10^4"
},

{
  id: 441, title: "LR String Transformation", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Transform string.", example: "start,end", constraints: "1 <= n <= 10^4"
},

{
  id: 442, title: "Maximum Swap", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Largest number after swap.", example: "2736", constraints: "0 <= num <= 10^8"
},

{
  id: 443, title: "Broken Calculator", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "Minimum operations.", example: "2→3", constraints: "1 <= n <= 10^9"
},

{
  id: 444, title: "Jump Game III", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Reach zero value.", example: "arr,start", constraints: "1 <= n <= 5*10^4"
},

{
  id: 445, title: "Jump Game IV", difficulty: "Hard", topic: "Graph", companies: ["Meta"], description: "Minimum jumps.", example: "arr", constraints: "1 <= n <= 5*10^4"
},

{
  id: 446, title: "Frog Jump", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Cross the river.", example: "stones", constraints: "2 <= n <= 2000"
},

{
  id: 447, title: "Maximum Points from Cards", difficulty: "Medium", topic: "Sliding Window", companies: ["Google"], description: "Maximum score.", example: "cards,k", constraints: "1 <= n <= 10^5"
},

{
  id: 448, title: "Minimum Operations to Reduce X", difficulty: "Medium", topic: "Sliding Window", companies: ["Meta"], description: "Reduce x to zero.", example: "nums,x", constraints: "1 <= n <= 10^5"
},

{
  id: 449, title: "Longest Ones After Replacement", difficulty: "Medium", topic: "Sliding Window", companies: ["Amazon"], description: "Longest valid subarray.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 450, title: "Binary Subarrays With Sum", difficulty: "Medium", topic: "Sliding Window", companies: ["Google"], description: "Count valid subarrays.", example: "nums,goal", constraints: "1 <= n <= 3*10^4"
},{
  id: 451, title: "Maximum Average Subarray I", difficulty: "Easy", topic: "Sliding Window", companies: ["Amazon"], description: "Maximum average subarray.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 452, title: "Grumpy Bookstore Owner", difficulty: "Medium", topic: "Sliding Window", companies: ["Google"], description: "Max satisfied customers.", example: "customers,minutes", constraints: "1 <= n <= 2*10^4"
},

{
  id: 453, title: "Longest Subarray of 1s After Deleting One Element", difficulty: "Medium", topic: "Sliding Window", companies: ["Meta"], description: "Longest ones sequence.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 454, title: "Minimum Swaps to Group Ones", difficulty: "Medium", topic: "Sliding Window", companies: ["Amazon"], description: "Group all ones together.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 455, title: "Repeated DNA Sequences", difficulty: "Medium", topic: "Hashing", companies: ["Google"], description: "Find repeated sequences.", example: "DNA string", constraints: "1 <= n <= 10^5"
},

{
  id: 456, title: "Happy Students", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Count valid groups.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 457, title: "Minimum Cost Climbing Stairs", difficulty: "Easy", topic: "DP", companies: ["Amazon"], description: "Minimum climbing cost.", example: "[10,15,20]", constraints: "2 <= n <= 1000"
},

{
  id: 458, title: "Tribonacci Number", difficulty: "Easy", topic: "DP", companies: ["Google"], description: "Nth Tribonacci number.", example: "n=4", constraints: "0 <= n <= 37"
},

{
  id: 459, title: "Domino and Tromino Tiling", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Count tilings.", example: "n=3", constraints: "1 <= n <= 1000"
},

{
  id: 460, title: "Delete Operation for Two Strings", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Minimum deletions.", example: "sea,eat", constraints: "1 <= n <= 500"
},

{
  id: 461, title: "Minimum ASCII Delete Sum", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Minimum ASCII delete cost.", example: "delete,leet", constraints: "1 <= n <= 1000"
},

{
  id: 462, title: "Uncrossed Lines", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Maximum uncrossed lines.", example: "nums1,nums2", constraints: "1 <= n <= 500"
},

{
  id: 463, title: "Unique Binary Search Trees", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Count BSTs.", example: "n=3", constraints: "1 <= n <= 19"
},

{
  id: 464, title: "House Robber II", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Rob circular houses.", example: "[2,3,2]", constraints: "1 <= n <= 100"
},

{
  id: 465, title: "Paint House", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Minimum painting cost.", example: "costs", constraints: "1 <= n <= 100"
},

{
  id: 466, title: "Paint Fence", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Count painting ways.", example: "n,k", constraints: "1 <= n <= 50"
},

{
  id: 467, title: "Count Square Submatrices", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Count square matrices.", example: "matrix", constraints: "1 <= m,n <= 300"
},

{
  id: 468, title: "Target Sum II", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Target expressions.", example: "nums,target", constraints: "1 <= n <= 20"
},

{
  id: 469, title: "Maximum Length of Repeated Subarray", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Longest common subarray.", example: "nums1,nums2", constraints: "1 <= n <= 1000"
},

{
  id: 470, title: "Distinct Subsequences II", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Count distinct subsequences.", example: "abc", constraints: "1 <= n <= 2000"
},

{
  id: 471, title: "Number of Islands II", difficulty: "Hard", topic: "DSU", companies: ["Meta"], description: "Dynamic islands.", example: "m,n,positions", constraints: "1 <= positions <= 10^4"
},

{
  id: 472, title: "Accounts Merge", difficulty: "Medium", topic: "DSU", companies: ["Amazon"], description: "Merge accounts.", example: "accounts", constraints: "1 <= accounts <= 1000"
},

{
  id: 473, title: "Satisfiability of Equality Equations", difficulty: "Medium", topic: "DSU", companies: ["Google"], description: "Check equations.", example: "a==b", constraints: "1 <= equations <= 500"
},

{
  id: 474, title: "Similar String Groups", difficulty: "Hard", topic: "DSU", companies: ["Meta"], description: "Group similar strings.", example: "strs", constraints: "1 <= n <= 300"
},

{
  id: 475, title: "Regions Cut by Slashes", difficulty: "Hard", topic: "DSU", companies: ["Amazon"], description: "Count regions.", example: "grid", constraints: "1 <= n <= 30"
},

{
  id: 476, title: "Min Cost to Connect All Points", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Minimum spanning tree.", example: "points", constraints: "1 <= n <= 1000"
},

{
  id: 477, title: "Cheapest Flights Within K Stops II", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Cheapest route.", example: "flights", constraints: "1 <= n <= 100"
},

{
  id: 478, title: "Find City With Smallest Neighbors", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Reachability count.", example: "edges", constraints: "2 <= n <= 100"
},

{
  id: 479, title: "Minimum Score Path", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Minimum score path.", example: "roads", constraints: "2 <= n <= 10^5"
},

{
  id: 480, title: "Number of Ways to Arrive Destination", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Count shortest paths.", example: "roads", constraints: "1 <= n <= 200"
},

{
  id: 481, title: "Eventual Safe States II", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Find safe nodes.", example: "graph", constraints: "1 <= n <= 10^4"
},

{
  id: 482, title: "Shortest Alternating Paths", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Alternating edge colors.", example: "redEdges,blueEdges", constraints: "1 <= n <= 100"
},

{
  id: 483, title: "Parallel Courses", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Minimum semesters.", example: "relations", constraints: "1 <= n <= 5000"
},

{
  id: 484, title: "Parallel Courses III", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Minimum completion time.", example: "relations,time", constraints: "1 <= n <= 5*10^4"
},

{
  id: 485, title: "Reconstruct Itinerary II", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Lexicographically smallest itinerary.", example: "tickets", constraints: "1 <= tickets <= 300"
},

{
  id: 486, title: "Word Ladder III", difficulty: "Hard", topic: "Graph", companies: ["Meta"], description: "Advanced transformations.", example: "begin,end", constraints: "1 <= n <= 5000"
},

{
  id: 487, title: "Sliding Puzzle", difficulty: "Hard", topic: "BFS", companies: ["Amazon"], description: "Solve puzzle board.", example: "board", constraints: "2x3 board"
},

{
  id: 488, title: "Open Lock II", difficulty: "Medium", topic: "BFS", companies: ["Google"], description: "Shortest unlock path.", example: "deadends,target", constraints: "1 <= n <= 500"
},

{
  id: 489, title: "Minimum Knight Moves", difficulty: "Medium", topic: "BFS", companies: ["Meta"], description: "Reach target square.", example: "x,y", constraints: "|x|,|y| <= 300"
},

{
  id: 490, title: "The Maze", difficulty: "Medium", topic: "BFS", companies: ["Amazon"], description: "Reach destination.", example: "maze,start,dest", constraints: "1 <= m,n <= 100"
},

{
  id: 491, title: "The Maze II", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Shortest rolling distance.", example: "maze", constraints: "1 <= m,n <= 100"
},

{
  id: 492, title: "The Maze III", difficulty: "Hard", topic: "Graph", companies: ["Meta"], description: "Lexicographically smallest path.", example: "maze", constraints: "1 <= m,n <= 100"
},

{
  id: 493, title: "Campus Bikes", difficulty: "Medium", topic: "Heap", companies: ["Amazon"], description: "Assign bikes.", example: "workers,bikes", constraints: "1 <= n <= 1000"
},

{
  id: 494, title: "Campus Bikes II", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Minimum assignment cost.", example: "workers,bikes", constraints: "1 <= n <= 10"
},

{
  id: 495, title: "Robot Room Cleaner", difficulty: "Hard", topic: "Backtracking", companies: ["Meta"], description: "Clean all cells.", example: "robot", constraints: "Unknown grid"
},

{
  id: 496, title: "Design Excel Sum Formula", difficulty: "Hard", topic: "Design", companies: ["Amazon"], description: "Spreadsheet formulas.", example: "set,sum", constraints: "1 <= H <= 26"
},

{
  id: 497, title: "Design In Memory File System", difficulty: "Hard", topic: "Design", companies: ["Google"], description: "Virtual file system.", example: "mkdir,ls", constraints: "1 <= ops <= 10^4"
},

{
  id: 498, title: "Design Log Storage System", difficulty: "Medium", topic: "Design", companies: ["Meta"], description: "Store and retrieve logs.", example: "put,retrieve", constraints: "1 <= ops <= 500"
},

{
  id: 499, title: "Design Video Sharing Platform", difficulty: "Hard", topic: "Design", companies: ["Amazon"], description: "Video platform simulation.", example: "upload,watch", constraints: "1 <= ops <= 10^5"
},

{
  id: 500, title: "Design Movie Rental System", difficulty: "Hard", topic: "Design", companies: ["Google"], description: "Movie rental management.", example: "search,rent,drop", constraints: "1 <= entries <= 10^5"
},{
  id: 501, title: "Minimum Window Subsequence", difficulty: "Hard", topic: "String", companies: ["Google"], description: "Find minimum subsequence window.", example: "abcdebdde,bde", constraints: "1 <= n <= 2*10^4"
},

{
  id: 502, title: "Count Binary Substrings", difficulty: "Easy", topic: "String", companies: ["Amazon"], description: "Count valid binary substrings.", example: "00110011", constraints: "1 <= n <= 5*10^4"
},

{
  id: 503, title: "Partition String", difficulty: "Medium", topic: "String", companies: ["Meta"], description: "Minimum partitions without repeats.", example: "abacaba", constraints: "1 <= n <= 10^5"
},

{
  id: 504, title: "Longest Common Prefix II", difficulty: "Easy", topic: "String", companies: ["Google"], description: "Extended prefix matching.", example: "words", constraints: "1 <= n <= 200"
},

{
  id: 505, title: "String to Integer Atoi", difficulty: "Medium", topic: "String", companies: ["Amazon"], description: "Convert string to integer.", example: "42", constraints: "Valid 32-bit integer"
},

{
  id: 506, title: "Reverse Words in String", difficulty: "Medium", topic: "String", companies: ["Meta"], description: "Reverse word order.", example: "the sky is blue", constraints: "1 <= n <= 10^4"
},

{
  id: 507, title: "Longest Valid Parentheses", difficulty: "Hard", topic: "Stack", companies: ["Google"], description: "Longest valid parentheses substring.", example: "(()", constraints: "0 <= n <= 3*10^4"
},

{
  id: 508, title: "Asteroid Collision", difficulty: "Medium", topic: "Stack", companies: ["Amazon"], description: "Simulate collisions.", example: "[5,10,-5]", constraints: "2 <= n <= 10^4"
},

{
  id: 509, title: "Daily Temperatures", difficulty: "Medium", topic: "Monotonic Stack", companies: ["Meta"], description: "Days until warmer temperature.", example: "[73,74,75,71]", constraints: "1 <= n <= 10^5"
},

{
  id: 510, title: "Online Stock Span", difficulty: "Medium", topic: "Stack", companies: ["Google"], description: "Calculate stock span.", example: "prices", constraints: "1 <= ops <= 10^4"
},

{
  id: 511, title: "Binary Tree Right Side View", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Visible nodes from right.", example: "root", constraints: "0 <= nodes <= 100"
},

{
  id: 512, title: "Diameter of Binary Tree", difficulty: "Easy", topic: "Tree", companies: ["Meta"], description: "Longest tree path.", example: "root", constraints: "0 <= nodes <= 10^4"
},

{
  id: 513, title: "Balanced Binary Tree", difficulty: "Easy", topic: "Tree", companies: ["Google"], description: "Check tree balance.", example: "root", constraints: "0 <= nodes <= 5000"
},

{
  id: 514, title: "Path Sum", difficulty: "Easy", topic: "Tree", companies: ["Amazon"], description: "Root-to-leaf path sum.", example: "root,target", constraints: "0 <= nodes <= 5000"
},

{
  id: 515, title: "Path Sum II", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Return valid paths.", example: "root,target", constraints: "0 <= nodes <= 5000"
},

{
  id: 516, title: "Binary Tree Zigzag Traversal", difficulty: "Medium", topic: "Tree", companies: ["Google"], description: "Zigzag level order.", example: "root", constraints: "0 <= nodes <= 2000"
},

{
  id: 517, title: "Lowest Common Ancestor BST", difficulty: "Easy", topic: "BST", companies: ["Amazon"], description: "Find LCA in BST.", example: "p,q", constraints: "2 <= nodes <= 10^5"
},

{
  id: 518, title: "Lowest Common Ancestor BT", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Find LCA in tree.", example: "p,q", constraints: "2 <= nodes <= 10^5"
},

{
  id: 519, title: "Validate BST", difficulty: "Medium", topic: "BST", companies: ["Google"], description: "Check valid BST.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 520, title: "Kth Smallest in BST", difficulty: "Medium", topic: "BST", companies: ["Amazon"], description: "Find kth smallest node.", example: "root,k", constraints: "1 <= nodes <= 10^4"
},

{
  id: 521, title: "Serialize Binary Tree", difficulty: "Hard", topic: "Tree", companies: ["Meta"], description: "Serialize and deserialize tree.", example: "root", constraints: "0 <= nodes <= 10^4"
},

{
  id: 522, title: "Serialize BST", difficulty: "Medium", topic: "BST", companies: ["Google"], description: "Serialize BST.", example: "root", constraints: "0 <= nodes <= 10^4"
},

{
  id: 523, title: "Flatten Binary Tree", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Flatten tree to list.", example: "root", constraints: "0 <= nodes <= 2000"
},

{
  id: 524, title: "Populating Next Right Pointers", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Connect nodes level-wise.", example: "root", constraints: "0 <= nodes <= 6000"
},

{
  id: 525, title: "Recover BST", difficulty: "Hard", topic: "BST", companies: ["Google"], description: "Fix swapped BST.", example: "root", constraints: "2 <= nodes <= 1000"
},

{
  id: 526, title: "Count Complete Tree Nodes", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Count efficiently.", example: "root", constraints: "0 <= nodes <= 5*10^4"
},

{
  id: 527, title: "Maximum Depth of Tree", difficulty: "Easy", topic: "Tree", companies: ["Meta"], description: "Find maximum depth.", example: "root", constraints: "0 <= nodes <= 10^4"
},

{
  id: 528, title: "Minimum Depth of Tree", difficulty: "Easy", topic: "Tree", companies: ["Google"], description: "Find minimum depth.", example: "root", constraints: "0 <= nodes <= 10^4"
},

{
  id: 529, title: "Invert Binary Tree", difficulty: "Easy", topic: "Tree", companies: ["Amazon"], description: "Mirror tree.", example: "root", constraints: "0 <= nodes <= 100"
},

{
  id: 530, title: "Binary Tree Maximum Path Sum", difficulty: "Hard", topic: "Tree", companies: ["Meta"], description: "Maximum path sum.", example: "root", constraints: "1 <= nodes <= 3*10^4"
},{
  id: 531, title: "Construct Binary Tree from Preorder and Inorder", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Build binary tree.", example: "preorder,inorder", constraints: "1 <= n <= 3000"
},

{
  id: 532, title: "Construct Binary Tree from Inorder and Postorder", difficulty: "Medium", topic: "Tree", companies: ["Google"], description: "Build binary tree.", example: "inorder,postorder", constraints: "1 <= n <= 3000"
},

{
  id: 533, title: "Binary Tree Vertical Order Traversal", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Vertical traversal.", example: "root", constraints: "0 <= nodes <= 1000"
},

{
  id: 534, title: "Vertical Traversal of Binary Tree", difficulty: "Hard", topic: "Tree", companies: ["Google"], description: "Sorted vertical order.", example: "root", constraints: "1 <= nodes <= 1000"
},

{
  id: 535, title: "Boundary Traversal of Binary Tree", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Boundary nodes traversal.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 536, title: "Top View of Binary Tree", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Print top view.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 537, title: "Bottom View of Binary Tree", difficulty: "Medium", topic: "Tree", companies: ["Google"], description: "Print bottom view.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 538, title: "Left View of Binary Tree", difficulty: "Easy", topic: "Tree", companies: ["Amazon"], description: "Print left view.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 539, title: "Right View of Binary Tree", difficulty: "Easy", topic: "Tree", companies: ["Meta"], description: "Print right view.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 540, title: "Symmetric Tree", difficulty: "Easy", topic: "Tree", companies: ["Google"], description: "Check mirror tree.", example: "root", constraints: "1 <= nodes <= 1000"
},

{
  id: 541, title: "Same Tree", difficulty: "Easy", topic: "Tree", companies: ["Amazon"], description: "Check identical trees.", example: "p,q", constraints: "0 <= nodes <= 1000"
},

{
  id: 542, title: "Subtree of Another Tree", difficulty: "Easy", topic: "Tree", companies: ["Meta"], description: "Check subtree.", example: "root,subRoot", constraints: "1 <= nodes <= 2000"
},

{
  id: 543, title: "Convert Sorted Array to BST", difficulty: "Easy", topic: "BST", companies: ["Google"], description: "Balanced BST.", example: "nums", constraints: "1 <= n <= 10^4"
},

{
  id: 544, title: "Convert BST to Greater Tree", difficulty: "Medium", topic: "BST", companies: ["Amazon"], description: "Greater sum tree.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 545, title: "Delete Node in BST", difficulty: "Medium", topic: "BST", companies: ["Meta"], description: "Delete key.", example: "root,key", constraints: "1 <= nodes <= 10^4"
},

{
  id: 546, title: "Insert into BST", difficulty: "Medium", topic: "BST", companies: ["Google"], description: "Insert value.", example: "root,val", constraints: "0 <= nodes <= 10^4"
},

{
  id: 547, title: "Trim BST", difficulty: "Medium", topic: "BST", companies: ["Amazon"], description: "Trim range.", example: "root,low,high", constraints: "1 <= nodes <= 10^4"
},

{
  id: 548, title: "BST Iterator", difficulty: "Medium", topic: "BST", companies: ["Meta"], description: "Inorder iterator.", example: "next()", constraints: "1 <= nodes <= 10^5"
},

{
  id: 549, title: "Two Sum BST", difficulty: "Easy", topic: "BST", companies: ["Google"], description: "Find target sum.", example: "root,k", constraints: "1 <= nodes <= 10^4"
},

{
  id: 550, title: "Range Sum BST", difficulty: "Easy", topic: "BST", companies: ["Amazon"], description: "Sum values in range.", example: "root,low,high", constraints: "1 <= nodes <= 2*10^4"
},

{
  id: 551, title: "Merge Two Binary Trees", difficulty: "Easy", topic: "Tree", companies: ["Meta"], description: "Merge trees.", example: "root1,root2", constraints: "0 <= nodes <= 2000"
},

{
  id: 552, title: "House Robber III", difficulty: "Medium", topic: "Tree", companies: ["Google"], description: "Rob tree houses.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 553, title: "Path Sum III", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Count target paths.", example: "root,target", constraints: "0 <= nodes <= 1000"
},

{
  id: 554, title: "Maximum Width of Binary Tree", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Find maximum width.", example: "root", constraints: "1 <= nodes <= 3000"
},

{
  id: 555, title: "Binary Tree Cameras", difficulty: "Hard", topic: "Tree", companies: ["Google"], description: "Minimum cameras.", example: "root", constraints: "1 <= nodes <= 1000"
},

{
  id: 556, title: "All Nodes Distance K", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Nodes at distance K.", example: "root,target,k", constraints: "1 <= nodes <= 500"
},

{
  id: 557, title: "Recover Tree from Preorder", difficulty: "Hard", topic: "Tree", companies: ["Meta"], description: "Recover tree.", example: "traversal", constraints: "1 <= n <= 1000"
},

{
  id: 558, title: "Find Duplicate Subtrees", difficulty: "Medium", topic: "Tree", companies: ["Google"], description: "Detect duplicate subtrees.", example: "root", constraints: "1 <= nodes <= 5000"
},

{
  id: 559, title: "Count Good Nodes", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Count good nodes.", example: "root", constraints: "1 <= nodes <= 10^5"
},

{
  id: 560, title: "Pseudo Palindromic Paths", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Count pseudo-palindromes.", example: "root", constraints: "1 <= nodes <= 10^5"
},{
  id: 561, title: "Course Schedule", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Check if courses can be completed.", example: "numCourses,prerequisites", constraints: "1 <= n <= 2000"
},

{
  id: 562, title: "Course Schedule II", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Return course order.", example: "numCourses,prerequisites", constraints: "1 <= n <= 2000"
},

{
  id: 563, title: "Detect Cycle in Directed Graph", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Detect graph cycle.", example: "graph", constraints: "1 <= V <= 10^5"
},

{
  id: 564, title: "Detect Cycle in Undirected Graph", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Detect cycle using DFS.", example: "graph", constraints: "1 <= V <= 10^5"
},

{
  id: 565, title: "Number of Provinces", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Count connected components.", example: "isConnected", constraints: "1 <= n <= 200"
},

{
  id: 566, title: "Surrounded Regions", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Capture surrounded regions.", example: "board", constraints: "1 <= m,n <= 200"
},

{
  id: 567, title: "Pacific Atlantic Water Flow", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Reach both oceans.", example: "heights", constraints: "1 <= m,n <= 200"
},

{
  id: 568, title: "Max Area of Island", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Largest island area.", example: "grid", constraints: "1 <= m,n <= 50"
},

{
  id: 569, title: "Island Perimeter", difficulty: "Easy", topic: "Graph", companies: ["Meta"], description: "Find island perimeter.", example: "grid", constraints: "1 <= m,n <= 100"
},

{
  id: 570, title: "Number of Enclaves", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Count land cells.", example: "grid", constraints: "1 <= m,n <= 500"
},

{
  id: 571, title: "Shortest Path in DAG", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Find shortest path.", example: "graph", constraints: "1 <= V <= 10^5"
},

{
  id: 572, title: "Dijkstra Algorithm", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Single source shortest path.", example: "graph", constraints: "1 <= V <= 10^5"
},

{
  id: 573, title: "Bellman Ford", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Shortest path with negatives.", example: "edges", constraints: "1 <= V <= 500"
},

{
  id: 574, title: "Floyd Warshall", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "All pairs shortest path.", example: "matrix", constraints: "1 <= V <= 200"
},

{
  id: 575, title: "Minimum Spanning Tree", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Find MST cost.", example: "edges", constraints: "1 <= V <= 10^5"
},

{
  id: 576, title: "Kruskal Algorithm", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Build MST using DSU.", example: "edges", constraints: "1 <= V <= 10^5"
},

{
  id: 577, title: "Prim Algorithm", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "MST using priority queue.", example: "graph", constraints: "1 <= V <= 10^5"
},

{
  id: 578, title: "Alien Dictionary II", difficulty: "Hard", topic: "Graph", companies: ["Meta"], description: "Topological ordering.", example: "words", constraints: "1 <= n <= 100"
},

{
  id: 579, title: "Eventual Safe Nodes", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Find safe nodes.", example: "graph", constraints: "1 <= n <= 10^4"
},

{
  id: 580, title: "Reconstruct Itinerary", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Find valid itinerary.", example: "tickets", constraints: "1 <= tickets <= 300"
},

{
  id: 581, title: "Accounts Merge II", difficulty: "Medium", topic: "DSU", companies: ["Meta"], description: "Merge duplicate accounts.", example: "accounts", constraints: "1 <= n <= 1000"
},

{
  id: 582, title: "Redundant Connection II", difficulty: "Hard", topic: "DSU", companies: ["Google"], description: "Find redundant edge.", example: "edges", constraints: "3 <= n <= 1000"
},

{
  id: 583, title: "Most Stones Removed", difficulty: "Medium", topic: "DSU", companies: ["Amazon"], description: "Remove max stones.", example: "stones", constraints: "1 <= n <= 1000"
},

{
  id: 584, title: "Optimize Water Distribution", difficulty: "Hard", topic: "DSU", companies: ["Meta"], description: "Minimum water cost.", example: "wells,pipes", constraints: "1 <= n <= 10^4"
},

{
  id: 585, title: "Swim in Rising Water", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Minimum time path.", example: "grid", constraints: "2 <= n <= 50"
},

{
  id: 586, title: "Path With Maximum Probability", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Maximum probability path.", example: "edges", constraints: "1 <= n <= 10^4"
},

{
  id: 587, title: "Cheapest Flights Within K Stops", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Find cheapest route.", example: "flights", constraints: "1 <= n <= 100"
},

{
  id: 588, title: "Network Connectivity", difficulty: "Medium", topic: "DSU", companies: ["Google"], description: "Connect all computers.", example: "connections", constraints: "1 <= n <= 10^5"
},

{
  id: 589, title: "Graph Bipartite Check", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Check bipartite graph.", example: "graph", constraints: "1 <= n <= 100"
},

{
  id: 590, title: "Possible Bipartition", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Check possible groups.", example: "dislikes", constraints: "1 <= n <= 2000"
},

{
  id: 591, title: "Strongly Connected Components", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Find SCCs.", example: "graph", constraints: "1 <= V <= 10^5"
},

{
  id: 592, title: "Articulation Points", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Find cut vertices.", example: "graph", constraints: "1 <= V <= 10^5"
},

{
  id: 593, title: "Bridges in Graph", difficulty: "Hard", topic: "Graph", companies: ["Meta"], description: "Find bridge edges.", example: "graph", constraints: "1 <= V <= 10^5"
},

{
  id: 594, title: "Shortest Bridge", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Connect two islands.", example: "grid", constraints: "2 <= n <= 100"
},

{
  id: 595, title: "As Far From Land As Possible", difficulty: "Medium", topic: "BFS", companies: ["Amazon"], description: "Find max distance.", example: "grid", constraints: "1 <= n <= 100"
},

{
  id: 596, title: "Nearest Exit Maze", difficulty: "Medium", topic: "BFS", companies: ["Meta"], description: "Find nearest exit.", example: "maze", constraints: "1 <= m,n <= 100"
},

{
  id: 597, title: "Open Lock", difficulty: "Medium", topic: "BFS", companies: ["Google"], description: "Open lock in minimum moves.", example: "target", constraints: "1 <= deadends <= 500"
},

{
  id: 598, title: "Bus Routes", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Minimum buses required.", example: "routes", constraints: "1 <= routes <= 500"
},

{
  id: 599, title: "Minimum Genetic Mutation", difficulty: "Medium", topic: "BFS", companies: ["Meta"], description: "Minimum mutations.", example: "start,end", constraints: "1 <= bank <= 10"
},

{
  id: 600, title: "Snakes and Ladders", difficulty: "Medium", topic: "BFS", companies: ["Google"], description: "Minimum moves to finish.", example: "board", constraints: "2 <= n <= 20"
},{
  id: 601, title: "Longest Increasing Path Matrix", difficulty: "Hard", topic: "DFS", companies: ["Google"], description: "Longest increasing path.", example: "matrix", constraints: "1 <= m,n <= 200"
},

{
  id: 602, title: "Number of Islands", difficulty: "Medium", topic: "DFS", companies: ["Amazon"], description: "Count islands.", example: "grid", constraints: "1 <= m,n <= 300"
},

{
  id: 603, title: "Flood Fill", difficulty: "Easy", topic: "DFS", companies: ["Meta"], description: "Fill connected region.", example: "image", constraints: "1 <= m,n <= 50"
},

{
  id: 604, title: "Clone Graph DFS", difficulty: "Medium", topic: "DFS", companies: ["Google"], description: "Clone graph using DFS.", example: "graph", constraints: "0 <= nodes <= 100"
},

{
  id: 605, title: "Keys and Rooms", difficulty: "Medium", topic: "DFS", companies: ["Amazon"], description: "Visit all rooms.", example: "rooms", constraints: "1 <= n <= 1000"
},

{
  id: 606, title: "All Paths Source Target", difficulty: "Medium", topic: "DFS", companies: ["Meta"], description: "Find all paths.", example: "graph", constraints: "2 <= n <= 15"
},

{
  id: 607, title: "Count Sub Islands", difficulty: "Medium", topic: "DFS", companies: ["Google"], description: "Count sub-islands.", example: "grid1,grid2", constraints: "1 <= m,n <= 500"
},

{
  id: 608, title: "Number Closed Islands", difficulty: "Medium", topic: "DFS", companies: ["Amazon"], description: "Count closed islands.", example: "grid", constraints: "1 <= m,n <= 100"
},

{
  id: 609, title: "Word Search III", difficulty: "Hard", topic: "DFS", companies: ["Meta"], description: "Advanced word search.", example: "board", constraints: "1 <= m,n <= 12"
},

{
  id: 610, title: "Minesweeper", difficulty: "Medium", topic: "DFS", companies: ["Google"], description: "Reveal minesweeper board.", example: "board,click", constraints: "1 <= m,n <= 50"
},

{
  id: 611, title: "Search 2D Matrix", difficulty: "Medium", topic: "Binary Search", companies: ["Amazon"], description: "Search matrix.", example: "matrix,target", constraints: "1 <= m,n <= 100"
},

{
  id: 612, title: "Search 2D Matrix II", difficulty: "Medium", topic: "Binary Search", companies: ["Meta"], description: "Efficient matrix search.", example: "matrix,target", constraints: "1 <= m,n <= 300"
},

{
  id: 613, title: "Find Peak Element", difficulty: "Medium", topic: "Binary Search", companies: ["Google"], description: "Find peak.", example: "nums", constraints: "1 <= n <= 1000"
},

{
  id: 614, title: "Single Element Sorted Array", difficulty: "Medium", topic: "Binary Search", companies: ["Amazon"], description: "Find unique element.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 615, title: "Capacity To Ship Packages", difficulty: "Medium", topic: "Binary Search", companies: ["Meta"], description: "Minimum capacity.", example: "weights,days", constraints: "1 <= n <= 5*10^4"
},

{
  id: 616, title: "Split Array Largest Sum", difficulty: "Hard", topic: "Binary Search", companies: ["Google"], description: "Minimize largest sum.", example: "nums,k", constraints: "1 <= n <= 1000"
},

{
  id: 617, title: "Magnetic Force Between Balls", difficulty: "Medium", topic: "Binary Search", companies: ["Amazon"], description: "Maximum minimum distance.", example: "position,m", constraints: "2 <= n <= 10^5"
},

{
  id: 618, title: "Find K Closest Elements", difficulty: "Medium", topic: "Binary Search", companies: ["Meta"], description: "Closest k elements.", example: "arr,k,x", constraints: "1 <= n <= 10^4"
},

{
  id: 619, title: "Median of Row Wise Matrix", difficulty: "Hard", topic: "Binary Search", companies: ["Google"], description: "Find matrix median.", example: "matrix", constraints: "1 <= m,n <= 500"
},

{
  id: 620, title: "Nth Root Number", difficulty: "Medium", topic: "Binary Search", companies: ["Amazon"], description: "Find nth root.", example: "n,m", constraints: "1 <= m <= 10^18"
},

{
  id: 621, title: "Minimum Path Sum", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Minimum grid path.", example: "grid", constraints: "1 <= m,n <= 200"
},

{
  id: 622, title: "Unique Paths", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Count unique paths.", example: "m,n", constraints: "1 <= m,n <= 100"
},

{
  id: 623, title: "Unique Paths II", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Paths with obstacles.", example: "grid", constraints: "1 <= m,n <= 100"
},

{
  id: 624, title: "Longest Common Subsequence", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Find LCS length.", example: "text1,text2", constraints: "1 <= n <= 1000"
},

{
  id: 625, title: "Edit Distance", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Minimum edits.", example: "horse,ros", constraints: "1 <= n <= 500"
},

{
  id: 626, title: "Distinct Subsequences", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Count subsequences.", example: "rabbbit,rabbit", constraints: "1 <= n <= 1000"
},

{
  id: 627, title: "Target Sum", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Ways to reach target.", example: "nums,target", constraints: "1 <= n <= 20"
},

{
  id: 628, title: "0-1 Knapsack", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Maximum value.", example: "wt,val,W", constraints: "1 <= n <= 1000"
},

{
  id: 629, title: "Subset Sum Equal K", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Check subset sum.", example: "arr,k", constraints: "1 <= n <= 1000"
},

{
  id: 630, title: "Minimum Subset Sum Difference", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Min partition difference.", example: "arr", constraints: "1 <= n <= 200"
},

{
  id: 631, title: "Longest Repeating Subsequence", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Find repeating subsequence.", example: "axxxy", constraints: "1 <= n <= 1000"
},

{
  id: 632, title: "Shortest Common Supersequence", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Smallest common string.", example: "str1,str2", constraints: "1 <= n <= 1000"
},

{
  id: 633, title: "Palindrome Partitioning II", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Minimum cuts.", example: "aab", constraints: "1 <= n <= 2000"
},

{
  id: 634, title: "Burst Balloons", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Maximum coins.", example: "[3,1,5,8]", constraints: "1 <= n <= 300"
},

{
  id: 635, title: "Scramble String", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Check scramble.", example: "great,rgeat", constraints: "1 <= n <= 30"
},

{
  id: 636, title: "Super Egg Drop", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Minimum moves.", example: "k,n", constraints: "1 <= n <= 10^4"
},

{
  id: 637, title: "Count Palindromic Subsequences", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Count distinct palindromes.", example: "bccb", constraints: "1 <= n <= 1000"
},

{
  id: 638, title: "Wildcard Matching II", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Pattern matching.", example: "s,p", constraints: "1 <= n <= 2000"
},

{
  id: 639, title: "Regular Expression Matching II", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Regex evaluation.", example: "s,p", constraints: "1 <= n <= 30"
},

{
  id: 640, title: "Maximum Rectangle", difficulty: "Hard", topic: "Stack", companies: ["Google"], description: "Largest rectangle in matrix.", example: "matrix", constraints: "1 <= m,n <= 200"
},

{
  id: 641, title: "Largest Rectangle Histogram", difficulty: "Hard", topic: "Stack", companies: ["Amazon"], description: "Largest rectangle area.", example: "heights", constraints: "1 <= n <= 10^5"
},

{
  id: 642, title: "Trapping Rain Water", difficulty: "Hard", topic: "Two Pointers", companies: ["Meta"], description: "Trap rainwater.", example: "height", constraints: "1 <= n <= 2*10^4"
},

{
  id: 643, title: "Trapping Rain Water II", difficulty: "Hard", topic: "Heap", companies: ["Google"], description: "2D rainwater trapping.", example: "heightMap", constraints: "1 <= m,n <= 200"
},

{
  id: 644, title: "First Missing Positive", difficulty: "Hard", topic: "Array", companies: ["Amazon"], description: "Smallest missing positive.", example: "[1,2,0]", constraints: "1 <= n <= 10^5"
},

{
  id: 645, title: "Set Matrix Zeroes", difficulty: "Medium", topic: "Matrix", companies: ["Meta"], description: "Set row and column zero.", example: "matrix", constraints: "1 <= m,n <= 200"
},

{
  id: 646, title: "Rotate Image", difficulty: "Medium", topic: "Matrix", companies: ["Google"], description: "Rotate matrix 90 degrees.", example: "matrix", constraints: "1 <= n <= 20"
},

{
  id: 647, title: "Spiral Matrix", difficulty: "Medium", topic: "Matrix", companies: ["Amazon"], description: "Return spiral order.", example: "matrix", constraints: "1 <= m,n <= 10"
},

{
  id: 648, title: "Game of Life", difficulty: "Medium", topic: "Matrix", companies: ["Meta"], description: "Simulate life.", example: "board", constraints: "1 <= m,n <= 25"
},

{
  id: 649, title: "Matrix Block Sum", difficulty: "Medium", topic: "Prefix Sum", companies: ["Google"], description: "Block sum matrix.", example: "mat,k", constraints: "1 <= m,n <= 100"
},

{
  id: 650, title: "Range Sum Query 2D", difficulty: "Medium", topic: "Prefix Sum", companies: ["Amazon"], description: "2D range sum.", example: "matrix", constraints: "1 <= m,n <= 200"
},{
  id: 651, title: "Longest Mountain Array", difficulty: "Medium", topic: "Array", companies: ["Google"], description: "Find longest mountain.", example: "[2,1,4,7,3,2,5]", constraints: "1 <= n <= 10^4"
},

{
  id: 652, title: "Maximum Product Three Numbers", difficulty: "Easy", topic: "Array", companies: ["Amazon"], description: "Maximum product of three numbers.", example: "[1,2,3]", constraints: "3 <= n <= 10^4"
},

{
  id: 653, title: "Third Maximum Number", difficulty: "Easy", topic: "Array", companies: ["Meta"], description: "Find third distinct maximum.", example: "[3,2,1]", constraints: "1 <= n <= 10^4"
},

{
  id: 654, title: "Find All Duplicates", difficulty: "Medium", topic: "Array", companies: ["Google"], description: "Find duplicate numbers.", example: "[4,3,2,7,8,2,3,1]", constraints: "1 <= n <= 10^5"
},

{
  id: 655, title: "Find Disappeared Numbers", difficulty: "Easy", topic: "Array", companies: ["Amazon"], description: "Missing numbers in range.", example: "[4,3,2,7,8,2,3,1]", constraints: "1 <= n <= 10^5"
},

{
  id: 656, title: "Majority Element", difficulty: "Easy", topic: "Array", companies: ["Meta"], description: "Find majority element.", example: "[3,2,3]", constraints: "1 <= n <= 5*10^4"
},

{
  id: 657, title: "Majority Element II", difficulty: "Medium", topic: "Array", companies: ["Google"], description: "Elements appearing >n/3 times.", example: "[3,2,3]", constraints: "1 <= n <= 5*10^4"
},

{
  id: 658, title: "Missing Number", difficulty: "Easy", topic: "Array", companies: ["Amazon"], description: "Find missing value.", example: "[3,0,1]", constraints: "1 <= n <= 10^4"
},

{
  id: 659, title: "Find Duplicate Number", difficulty: "Medium", topic: "Array", companies: ["Meta"], description: "Find duplicate without modifying.", example: "[1,3,4,2,2]", constraints: "2 <= n <= 10^5"
},

{
  id: 660, title: "Product Except Self II", difficulty: "Medium", topic: "Array", companies: ["Google"], description: "Product except current index.", example: "[1,2,3,4]", constraints: "2 <= n <= 10^5"
},

{
  id: 661, title: "Minimum Size Subarray Sum", difficulty: "Medium", topic: "Sliding Window", companies: ["Amazon"], description: "Minimum length subarray.", example: "target=7", constraints: "1 <= n <= 10^5"
},

{
  id: 662, title: "Subarray Product Less Than K", difficulty: "Medium", topic: "Sliding Window", companies: ["Meta"], description: "Count valid subarrays.", example: "nums,k", constraints: "1 <= n <= 3*10^4"
},

{
  id: 663, title: "Fruit Into Baskets", difficulty: "Medium", topic: "Sliding Window", companies: ["Google"], description: "Maximum fruits collected.", example: "[1,2,1]", constraints: "1 <= n <= 10^5"
},

{
  id: 664, title: "Max Consecutive Ones", difficulty: "Easy", topic: "Sliding Window", companies: ["Amazon"], description: "Longest ones streak.", example: "[1,1,0,1,1,1]", constraints: "1 <= n <= 10^5"
},

{
  id: 665, title: "Longest Continuous Subarray", difficulty: "Medium", topic: "Sliding Window", companies: ["Meta"], description: "Within limit difference.", example: "nums,limit", constraints: "1 <= n <= 10^5"
},

{
  id: 666, title: "Permutation String Check", difficulty: "Medium", topic: "Sliding Window", companies: ["Google"], description: "Check permutation existence.", example: "s1,s2", constraints: "1 <= n <= 10^4"
},

{
  id: 667, title: "Repeated String Match", difficulty: "Medium", topic: "String", companies: ["Amazon"], description: "Minimum repeats required.", example: "abcd,cdabcdab", constraints: "1 <= n <= 10^4"
},

{
  id: 668, title: "Buddy Strings", difficulty: "Easy", topic: "String", companies: ["Meta"], description: "Swap to equal strings.", example: "ab,ba", constraints: "1 <= n <= 2*10^4"
},

{
  id: 669, title: "Reverse Vowels String", difficulty: "Easy", topic: "String", companies: ["Google"], description: "Reverse vowels only.", example: "hello", constraints: "1 <= n <= 3*10^5"
},

{
  id: 670, title: "Longest Common Prefix III", difficulty: "Easy", topic: "String", companies: ["Amazon"], description: "Find common prefix.", example: "words", constraints: "1 <= n <= 200"
},

{
  id: 671, title: "Intersection Two Arrays", difficulty: "Easy", topic: "Hashing", companies: ["Meta"], description: "Find common elements.", example: "[1,2,2,1]", constraints: "1 <= n <= 1000"
},

{
  id: 672, title: "Intersection Arrays II", difficulty: "Easy", topic: "Hashing", companies: ["Google"], description: "Include duplicates.", example: "[1,2,2,1]", constraints: "1 <= n <= 1000"
},

{
  id: 673, title: "Happy Number", difficulty: "Easy", topic: "Hashing", companies: ["Amazon"], description: "Determine happy number.", example: "19", constraints: "1 <= n <= 2^31-1"
},

{
  id: 674, title: "Longest Consecutive Sequence II", difficulty: "Medium", topic: "Hashing", companies: ["Meta"], description: "Longest consecutive run.", example: "[100,4,200,1,3,2]", constraints: "0 <= n <= 10^5"
},

{
  id: 675, title: "Check Subarray Sum", difficulty: "Medium", topic: "Prefix Sum", companies: ["Google"], description: "Multiple of k.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 676, title: "Continuous Subarray Sum", difficulty: "Medium", topic: "Prefix Sum", companies: ["Amazon"], description: "Subarray divisible by k.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 677, title: "Maximum Size Subarray Sum K", difficulty: "Medium", topic: "Prefix Sum", companies: ["Meta"], description: "Longest sum k.", example: "nums,k", constraints: "1 <= n <= 2*10^5"
},

{
  id: 678, title: "Find Pivot Index II", difficulty: "Easy", topic: "Prefix Sum", companies: ["Google"], description: "Balanced pivot index.", example: "[1,7,3,6,5,6]", constraints: "1 <= n <= 10^4"
},

{
  id: 679, title: "Longest Well Performing Interval", difficulty: "Hard", topic: "Prefix Sum", companies: ["Amazon"], description: "Longest tiring interval.", example: "hours", constraints: "1 <= n <= 10^4"
},

{
  id: 680, title: "Minimum Operations Equal Array", difficulty: "Medium", topic: "Math", companies: ["Meta"], description: "Equalize array values.", example: "n", constraints: "1 <= n <= 10^4"
},

{
  id: 681, title: "Pow(x,n)", difficulty: "Medium", topic: "Math", companies: ["Google"], description: "Fast exponentiation.", example: "2,10", constraints: "-100 < x < 100"
},

{
  id: 682, title: "Count Primes", difficulty: "Medium", topic: "Math", companies: ["Amazon"], description: "Count primes below n.", example: "10", constraints: "0 <= n <= 5*10^6"
},

{
  id: 683, title: "Excel Sheet Column Number", difficulty: "Easy", topic: "Math", companies: ["Meta"], description: "Convert column title.", example: "AB", constraints: "1 <= len <= 7"
},

{
  id: 684, title: "Excel Sheet Column Title", difficulty: "Easy", topic: "Math", companies: ["Google"], description: "Convert number to title.", example: "28", constraints: "1 <= n <= 2^31-1"
},

{
  id: 685, title: "Add Binary", difficulty: "Easy", topic: "Math", companies: ["Amazon"], description: "Add binary strings.", example: "11+1", constraints: "1 <= n <= 10^4"
},

{
  id: 686, title: "Reverse Integer", difficulty: "Medium", topic: "Math", companies: ["Meta"], description: "Reverse digits safely.", example: "123", constraints: "32-bit integer"
},

{
  id: 687, title: "Roman to Integer", difficulty: "Easy", topic: "Math", companies: ["Google"], description: "Convert Roman numeral.", example: "MCMXCIV", constraints: "1 <= len <= 15"
},

{
  id: 688, title: "Integer to Roman", difficulty: "Medium", topic: "Math", companies: ["Amazon"], description: "Convert integer.", example: "1994", constraints: "1 <= num <= 3999"
},

{
  id: 689, title: "Ugly Number", difficulty: "Easy", topic: "Math", companies: ["Meta"], description: "Check ugly number.", example: "6", constraints: "-2^31 <= n <= 2^31-1"
},

{
  id: 690, title: "Count Bits", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Google"], description: "Count set bits.", example: "n=5", constraints: "0 <= n <= 10^5"
},

{
  id: 691, title: "Single Number", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Amazon"], description: "Find unique element.", example: "[2,2,1]", constraints: "1 <= n <= 3*10^4"
},

{
  id: 692, title: "Single Number II", difficulty: "Medium", topic: "Bit Manipulation", companies: ["Meta"], description: "Unique among triplets.", example: "[2,2,3,2]", constraints: "1 <= n <= 3*10^4"
},

{
  id: 693, title: "Number of 1 Bits", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Google"], description: "Hamming weight.", example: "11", constraints: "32-bit integer"
},

{
  id: 694, title: "Power of Two", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Amazon"], description: "Check power of two.", example: "16", constraints: "-2^31 <= n <= 2^31-1"
},

{
  id: 695, title: "Power of Four", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Meta"], description: "Check power of four.", example: "16", constraints: "-2^31 <= n <= 2^31-1"
},

{
  id: 696, title: "Bitwise AND Range", difficulty: "Medium", topic: "Bit Manipulation", companies: ["Google"], description: "Range bitwise AND.", example: "5,7", constraints: "0 <= left <= right <= 2^31-1"
},

{
  id: 697, title: "Maximum XOR Two Numbers", difficulty: "Medium", topic: "Bit Manipulation", companies: ["Amazon"], description: "Maximum XOR pair.", example: "[3,10,5,25]", constraints: "1 <= n <= 2*10^5"
},

{
  id: 698, title: "Counting Triplets XOR", difficulty: "Medium", topic: "Bit Manipulation", companies: ["Meta"], description: "Count XOR triplets.", example: "arr", constraints: "1 <= n <= 300"
},

{
  id: 699, title: "Gray Code", difficulty: "Medium", topic: "Bit Manipulation", companies: ["Google"], description: "Generate Gray code.", example: "n=2", constraints: "1 <= n <= 16"
},

{
  id: 700, title: "Maximum XOR Queries II", difficulty: "Hard", topic: "Trie", companies: ["Amazon"], description: "Answer XOR queries.", example: "nums,queries", constraints: "1 <= n <= 10^5"
},{
  id: 701, title: "Implement Trie", difficulty: "Medium", topic: "Trie", companies: ["Google"], description: "Design Trie data structure.", example: "insert,search", constraints: "1 <= words <= 3*10^4"
},

{
  id: 702, title: "Word Dictionary", difficulty: "Medium", topic: "Trie", companies: ["Amazon"], description: "Trie with wildcard search.", example: "addWord,search", constraints: "1 <= ops <= 10^4"
},

{
  id: 703, title: "Word Search II", difficulty: "Hard", topic: "Trie", companies: ["Meta"], description: "Find dictionary words.", example: "board,words", constraints: "1 <= words <= 3*10^4"
},

{
  id: 704, title: "Replace Words", difficulty: "Medium", topic: "Trie", companies: ["Google"], description: "Replace using roots.", example: "dictionary,sentence", constraints: "1 <= n <= 1000"
},

{
  id: 705, title: "Map Sum Pairs", difficulty: "Medium", topic: "Trie", companies: ["Amazon"], description: "Prefix sum map.", example: "insert,sum", constraints: "1 <= ops <= 10^4"
},

{
  id: 706, title: "Longest Word Dictionary", difficulty: "Medium", topic: "Trie", companies: ["Meta"], description: "Longest buildable word.", example: "words", constraints: "1 <= words <= 1000"
},

{
  id: 707, title: "Search Suggestions System", difficulty: "Medium", topic: "Trie", companies: ["Google"], description: "Autocomplete suggestions.", example: "products", constraints: "1 <= n <= 1000"
},

{
  id: 708, title: "Maximum XOR of Two Numbers", difficulty: "Medium", topic: "Trie", companies: ["Amazon"], description: "Maximum XOR pair.", example: "nums", constraints: "1 <= n <= 2*10^5"
},

{
  id: 709, title: "Concatenated Words", difficulty: "Hard", topic: "Trie", companies: ["Meta"], description: "Find concatenated words.", example: "words", constraints: "1 <= words <= 10^4"
},

{
  id: 710, title: "Palindrome Pairs", difficulty: "Hard", topic: "Trie", companies: ["Google"], description: "Find palindrome pairs.", example: "words", constraints: "1 <= words <= 5000"
},

{
  id: 711, title: "Merge K Sorted Lists", difficulty: "Hard", topic: "Heap", companies: ["Amazon"], description: "Merge sorted linked lists.", example: "lists", constraints: "1 <= k <= 10^4"
},

{
  id: 712, title: "Kth Largest Element", difficulty: "Medium", topic: "Heap", companies: ["Meta"], description: "Find kth largest.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 713, title: "Top K Frequent Words", difficulty: "Medium", topic: "Heap", companies: ["Google"], description: "Most frequent words.", example: "words,k", constraints: "1 <= n <= 500"
},

{
  id: 714, title: "Find Median Data Stream", difficulty: "Hard", topic: "Heap", companies: ["Amazon"], description: "Median finder.", example: "addNum", constraints: "1 <= ops <= 5*10^4"
},

{
  id: 715, title: "IPO", difficulty: "Hard", topic: "Heap", companies: ["Meta"], description: "Maximize capital.", example: "profits,capital", constraints: "1 <= n <= 10^5"
},

{
  id: 716, title: "Task Scheduler", difficulty: "Medium", topic: "Heap", companies: ["Google"], description: "Minimum intervals.", example: "tasks,n", constraints: "1 <= tasks <= 10^4"
},

{
  id: 717, title: "Reorganize String", difficulty: "Medium", topic: "Heap", companies: ["Amazon"], description: "Rearrange string.", example: "aab", constraints: "1 <= n <= 500"
},

{
  id: 718, title: "Furthest Building Reach", difficulty: "Medium", topic: "Heap", companies: ["Meta"], description: "Reach furthest building.", example: "heights", constraints: "1 <= n <= 10^5"
},

{
  id: 719, title: "Smallest Range K Lists", difficulty: "Hard", topic: "Heap", companies: ["Google"], description: "Minimum covering range.", example: "lists", constraints: "1 <= k <= 3500"
},

{
  id: 720, title: "K Closest Points Origin", difficulty: "Medium", topic: "Heap", companies: ["Amazon"], description: "Closest points.", example: "points,k", constraints: "1 <= n <= 10^4"
},

{
  id: 721, title: "N Queens", difficulty: "Hard", topic: "Backtracking", companies: ["Meta"], description: "Place queens safely.", example: "n=4", constraints: "1 <= n <= 9"
},

{
  id: 722, title: "N Queens II", difficulty: "Hard", topic: "Backtracking", companies: ["Google"], description: "Count solutions.", example: "n=4", constraints: "1 <= n <= 9"
},

{
  id: 723, title: "Sudoku Solver", difficulty: "Hard", topic: "Backtracking", companies: ["Amazon"], description: "Solve Sudoku.", example: "board", constraints: "9x9 board"
},

{
  id: 724, title: "Combination Sum", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Find combinations.", example: "candidates,target", constraints: "1 <= n <= 30"
},

{
  id: 725, title: "Combination Sum II", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Unique combinations.", example: "candidates,target", constraints: "1 <= n <= 100"
},

{
  id: 726, title: "Permutations", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Generate permutations.", example: "[1,2,3]", constraints: "1 <= n <= 6"
},

{
  id: 727, title: "Permutations II", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Unique permutations.", example: "[1,1,2]", constraints: "1 <= n <= 8"
},

{
  id: 728, title: "Subsets", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Generate subsets.", example: "[1,2,3]", constraints: "1 <= n <= 10"
},

{
  id: 729, title: "Subsets II", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Unique subsets.", example: "[1,2,2]", constraints: "1 <= n <= 10"
},

{
  id: 730, title: "Letter Combinations Phone Number", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Phone keypad combinations.", example: "23", constraints: "0 <= n <= 4"
},

{
  id: 731, title: "Generate Parentheses", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Generate valid parentheses.", example: "n=3", constraints: "1 <= n <= 8"
},

{
  id: 732, title: "Restore IP Addresses", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Generate valid IPs.", example: "25525511135", constraints: "1 <= n <= 20"
},

{
  id: 733, title: "Palindrome Partitioning", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Partition palindrome strings.", example: "aab", constraints: "1 <= n <= 16"
},

{
  id: 734, title: "Word Break II", difficulty: "Hard", topic: "Backtracking", companies: ["Google"], description: "All valid sentences.", example: "catsanddog", constraints: "1 <= n <= 20"
},

{
  id: 735, title: "Expression Add Operators", difficulty: "Hard", topic: "Backtracking", companies: ["Amazon"], description: "Generate expressions.", example: "123,target", constraints: "1 <= n <= 10"
},

{
  id: 736, title: "Remove Invalid Parentheses", difficulty: "Hard", topic: "Backtracking", companies: ["Meta"], description: "Minimum removals.", example: "()())()", constraints: "1 <= n <= 25"
},

{
  id: 737, title: "Partition Equal Subset Sum", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Equal partition possible.", example: "[1,5,11,5]", constraints: "1 <= n <= 200"
},

{
  id: 738, title: "Perfect Squares", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Minimum perfect squares.", example: "n=12", constraints: "1 <= n <= 10^4"
},

{
  id: 739, title: "Decode Ways", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Count decodings.", example: "226", constraints: "1 <= n <= 100"
},

{
  id: 740, title: "Decode Ways II", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Wildcard decoding.", example: "*", constraints: "1 <= n <= 10^5"
},

{
  id: 741, title: "Best Time Buy Sell Stock II", difficulty: "Easy", topic: "DP", companies: ["Amazon"], description: "Unlimited transactions.", example: "prices", constraints: "1 <= n <= 3*10^4"
},

{
  id: 742, title: "Best Time Buy Sell Stock III", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "At most 2 transactions.", example: "prices", constraints: "1 <= n <= 10^5"
},

{
  id: 743, title: "Best Time Buy Sell Stock IV", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "At most k transactions.", example: "prices,k", constraints: "1 <= k <= 100"
},

{
  id: 744, title: "Best Time Buy Sell Stock Cooldown", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Cooldown after sell.", example: "prices", constraints: "1 <= n <= 5000"
},

{
  id: 745, title: "Best Time Buy Sell Stock Fee", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Transaction fee.", example: "prices,fee", constraints: "1 <= n <= 5*10^4"
},

{
  id: 746, title: "Cherry Pickup", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Collect maximum cherries.", example: "grid", constraints: "1 <= n <= 50"
},

{
  id: 747, title: "Cherry Pickup II", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Two robots collect cherries.", example: "grid", constraints: "1 <= m,n <= 70"
},

{
  id: 748, title: "Jump Game", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Reach end array.", example: "[2,3,1,1,4]", constraints: "1 <= n <= 10^4"
},

{
  id: 749, title: "Jump Game II", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Minimum jumps.", example: "[2,3,1,1,4]", constraints: "1 <= n <= 10^4"
},

{
  id: 750, title: "Gas Station", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "Complete circuit.", example: "gas,cost", constraints: "1 <= n <= 10^5"
},{
  id: 751, title: "Candy", difficulty: "Hard", topic: "Greedy", companies: ["Google"], description: "Distribute candies fairly.", example: "ratings", constraints: "1 <= n <= 2*10^4"
},

{
  id: 752, title: "Assign Cookies", difficulty: "Easy", topic: "Greedy", companies: ["Amazon"], description: "Maximize satisfied children.", example: "g,s", constraints: "1 <= n <= 3*10^4"
},

{
  id: 753, title: "Lemonade Change", difficulty: "Easy", topic: "Greedy", companies: ["Meta"], description: "Provide correct change.", example: "bills", constraints: "1 <= n <= 10^5"
},

{
  id: 754, title: "Non Overlapping Intervals", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Remove minimum intervals.", example: "intervals", constraints: "1 <= n <= 10^5"
},

{
  id: 755, title: "Minimum Arrows Burst Balloons", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "Burst all balloons.", example: "points", constraints: "1 <= n <= 10^5"
},

{
  id: 756, title: "Queue Reconstruction Height", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Reconstruct queue.", example: "people", constraints: "1 <= n <= 2000"
},

{
  id: 757, title: "Partition Labels", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Partition string.", example: "ababcbacadefegde", constraints: "1 <= n <= 500"
},

{
  id: 758, title: "Remove K Digits", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "Smallest possible number.", example: "1432219,3", constraints: "1 <= n <= 10^5"
},

{
  id: 759, title: "Monotone Increasing Digits", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Largest monotone number.", example: "332", constraints: "0 <= n <= 10^9"
},

{
  id: 760, title: "Bag of Tokens", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Maximize score.", example: "tokens,power", constraints: "0 <= n <= 1000"
},

{
  id: 761, title: "Meeting Rooms", difficulty: "Easy", topic: "Intervals", companies: ["Amazon"], description: "Check meeting overlap.", example: "intervals", constraints: "1 <= n <= 10^4"
},

{
  id: 762, title: "Meeting Rooms II", difficulty: "Medium", topic: "Intervals", companies: ["Meta"], description: "Minimum rooms needed.", example: "intervals", constraints: "1 <= n <= 10^4"
},

{
  id: 763, title: "Insert Interval", difficulty: "Medium", topic: "Intervals", companies: ["Google"], description: "Insert and merge interval.", example: "intervals,newInterval", constraints: "1 <= n <= 10^4"
},

{
  id: 764, title: "Employee Free Time", difficulty: "Hard", topic: "Intervals", companies: ["Amazon"], description: "Find free time slots.", example: "schedule", constraints: "1 <= employees <= 50"
},

{
  id: 765, title: "Interval List Intersections", difficulty: "Medium", topic: "Intervals", companies: ["Meta"], description: "Find intersections.", example: "list1,list2", constraints: "1 <= n <= 1000"
},

{
  id: 766, title: "My Calendar I", difficulty: "Medium", topic: "Design", companies: ["Google"], description: "Calendar booking system.", example: "book()", constraints: "1 <= ops <= 1000"
},

{
  id: 767, title: "My Calendar II", difficulty: "Medium", topic: "Design", companies: ["Amazon"], description: "Allow double bookings.", example: "book()", constraints: "1 <= ops <= 1000"
},

{
  id: 768, title: "My Calendar III", difficulty: "Hard", topic: "Design", companies: ["Meta"], description: "Maximum overlap.", example: "book()", constraints: "1 <= ops <= 400"
},

{
  id: 769, title: "Design Circular Queue", difficulty: "Medium", topic: "Design", companies: ["Google"], description: "Implement circular queue.", example: "enQueue()", constraints: "1 <= k <= 1000"
},

{
  id: 770, title: "Design Circular Deque", difficulty: "Medium", topic: "Design", companies: ["Amazon"], description: "Implement deque.", example: "insertFront()", constraints: "1 <= k <= 1000"
},

{
  id: 771, title: "Min Stack", difficulty: "Easy", topic: "Stack", companies: ["Meta"], description: "Stack with min retrieval.", example: "push,pop", constraints: "1 <= ops <= 3*10^4"
},

{
  id: 772, title: "Design Browser History", difficulty: "Medium", topic: "Design", companies: ["Google"], description: "Browser navigation.", example: "visit,back", constraints: "1 <= ops <= 5000"
},

{
  id: 773, title: "Design Underground System", difficulty: "Medium", topic: "Design", companies: ["Amazon"], description: "Track travel times.", example: "checkIn()", constraints: "1 <= ops <= 2*10^4"
},

{
  id: 774, title: "Time Based Key Value Store", difficulty: "Medium", topic: "Design", companies: ["Meta"], description: "Store values by timestamp.", example: "set,get", constraints: "1 <= ops <= 2*10^5"
},

{
  id: 775, title: "Randomized Set", difficulty: "Medium", topic: "Design", companies: ["Google"], description: "Insert delete random.", example: "insert()", constraints: "1 <= ops <= 2*10^5"
},

{
  id: 776, title: "Random Pick Index", difficulty: "Medium", topic: "Design", companies: ["Amazon"], description: "Random index selection.", example: "pick()", constraints: "1 <= n <= 2*10^4"
},

{
  id: 777, title: "Shuffle Array", difficulty: "Medium", topic: "Design", companies: ["Meta"], description: "Shuffle uniformly.", example: "shuffle()", constraints: "1 <= n <= 200"
},

{
  id: 778, title: "LRU Cache II", difficulty: "Medium", topic: "Design", companies: ["Google"], description: "Least recently used cache.", example: "put,get", constraints: "1 <= capacity <= 3000"
},

{
  id: 779, title: "LFU Cache", difficulty: "Hard", topic: "Design", companies: ["Amazon"], description: "Least frequently used cache.", example: "put,get", constraints: "1 <= capacity <= 10^4"
},

{
  id: 780, title: "All O One Data Structure", difficulty: "Hard", topic: "Design", companies: ["Meta"], description: "O(1) frequency structure.", example: "inc,dec", constraints: "1 <= ops <= 5*10^4"
},

{
  id: 781, title: "KMP Pattern Matching", difficulty: "Hard", topic: "String", companies: ["Google"], description: "Pattern matching using KMP.", example: "text,pattern", constraints: "1 <= n <= 10^6"
},

{
  id: 782, title: "Z Algorithm", difficulty: "Hard", topic: "String", companies: ["Amazon"], description: "String matching.", example: "text,pattern", constraints: "1 <= n <= 10^6"
},

{
  id: 783, title: "Rabin Karp", difficulty: "Medium", topic: "String", companies: ["Meta"], description: "Rolling hash matching.", example: "text,pattern", constraints: "1 <= n <= 10^5"
},

{
  id: 784, title: "Longest Palindromic Substring", difficulty: "Medium", topic: "String", companies: ["Google"], description: "Find longest palindrome.", example: "babad", constraints: "1 <= n <= 1000"
},

{
  id: 785, title: "Manacher Algorithm", difficulty: "Hard", topic: "String", companies: ["Amazon"], description: "Linear palindrome search.", example: "string", constraints: "1 <= n <= 10^6"
},

{
  id: 786, title: "Minimum Window Substring", difficulty: "Hard", topic: "Sliding Window", companies: ["Meta"], description: "Smallest covering substring.", example: "ADOBECODEBANC", constraints: "1 <= n <= 10^5"
},

{
  id: 787, title: "Longest Repeating Character Replacement", difficulty: "Medium", topic: "Sliding Window", companies: ["Google"], description: "Longest uniform substring.", example: "ABAB", constraints: "1 <= n <= 10^5"
},

{
  id: 788, title: "Find All Anagrams", difficulty: "Medium", topic: "Sliding Window", companies: ["Amazon"], description: "Find anagram positions.", example: "cbaebabacd", constraints: "1 <= n <= 3*10^4"
},

{
  id: 789, title: "Maximum Erasure Value", difficulty: "Medium", topic: "Sliding Window", companies: ["Meta"], description: "Maximum unique subarray sum.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 790, title: "Longest Nice Subarray", difficulty: "Medium", topic: "Bit Manipulation", companies: ["Google"], description: "Longest nice subarray.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 791, title: "Count Nice Pairs", difficulty: "Medium", topic: "Hashing", companies: ["Amazon"], description: "Count valid pairs.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 792, title: "Arithmetic Slices", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Count arithmetic slices.", example: "nums", constraints: "1 <= n <= 5000"
},

{
  id: 793, title: "Longest Arithmetic Sequence", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Longest arithmetic subsequence.", example: "nums", constraints: "2 <= n <= 1000"
},

{
  id: 794, title: "Delete and Earn", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Max points earned.", example: "nums", constraints: "1 <= n <= 2*10^4"
},

{
  id: 795, title: "Knight Probability Chessboard", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Knight stay probability.", example: "n,k,row,col", constraints: "1 <= n <= 25"
},

{
  id: 796, title: "Out of Boundary Paths", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Count exit paths.", example: "m,n,maxMove", constraints: "1 <= m,n <= 50"
},

{
  id: 797, title: "Dungeon Game", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Minimum health required.", example: "dungeon", constraints: "1 <= m,n <= 200"
},

{
  id: 798, title: "Frog Jump", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Cross river stones.", example: "stones", constraints: "2 <= n <= 2000"
},

{
  id: 799, title: "Stone Game", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Optimal stone game.", example: "piles", constraints: "2 <= n <= 500"
},

{
  id: 800, title: "Stone Game II", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Advanced stone game.", example: "piles", constraints: "1 <= n <= 100"
},{
  id: 801, title: "Stone Game III", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Optimal stone game variant.", example: "stoneValue", constraints: "1 <= n <= 5*10^4"
},

{
  id: 802, title: "Stone Game IV", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Winner after square moves.", example: "n", constraints: "1 <= n <= 10^5"
},

{
  id: 803, title: "Stone Game V", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Maximum score game.", example: "stoneValue", constraints: "1 <= n <= 500"
},

{
  id: 804, title: "Stone Game VI", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Optimal stone picking.", example: "alice,bob", constraints: "1 <= n <= 10^5"
},

{
  id: 805, title: "Stone Game VII", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Score difference game.", example: "stones", constraints: "2 <= n <= 1000"
},

{
  id: 806, title: "Stone Game VIII", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Advanced stone game.", example: "stones", constraints: "2 <= n <= 10^5"
},

{
  id: 807, title: "Word Ladder", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Shortest transformation sequence.", example: "begin,end", constraints: "1 <= words <= 5000"
},

{
  id: 808, title: "Word Ladder II", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "All shortest transformations.", example: "begin,end", constraints: "1 <= words <= 5000"
},

{
  id: 809, title: "Network Delay Time", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Signal propagation delay.", example: "times,n,k", constraints: "1 <= n <= 100"
},

{
  id: 810, title: "Path With Minimum Effort", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Minimum effort path.", example: "heights", constraints: "1 <= m,n <= 100"
},

{
  id: 811, title: "Shortest Path Binary Matrix", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Shortest clear path.", example: "grid", constraints: "1 <= n <= 100"
},

{
  id: 812, title: "Rotting Oranges", difficulty: "Medium", topic: "BFS", companies: ["Meta"], description: "Minutes to rot all oranges.", example: "grid", constraints: "1 <= m,n <= 10"
},

{
  id: 813, title: "Walls and Gates", difficulty: "Medium", topic: "BFS", companies: ["Google"], description: "Fill nearest gate distance.", example: "rooms", constraints: "1 <= m,n <= 250"
},

{
  id: 814, title: "Shortest Distance Buildings", difficulty: "Hard", topic: "BFS", companies: ["Amazon"], description: "Best building location.", example: "grid", constraints: "1 <= m,n <= 50"
},

{
  id: 815, title: "Cut Off Trees Golf Event", difficulty: "Hard", topic: "BFS", companies: ["Meta"], description: "Minimum steps to cut trees.", example: "forest", constraints: "1 <= m,n <= 50"
},

{
  id: 816, title: "Robot Bounded Circle", difficulty: "Medium", topic: "Simulation", companies: ["Google"], description: "Check robot cycle.", example: "instructions", constraints: "1 <= n <= 100"
},

{
  id: 817, title: "Robot Return Origin", difficulty: "Easy", topic: "Simulation", companies: ["Amazon"], description: "Return to origin.", example: "moves", constraints: "1 <= n <= 2*10^4"
},

{
  id: 818, title: "Walking Robot Simulation", difficulty: "Medium", topic: "Simulation", companies: ["Meta"], description: "Simulate robot moves.", example: "commands", constraints: "1 <= n <= 10^4"
},

{
  id: 819, title: "Spiral Matrix II", difficulty: "Medium", topic: "Matrix", companies: ["Google"], description: "Generate spiral matrix.", example: "n=3", constraints: "1 <= n <= 20"
},

{
  id: 820, title: "Diagonal Traverse", difficulty: "Medium", topic: "Matrix", companies: ["Amazon"], description: "Diagonal matrix order.", example: "mat", constraints: "1 <= m,n <= 10^4"
},

{
  id: 821, title: "Toeplitz Matrix", difficulty: "Easy", topic: "Matrix", companies: ["Meta"], description: "Check Toeplitz property.", example: "matrix", constraints: "1 <= m,n <= 20"
},

{
  id: 822, title: "Valid Sudoku", difficulty: "Medium", topic: "Matrix", companies: ["Google"], description: "Validate Sudoku board.", example: "board", constraints: "9x9 board"
},

{
  id: 823, title: "Sparse Matrix Multiplication", difficulty: "Medium", topic: "Matrix", companies: ["Amazon"], description: "Multiply sparse matrices.", example: "mat1,mat2", constraints: "1 <= m,n <= 100"
},

{
  id: 824, title: "Search Suggestions II", difficulty: "Medium", topic: "Trie", companies: ["Meta"], description: "Autocomplete system.", example: "products", constraints: "1 <= n <= 1000"
},

{
  id: 825, title: "Design Search Autocomplete", difficulty: "Hard", topic: "Trie", companies: ["Google"], description: "Autocomplete engine.", example: "input()", constraints: "1 <= ops <= 5000"
},

{
  id: 826, title: "Stream of Characters", difficulty: "Hard", topic: "Trie", companies: ["Amazon"], description: "Stream word queries.", example: "query()", constraints: "1 <= words <= 2000"
},

{
  id: 827, title: "Maximum XOR Query", difficulty: "Hard", topic: "Trie", companies: ["Meta"], description: "Answer XOR queries.", example: "nums,queries", constraints: "1 <= n <= 10^5"
},

{
  id: 828, title: "Distinct Echo Substrings", difficulty: "Hard", topic: "String", companies: ["Google"], description: "Count echo substrings.", example: "text", constraints: "1 <= n <= 2000"
},

{
  id: 829, title: "Longest Duplicate Substring", difficulty: "Hard", topic: "String", companies: ["Amazon"], description: "Longest repeated substring.", example: "banana", constraints: "2 <= n <= 3*10^4"
},

{
  id: 830, title: "Shortest Palindrome", difficulty: "Hard", topic: "String", companies: ["Meta"], description: "Shortest palindrome formation.", example: "aacecaaa", constraints: "1 <= n <= 5*10^4"
},

{
  id: 831, title: "Count Different Palindromic Subsequences", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Count distinct palindromes.", example: "bccb", constraints: "1 <= n <= 1000"
},

{
  id: 832, title: "Minimum Insertions Palindrome", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Min insertions required.", example: "mbadm", constraints: "1 <= n <= 500"
},

{
  id: 833, title: "Longest Palindromic Subsequence", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Longest palindrome subsequence.", example: "bbbab", constraints: "1 <= n <= 1000"
},

{
  id: 834, title: "Interleaving String", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Check interleaving.", example: "s1,s2,s3", constraints: "0 <= n <= 200"
},

{
  id: 835, title: "Freedom Trail", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Rotate ring minimum steps.", example: "ring,key", constraints: "1 <= n <= 100"
},

{
  id: 836, title: "Strange Printer", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Minimum turns to print.", example: "aba", constraints: "1 <= n <= 100"
},

{
  id: 837, title: "Coin Change II", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Count combinations.", example: "amount,coins", constraints: "1 <= amount <= 5000"
},

{
  id: 838, title: "Profitable Schemes", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Count profitable plans.", example: "group,profit", constraints: "1 <= n <= 100"
},

{
  id: 839, title: "Maximum Profit Job Scheduling", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Weighted interval scheduling.", example: "start,end,profit", constraints: "1 <= n <= 5*10^4"
},

{
  id: 840, title: "Tallest Billboard", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Maximum equal supports.", example: "rods", constraints: "1 <= n <= 20"
},

{
  id: 841, title: "Burst Balloons II", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Advanced burst balloons.", example: "nums", constraints: "1 <= n <= 300"
},

{
  id: 842, title: "Minimum Cost Tickets", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Travel ticket planning.", example: "days,costs", constraints: "1 <= days <= 365"
},

{
  id: 843, title: "Video Stitching", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Cover time interval.", example: "clips,time", constraints: "1 <= n <= 100"
},

{
  id: 844, title: "Minimum Number Refueling Stops", difficulty: "Hard", topic: "Greedy", companies: ["Amazon"], description: "Reach target distance.", example: "target,startFuel", constraints: "1 <= n <= 500"
},

{
  id: 845, title: "Hand of Straights", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Arrange consecutive groups.", example: "hand,groupSize", constraints: "1 <= n <= 10^4"
},

{
  id: 846, title: "Rearrange Barcodes", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Avoid adjacent duplicates.", example: "barcodes", constraints: "1 <= n <= 10^4"
},

{
  id: 847, title: "Advantage Shuffle", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "Maximize advantage.", example: "nums1,nums2", constraints: "1 <= n <= 10^5"
},

{
  id: 848, title: "Broken Calculator", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Minimum operations.", example: "start,target", constraints: "1 <= n <= 10^9"
},

{
  id: 849, title: "Maximum Units Truck", difficulty: "Easy", topic: "Greedy", companies: ["Google"], description: "Load maximum units.", example: "boxTypes", constraints: "1 <= n <= 1000"
},

{
  id: 850, title: "Boats Save People", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "Minimum rescue boats.", example: "people,limit", constraints: "1 <= n <= 5*10^4"
},{
  id: 851, title: "Two City Scheduling", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Minimize travel cost.", example: "costs", constraints: "2 <= n <= 100"
},

{
  id: 852, title: "Maximum Performance Team", difficulty: "Hard", topic: "Greedy", companies: ["Amazon"], description: "Maximum team performance.", example: "speed,efficiency", constraints: "1 <= n <= 10^5"
},

{
  id: 853, title: "Course Schedule III", difficulty: "Hard", topic: "Greedy", companies: ["Meta"], description: "Take maximum courses.", example: "courses", constraints: "1 <= n <= 10^4"
},

{
  id: 854, title: "Minimum Cost Hire Workers", difficulty: "Hard", topic: "Greedy", companies: ["Google"], description: "Hire k workers.", example: "quality,wage", constraints: "1 <= n <= 10^4"
},

{
  id: 855, title: "Largest Number", difficulty: "Medium", topic: "Sorting", companies: ["Amazon"], description: "Form largest number.", example: "[3,30,34,5,9]", constraints: "1 <= n <= 100"
},

{
  id: 856, title: "Sort Colors", difficulty: "Medium", topic: "Sorting", companies: ["Meta"], description: "Dutch national flag.", example: "[2,0,2,1,1,0]", constraints: "1 <= n <= 300"
},

{
  id: 857, title: "Wiggle Sort", difficulty: "Medium", topic: "Sorting", companies: ["Google"], description: "Rearrange wiggle order.", example: "nums", constraints: "1 <= n <= 5*10^4"
},

{
  id: 858, title: "Wiggle Sort II", difficulty: "Medium", topic: "Sorting", companies: ["Amazon"], description: "Advanced wiggle sort.", example: "nums", constraints: "1 <= n <= 5*10^4"
},

{
  id: 859, title: "Merge Sorted Array", difficulty: "Easy", topic: "Sorting", companies: ["Meta"], description: "Merge sorted arrays.", example: "nums1,nums2", constraints: "1 <= m+n <= 200"
},

{
  id: 860, title: "Relative Sort Array", difficulty: "Easy", topic: "Sorting", companies: ["Google"], description: "Sort by another array.", example: "arr1,arr2", constraints: "1 <= n <= 1000"
},

{
  id: 861, title: "Quick Select Kth Largest", difficulty: "Medium", topic: "Sorting", companies: ["Amazon"], description: "Kth largest element.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 862, title: "Merge Sort", difficulty: "Easy", topic: "Sorting", companies: ["Meta"], description: "Implement merge sort.", example: "arr", constraints: "1 <= n <= 10^5"
},

{
  id: 863, title: "Quick Sort", difficulty: "Easy", topic: "Sorting", companies: ["Google"], description: "Implement quick sort.", example: "arr", constraints: "1 <= n <= 10^5"
},

{
  id: 864, title: "Heap Sort", difficulty: "Medium", topic: "Sorting", companies: ["Amazon"], description: "Implement heap sort.", example: "arr", constraints: "1 <= n <= 10^5"
},

{
  id: 865, title: "Count Inversions", difficulty: "Hard", topic: "Sorting", companies: ["Meta"], description: "Count inversions.", example: "arr", constraints: "1 <= n <= 10^5"
},

{
  id: 866, title: "Reverse Pairs", difficulty: "Hard", topic: "Sorting", companies: ["Google"], description: "Count reverse pairs.", example: "nums", constraints: "1 <= n <= 5*10^4"
},

{
  id: 867, title: "Count Smaller Numbers After Self", difficulty: "Hard", topic: "Sorting", companies: ["Amazon"], description: "Count smaller elements.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 868, title: "Range Module", difficulty: "Hard", topic: "Segment Tree", companies: ["Meta"], description: "Track intervals.", example: "addRange()", constraints: "1 <= ops <= 10^4"
},

{
  id: 869, title: "Segment Tree Sum Query", difficulty: "Hard", topic: "Segment Tree", companies: ["Google"], description: "Range sum updates.", example: "query()", constraints: "1 <= n <= 10^5"
},

{
  id: 870, title: "Fenwick Tree Query", difficulty: "Hard", topic: "BIT", companies: ["Amazon"], description: "Binary indexed tree.", example: "update(),sum()", constraints: "1 <= n <= 10^5"
},

{
  id: 871, title: "Range Sum Query Mutable", difficulty: "Medium", topic: "Segment Tree", companies: ["Meta"], description: "Mutable range sums.", example: "NumArray", constraints: "1 <= n <= 3*10^4"
},

{
  id: 872, title: "Count Range Sum", difficulty: "Hard", topic: "Segment Tree", companies: ["Google"], description: "Count valid range sums.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 873, title: "Skyline Problem", difficulty: "Hard", topic: "Heap", companies: ["Amazon"], description: "City skyline.", example: "buildings", constraints: "1 <= n <= 10^4"
},

{
  id: 874, title: "Rectangle Area II", difficulty: "Hard", topic: "Geometry", companies: ["Meta"], description: "Union area rectangles.", example: "rectangles", constraints: "1 <= n <= 200"
},

{
  id: 875, title: "Max Points on Line", difficulty: "Hard", topic: "Geometry", companies: ["Google"], description: "Maximum collinear points.", example: "points", constraints: "1 <= n <= 300"
},

{
  id: 876, title: "Valid Square", difficulty: "Medium", topic: "Geometry", companies: ["Amazon"], description: "Check valid square.", example: "p1,p2,p3,p4", constraints: "Coordinates range"
},

{
  id: 877, title: "Erect Fence", difficulty: "Hard", topic: "Geometry", companies: ["Meta"], description: "Convex hull problem.", example: "trees", constraints: "1 <= n <= 3000"
},

{
  id: 878, title: "K Closest Points Origin II", difficulty: "Medium", topic: "Geometry", companies: ["Google"], description: "Closest points.", example: "points,k", constraints: "1 <= n <= 10^4"
},

{
  id: 879, title: "Line Reflection", difficulty: "Medium", topic: "Geometry", companies: ["Amazon"], description: "Check reflection symmetry.", example: "points", constraints: "1 <= n <= 10^4"
},

{
  id: 880, title: "Rectangle Overlap", difficulty: "Easy", topic: "Geometry", companies: ["Meta"], description: "Check overlap.", example: "rec1,rec2", constraints: "Coordinate range"
},

{
  id: 881, title: "Basic Calculator", difficulty: "Hard", topic: "Stack", companies: ["Google"], description: "Evaluate expression.", example: "(1+(4+5+2)-3)", constraints: "1 <= n <= 3*10^5"
},

{
  id: 882, title: "Basic Calculator II", difficulty: "Medium", topic: "Stack", companies: ["Amazon"], description: "Evaluate operators.", example: "3+2*2", constraints: "1 <= n <= 3*10^5"
},

{
  id: 883, title: "Basic Calculator III", difficulty: "Hard", topic: "Stack", companies: ["Meta"], description: "Parentheses and operators.", example: "2*(5+5*2)", constraints: "1 <= n <= 3*10^5"
},

{
  id: 884, title: "Evaluate Reverse Polish Notation", difficulty: "Medium", topic: "Stack", companies: ["Google"], description: "Evaluate postfix.", example: "tokens", constraints: "1 <= n <= 10^4"
},

{
  id: 885, title: "Decode String", difficulty: "Medium", topic: "Stack", companies: ["Amazon"], description: "Decode encoded string.", example: "3[a2[c]]", constraints: "1 <= n <= 30"
},

{
  id: 886, title: "Score Parentheses", difficulty: "Medium", topic: "Stack", companies: ["Meta"], description: "Calculate score.", example: "(()(()))", constraints: "2 <= n <= 50"
},

{
  id: 887, title: "Remove Duplicate Letters", difficulty: "Hard", topic: "Stack", companies: ["Google"], description: "Smallest lexicographic string.", example: "bcabc", constraints: "1 <= n <= 10^4"
},

{
  id: 888, title: "132 Pattern", difficulty: "Medium", topic: "Stack", companies: ["Amazon"], description: "Detect 132 pattern.", example: "nums", constraints: "1 <= n <= 2*10^5"
},

{
  id: 889, title: "Sum Subarray Minimums", difficulty: "Medium", topic: "Monotonic Stack", companies: ["Meta"], description: "Sum minimum values.", example: "arr", constraints: "1 <= n <= 3*10^4"
},

{
  id: 890, title: "Maximum Width Ramp", difficulty: "Medium", topic: "Monotonic Stack", companies: ["Google"], description: "Find maximum ramp.", example: "nums", constraints: "1 <= n <= 5*10^4"
},

{
  id: 891, title: "Online Election", difficulty: "Medium", topic: "Binary Search", companies: ["Amazon"], description: "Track election leader.", example: "TopVotedCandidate", constraints: "1 <= votes <= 5000"
},

{
  id: 892, title: "TimeMap Advanced", difficulty: "Medium", topic: "Binary Search", companies: ["Meta"], description: "Timestamp retrieval.", example: "set,get", constraints: "1 <= ops <= 2*10^5"
},

{
  id: 893, title: "Snapshot Array", difficulty: "Medium", topic: "Binary Search", companies: ["Google"], description: "Persistent array snapshots.", example: "set,snap,get", constraints: "1 <= ops <= 5*10^4"
},

{
  id: 894, title: "Find Right Interval", difficulty: "Medium", topic: "Binary Search", companies: ["Amazon"], description: "Next interval search.", example: "intervals", constraints: "1 <= n <= 2*10^4"
},

{
  id: 895, title: "Maximum Value Events", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Attend k events.", example: "events,k", constraints: "1 <= n <= 10^5"
},

{
  id: 896, title: "Russian Doll Envelopes", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Maximum nesting.", example: "envelopes", constraints: "1 <= n <= 10^5"
},

{
  id: 897, title: "Split Array Consecutive Subsequences", difficulty: "Hard", topic: "Greedy", companies: ["Amazon"], description: "Split into subsequences.", example: "nums", constraints: "1 <= n <= 10^4"
},

{
  id: 898, title: "Longest Fibonacci Subsequence", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Longest Fibonacci-like subsequence.", example: "arr", constraints: "3 <= n <= 1000"
},

{
  id: 899, title: "Minimum Falling Path Sum", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Minimum falling path.", example: "matrix", constraints: "1 <= n <= 100"
},

{
  id: 900, title: "Minimum Falling Path Sum II", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Advanced falling path.", example: "grid", constraints: "1 <= n <= 200"
},{
  id: 901, title: "Serialize N-ary Tree", difficulty: "Hard", topic: "Tree", companies: ["Google"], description: "Serialize and deserialize N-ary tree.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 902, title: "Diameter N-ary Tree", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Find tree diameter.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 903, title: "Maximum Depth N-ary Tree", difficulty: "Easy", topic: "Tree", companies: ["Meta"], description: "Maximum depth.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 904, title: "Binary Tree Coloring Game", difficulty: "Medium", topic: "Tree", companies: ["Google"], description: "Winning strategy.", example: "root,n,x", constraints: "1 <= n <= 100"
},

{
  id: 905, title: "Recover Binary Search Tree", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Fix swapped BST nodes.", example: "root", constraints: "2 <= nodes <= 1000"
},

{
  id: 906, title: "Maximum Product Split Tree", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Maximum subtree product.", example: "root", constraints: "2 <= nodes <= 5*10^4"
},

{
  id: 907, title: "Binary Tree Pruning", difficulty: "Medium", topic: "Tree", companies: ["Google"], description: "Remove zero subtrees.", example: "root", constraints: "1 <= nodes <= 200"
},

{
  id: 908, title: "Distribute Coins Tree", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Minimum moves.", example: "root", constraints: "1 <= nodes <= 100"
},

{
  id: 909, title: "Find Leaves Binary Tree", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Collect leaves layer by layer.", example: "root", constraints: "1 <= nodes <= 100"
},

{
  id: 910, title: "Binary Tree Longest Consecutive Sequence", difficulty: "Medium", topic: "Tree", companies: ["Google"], description: "Longest consecutive path.", example: "root", constraints: "1 <= nodes <= 3*10^4"
},

{
  id: 911, title: "Redundant Connection", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Find extra edge.", example: "edges", constraints: "3 <= n <= 1000"
},

{
  id: 912, title: "Graph Valid Tree", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Check tree graph.", example: "n,edges", constraints: "1 <= n <= 2000"
},

{
  id: 913, title: "Clone Graph BFS", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Clone graph.", example: "node", constraints: "0 <= nodes <= 100"
},

{
  id: 914, title: "Minimum Height Trees", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Find tree centers.", example: "n,edges", constraints: "1 <= n <= 2*10^4"
},

{
  id: 915, title: "Find Eventual Safe States", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Safe nodes in graph.", example: "graph", constraints: "1 <= n <= 10^4"
},

{
  id: 916, title: "Parallel Courses II", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Minimum semesters.", example: "relations", constraints: "1 <= n <= 15"
},

{
  id: 917, title: "Critical Connections Network", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Find bridges.", example: "connections", constraints: "1 <= n <= 10^5"
},

{
  id: 918, title: "Min Cost Connect Points", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Minimum spanning tree.", example: "points", constraints: "1 <= n <= 1000"
},

{
  id: 919, title: "Path Exists Graph", difficulty: "Easy", topic: "Graph", companies: ["Google"], description: "Check path existence.", example: "n,edges", constraints: "1 <= n <= 2*10^5"
},

{
  id: 920, title: "Shortest Path Visiting All Nodes", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Visit all nodes.", example: "graph", constraints: "1 <= n <= 12"
},

{
  id: 921, title: "Longest Increasing Subsequence", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Find LIS length.", example: "nums", constraints: "1 <= n <= 2500"
},

{
  id: 922, title: "Number of LIS", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Count LIS.", example: "nums", constraints: "1 <= n <= 2000"
},

{
  id: 923, title: "Partition Array Maximum Sum", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Max partition sum.", example: "arr,k", constraints: "1 <= n <= 500"
},

{
  id: 924, title: "House Robber IV", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Minimum capability.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 925, title: "Paint House II", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Minimum painting cost.", example: "costs", constraints: "1 <= n <= 100"
},

{
  id: 926, title: "Paint House III", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Target neighborhoods.", example: "houses", constraints: "1 <= m <= 100"
},

{
  id: 927, title: "Maximum Alternating Subsequence Sum", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Maximum alternating sum.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 928, title: "Best Sightseeing Pair", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Maximum pair score.", example: "values", constraints: "2 <= n <= 5*10^4"
},

{
  id: 929, title: "Domino Tromino Tiling II", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Count tilings.", example: "n", constraints: "1 <= n <= 1000"
},

{
  id: 930, title: "Knight Dialer", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Phone knight paths.", example: "n", constraints: "1 <= n <= 5000"
},

{
  id: 931, title: "Median Data Stream II", difficulty: "Hard", topic: "Heap", companies: ["Google"], description: "Running median.", example: "addNum", constraints: "1 <= ops <= 5*10^4"
},

{
  id: 932, title: "Smallest Infinite Set", difficulty: "Medium", topic: "Heap", companies: ["Amazon"], description: "Manage infinite set.", example: "popSmallest", constraints: "1 <= ops <= 1000"
},

{
  id: 933, title: "Seat Reservation Manager", difficulty: "Medium", topic: "Heap", companies: ["Meta"], description: "Reserve seats.", example: "reserve()", constraints: "1 <= n <= 10^5"
},

{
  id: 934, title: "Kth Largest Stream", difficulty: "Easy", topic: "Heap", companies: ["Google"], description: "Track kth largest.", example: "add()", constraints: "1 <= ops <= 10^4"
},

{
  id: 935, title: "Last Stone Weight", difficulty: "Easy", topic: "Heap", companies: ["Amazon"], description: "Smash stones.", example: "stones", constraints: "1 <= n <= 30"
},

{
  id: 936, title: "Last Stone Weight II", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Minimum remaining weight.", example: "stones", constraints: "1 <= n <= 30"
},

{
  id: 937, title: "Maximum Subsequence Score", difficulty: "Medium", topic: "Heap", companies: ["Google"], description: "Max score selection.", example: "nums1,nums2", constraints: "1 <= n <= 10^5"
},

{
  id: 938, title: "Hire K Workers", difficulty: "Medium", topic: "Heap", companies: ["Amazon"], description: "Minimum hiring cost.", example: "costs,k", constraints: "1 <= n <= 10^5"
},

{
  id: 939, title: "Total Cost Hire Workers", difficulty: "Medium", topic: "Heap", companies: ["Meta"], description: "Total hiring cost.", example: "costs,k", constraints: "1 <= n <= 10^5"
},

{
  id: 940, title: "Meeting Rooms III", difficulty: "Hard", topic: "Heap", companies: ["Google"], description: "Most booked room.", example: "meetings", constraints: "1 <= n <= 100"
},

{
  id: 941, title: "Implement Queue using Stacks", difficulty: "Easy", topic: "Stack", companies: ["Amazon"], description: "Queue operations.", example: "push,pop", constraints: "1 <= ops <= 100"
},

{
  id: 942, title: "Implement Stack using Queues", difficulty: "Easy", topic: "Stack", companies: ["Meta"], description: "Stack operations.", example: "push,pop", constraints: "1 <= ops <= 100"
},

{
  id: 943, title: "Next Greater Element I", difficulty: "Easy", topic: "Stack", companies: ["Google"], description: "Next greater value.", example: "nums1,nums2", constraints: "1 <= n <= 1000"
},

{
  id: 944, title: "Next Greater Element II", difficulty: "Medium", topic: "Stack", companies: ["Amazon"], description: "Circular next greater.", example: "nums", constraints: "1 <= n <= 10^4"
},

{
  id: 945, title: "Daily Temperatures II", difficulty: "Medium", topic: "Stack", companies: ["Meta"], description: "Warmer future days.", example: "temperatures", constraints: "1 <= n <= 10^5"
},

{
  id: 946, title: "Remove All Adjacent Duplicates", difficulty: "Easy", topic: "Stack", companies: ["Google"], description: "Delete duplicates.", example: "abbaca", constraints: "1 <= n <= 10^5"
},

{
  id: 947, title: "Asteroid Collision II", difficulty: "Medium", topic: "Stack", companies: ["Amazon"], description: "Simulate collisions.", example: "asteroids", constraints: "2 <= n <= 10^4"
},

{
  id: 948, title: "Validate Stack Sequences", difficulty: "Medium", topic: "Stack", companies: ["Meta"], description: "Check sequences.", example: "pushed,popped", constraints: "1 <= n <= 1000"
},

{
  id: 949, title: "Maximum Frequency Stack", difficulty: "Hard", topic: "Stack", companies: ["Google"], description: "Pop most frequent.", example: "push,pop", constraints: "1 <= ops <= 2*10^4"
},

{
  id: 950, title: "Design Stack Increment Operation", difficulty: "Medium", topic: "Stack", companies: ["Amazon"], description: "Custom stack.", example: "push,pop,increment", constraints: "1 <= ops <= 1000"
},{
  id: 951, title: "Minimum Add Parentheses Valid", difficulty: "Medium", topic: "Stack", companies: ["Google"], description: "Minimum additions needed.", example: "())", constraints: "1 <= n <= 1000"
},

{
  id: 952, title: "Minimum Remove Valid Parentheses", difficulty: "Medium", topic: "Stack", companies: ["Amazon"], description: "Remove invalid brackets.", example: "lee(t(c)o)de)", constraints: "1 <= n <= 10^5"
},

{
  id: 953, title: "Longest Valid Parentheses", difficulty: "Hard", topic: "Stack", companies: ["Meta"], description: "Longest valid substring.", example: "(()", constraints: "1 <= n <= 3*10^4"
},

{
  id: 954, title: "Trapping Rain Water", difficulty: "Hard", topic: "Stack", companies: ["Google"], description: "Calculate trapped water.", example: "height", constraints: "1 <= n <= 2*10^4"
},

{
  id: 955, title: "Largest Rectangle Histogram", difficulty: "Hard", topic: "Stack", companies: ["Amazon"], description: "Maximum rectangle area.", example: "heights", constraints: "1 <= n <= 10^5"
},

{
  id: 956, title: "Maximal Rectangle", difficulty: "Hard", topic: "Stack", companies: ["Meta"], description: "Largest rectangle in matrix.", example: "matrix", constraints: "1 <= m,n <= 200"
},

{
  id: 957, title: "Sliding Window Maximum", difficulty: "Hard", topic: "Deque", companies: ["Google"], description: "Maximum in each window.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 958, title: "Shortest Subarray K", difficulty: "Hard", topic: "Deque", companies: ["Amazon"], description: "Shortest sum at least K.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 959, title: "Constrained Subsequence Sum", difficulty: "Hard", topic: "Deque", companies: ["Meta"], description: "Maximum constrained sum.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 960, title: "Jump Game VI", difficulty: "Medium", topic: "Deque", companies: ["Google"], description: "Maximum reachable score.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 961, title: "Design Hit Counter", difficulty: "Medium", topic: "Queue", companies: ["Amazon"], description: "Count recent hits.", example: "hit(),getHits()", constraints: "1 <= ops <= 10^5"
},

{
  id: 962, title: "Moving Average Data Stream", difficulty: "Easy", topic: "Queue", companies: ["Meta"], description: "Moving average stream.", example: "next()", constraints: "1 <= ops <= 10^4"
},

{
  id: 963, title: "Dota2 Senate", difficulty: "Medium", topic: "Queue", companies: ["Google"], description: "Predict winning party.", example: "RDD", constraints: "1 <= n <= 10^4"
},

{
  id: 964, title: "Reveal Cards Increasing", difficulty: "Medium", topic: "Queue", companies: ["Amazon"], description: "Reveal order.", example: "deck", constraints: "1 <= n <= 1000"
},

{
  id: 965, title: "Number Recent Calls", difficulty: "Easy", topic: "Queue", companies: ["Meta"], description: "Recent request counter.", example: "ping()", constraints: "1 <= calls <= 10^4"
},

{
  id: 966, title: "Find Peak Element", difficulty: "Medium", topic: "Binary Search", companies: ["Google"], description: "Find peak index.", example: "nums", constraints: "1 <= n <= 1000"
},

{
  id: 967, title: "Search Rotated Array", difficulty: "Medium", topic: "Binary Search", companies: ["Amazon"], description: "Search rotated array.", example: "nums,target", constraints: "1 <= n <= 5000"
},

{
  id: 968, title: "Search Rotated Array II", difficulty: "Medium", topic: "Binary Search", companies: ["Meta"], description: "Search with duplicates.", example: "nums,target", constraints: "1 <= n <= 5000"
},

{
  id: 969, title: "Find Minimum Rotated Array", difficulty: "Medium", topic: "Binary Search", companies: ["Google"], description: "Minimum element.", example: "nums", constraints: "1 <= n <= 5000"
},

{
  id: 970, title: "Find Minimum Rotated Array II", difficulty: "Hard", topic: "Binary Search", companies: ["Amazon"], description: "Minimum with duplicates.", example: "nums", constraints: "1 <= n <= 5000"
},

{
  id: 971, title: "Capacity Ship Packages", difficulty: "Medium", topic: "Binary Search", companies: ["Meta"], description: "Minimum ship capacity.", example: "weights,days", constraints: "1 <= n <= 5*10^4"
},

{
  id: 972, title: "Split Array Largest Sum", difficulty: "Hard", topic: "Binary Search", companies: ["Google"], description: "Minimize largest subarray.", example: "nums,k", constraints: "1 <= n <= 1000"
},

{
  id: 973, title: "Koko Eating Bananas", difficulty: "Medium", topic: "Binary Search", companies: ["Amazon"], description: "Minimum eating speed.", example: "piles,h", constraints: "1 <= n <= 10^4"
},

{
  id: 974, title: "Magnetic Force Balls", difficulty: "Medium", topic: "Binary Search", companies: ["Meta"], description: "Maximum minimum distance.", example: "position,m", constraints: "2 <= n <= 10^5"
},

{
  id: 975, title: "Median Two Sorted Arrays II", difficulty: "Hard", topic: "Binary Search", companies: ["Google"], description: "Median of arrays.", example: "nums1,nums2", constraints: "1 <= m+n <= 2000"
},

{
  id: 976, title: "Alien Dictionary", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Find character order.", example: "words", constraints: "1 <= words <= 100"
},

{
  id: 977, title: "Course Schedule", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Detect cycle.", example: "numCourses", constraints: "1 <= n <= 2000"
},

{
  id: 978, title: "Course Schedule II", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Find course order.", example: "numCourses", constraints: "1 <= n <= 2000"
},

{
  id: 979, title: "Cheapest Flights K Stops", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Cheapest route.", example: "flights", constraints: "1 <= n <= 100"
},

{
  id: 980, title: "Reconstruct Itinerary", difficulty: "Hard", topic: "Graph", companies: ["Meta"], description: "Lexicographical itinerary.", example: "tickets", constraints: "1 <= tickets <= 300"
},

{
  id: 981, title: "Pacific Atlantic Water Flow", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Reach both oceans.", example: "heights", constraints: "1 <= m,n <= 200"
},

{
  id: 982, title: "Surrounded Regions", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Capture surrounded cells.", example: "board", constraints: "1 <= m,n <= 200"
},

{
  id: 983, title: "Number Closed Islands", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Count closed islands.", example: "grid", constraints: "1 <= m,n <= 100"
},

{
  id: 984, title: "Max Area Island", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Largest island area.", example: "grid", constraints: "1 <= m,n <= 50"
},

{
  id: 985, title: "Making Large Island", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Largest possible island.", example: "grid", constraints: "1 <= n <= 500"
},

{
  id: 986, title: "Accounts Merge", difficulty: "Medium", topic: "Union Find", companies: ["Meta"], description: "Merge accounts.", example: "accounts", constraints: "1 <= n <= 1000"
},

{
  id: 987, title: "Number Provinces", difficulty: "Medium", topic: "Union Find", companies: ["Google"], description: "Count provinces.", example: "isConnected", constraints: "1 <= n <= 200"
},

{
  id: 988, title: "Redundant Connection II", difficulty: "Hard", topic: "Union Find", companies: ["Amazon"], description: "Remove extra directed edge.", example: "edges", constraints: "3 <= n <= 1000"
},

{
  id: 989, title: "Sentence Similarity II", difficulty: "Medium", topic: "Union Find", companies: ["Meta"], description: "Check sentence similarity.", example: "words1,words2", constraints: "1 <= n <= 1000"
},

{
  id: 990, title: "Evaluate Division", difficulty: "Medium", topic: "Union Find", companies: ["Google"], description: "Evaluate equations.", example: "equations", constraints: "1 <= n <= 20"
},

{
  id: 991, title: "Regions Cut By Slashes", difficulty: "Medium", topic: "Union Find", companies: ["Amazon"], description: "Count regions.", example: "grid", constraints: "1 <= n <= 30"
},

{
  id: 992, title: "Most Stones Removed", difficulty: "Medium", topic: "Union Find", companies: ["Meta"], description: "Remove stones.", example: "stones", constraints: "1 <= n <= 1000"
},

{
  id: 993, title: "Swim Rising Water", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Minimum time path.", example: "grid", constraints: "2 <= n <= 50"
},

{
  id: 994, title: "Minimum Cost Connect Cities", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Connect all cities.", example: "connections", constraints: "1 <= n <= 10^4"
},

{
  id: 995, title: "Bus Routes", difficulty: "Hard", topic: "Graph", companies: ["Meta"], description: "Minimum buses needed.", example: "routes", constraints: "1 <= routes <= 500"
},

{
  id: 996, title: "Open The Lock", difficulty: "Medium", topic: "BFS", companies: ["Google"], description: "Open combination lock.", example: "deadends,target", constraints: "1 <= n <= 500"
},

{
  id: 997, title: "Snakes and Ladders", difficulty: "Medium", topic: "BFS", companies: ["Amazon"], description: "Minimum dice throws.", example: "board", constraints: "2 <= n <= 20"
},

{
  id: 998, title: "Race Car", difficulty: "Hard", topic: "BFS", companies: ["Meta"], description: "Reach target position.", example: "target", constraints: "1 <= target <= 10^4"
},

{
  id: 999, title: "Minimum Genetic Mutation", difficulty: "Medium", topic: "BFS", companies: ["Google"], description: "Minimum mutations.", example: "start,end,bank", constraints: "1 <= bank <= 10"
},

{
  id: 1000, title: "Word Search", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Find word in grid.", example: "board,word", constraints: "1 <= m,n <= 6"
},{
  id: 1001, title: "Number of Islands", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Count islands in grid.", example: "grid", constraints: "1 <= m,n <= 300"
},

{
  id: 1002, title: "Island Perimeter", difficulty: "Easy", topic: "Graph", companies: ["Amazon"], description: "Find island perimeter.", example: "grid", constraints: "1 <= m,n <= 100"
},

{
  id: 1003, title: "Flood Fill", difficulty: "Easy", topic: "Graph", companies: ["Meta"], description: "Fill connected cells.", example: "image,sr,sc,color", constraints: "1 <= m,n <= 50"
},

{
  id: 1004, title: "Max Area of Island", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Largest island area.", example: "grid", constraints: "1 <= m,n <= 50"
},

{
  id: 1005, title: "Number of Enclaves", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Count enclosed lands.", example: "grid", constraints: "1 <= m,n <= 500"
},

{
  id: 1006, title: "Keys and Rooms", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Visit all rooms.", example: "rooms", constraints: "1 <= n <= 1000"
},

{
  id: 1007, title: "Find Center of Star Graph", difficulty: "Easy", topic: "Graph", companies: ["Google"], description: "Find center node.", example: "edges", constraints: "3 <= n <= 10^5"
},

{
  id: 1008, title: "All Paths Source Target", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "List all paths.", example: "graph", constraints: "2 <= n <= 15"
},

{
  id: 1009, title: "Find Judge", difficulty: "Easy", topic: "Graph", companies: ["Meta"], description: "Find town judge.", example: "n,trust", constraints: "1 <= n <= 1000"
},

{
  id: 1010, title: "Possible Bipartition", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Check bipartite graph.", example: "n,dislikes", constraints: "1 <= n <= 2000"
},

{
  id: 1011, title: "Binary Tree Paths", difficulty: "Easy", topic: "Tree", companies: ["Amazon"], description: "Root to leaf paths.", example: "root", constraints: "1 <= nodes <= 100"
},

{
  id: 1012, title: "Balanced Binary Tree", difficulty: "Easy", topic: "Tree", companies: ["Meta"], description: "Check balanced tree.", example: "root", constraints: "0 <= nodes <= 5000"
},

{
  id: 1013, title: "Invert Binary Tree", difficulty: "Easy", topic: "Tree", companies: ["Google"], description: "Invert tree nodes.", example: "root", constraints: "0 <= nodes <= 100"
},

{
  id: 1014, title: "Path Sum", difficulty: "Easy", topic: "Tree", companies: ["Amazon"], description: "Check path sum.", example: "root,targetSum", constraints: "0 <= nodes <= 5000"
},

{
  id: 1015, title: "Path Sum II", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Find all paths.", example: "root,targetSum", constraints: "0 <= nodes <= 5000"
},

{
  id: 1016, title: "Right Side View", difficulty: "Medium", topic: "Tree", companies: ["Google"], description: "Visible nodes from right.", example: "root", constraints: "0 <= nodes <= 100"
},

{
  id: 1017, title: "Bottom Left Tree Value", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Find bottom-left value.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 1018, title: "Binary Tree Tilt", difficulty: "Easy", topic: "Tree", companies: ["Meta"], description: "Calculate tilt.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 1019, title: "Same Tree", difficulty: "Easy", topic: "Tree", companies: ["Google"], description: "Compare two trees.", example: "p,q", constraints: "0 <= nodes <= 100"
},

{
  id: 1020, title: "Subtree of Another Tree", difficulty: "Easy", topic: "Tree", companies: ["Amazon"], description: "Check subtree.", example: "root,subRoot", constraints: "1 <= nodes <= 2000"
},

{
  id: 1021, title: "Linked List Cycle", difficulty: "Easy", topic: "Linked List", companies: ["Meta"], description: "Detect cycle.", example: "head", constraints: "0 <= nodes <= 10^4"
},

{
  id: 1022, title: "Linked List Cycle II", difficulty: "Medium", topic: "Linked List", companies: ["Google", "Amazon", "Microsoft"], description: "Given the head of a linked list, return the node where the cycle begins. If there is no cycle, return null.", example: "Input: head = [3,2,0,-4], pos = 1\nOutput: tail connects to node index 1", constraints: "0 <= Number of nodes <= 10^4", sampleInput: "3 2 0 -4", expectedOutput: "2", hint: "When slow and fast meet, reset slow to head. Advance both slow and fast 1 step at a time until they meet.", solution: "Mathematical proof shows distance from head to cycle start equals distance from intersection point to cycle start."
},

{
  id: 1023, title: "Middle of Linked List", difficulty: "Easy", topic: "Linked List", companies: ["Amazon", "Meta", "Google"], description: "Given the head of a singly linked list, return the middle node of the linked list.", example: "Input: head = [1,2,3,4,5,6]\nOutput: [4,5,6]", constraints: "1 <= Number of nodes <= 100", sampleInput: "1 2 3 4 5 6", expectedOutput: "4", hint: "Use two pointers: slow advances 1 step, fast advances 2 steps.", solution: "When fast or fast.next reaches null, slow is at the middle node."
},

{
  id: 1024, title: "Remove Nth Node End", difficulty: "Medium", topic: "Linked List", companies: ["Meta"], description: "Delete nth from end.", example: "head,n", constraints: "1 <= nodes <= 30"
},

{
  id: 1025, title: "Palindrome Linked List", difficulty: "Easy", topic: "Linked List", companies: ["Google"], description: "Check palindrome.", example: "head", constraints: "1 <= nodes <= 10^5"
},

{
  id: 1026, title: "Odd Even Linked List", difficulty: "Medium", topic: "Linked List", companies: ["Amazon"], description: "Group odd/even nodes.", example: "head", constraints: "0 <= nodes <= 10^4"
},

{
  id: 1027, title: "Reverse Linked List", difficulty: "Easy", topic: "Linked List", companies: ["Meta"], description: "Reverse linked list.", example: "head", constraints: "0 <= nodes <= 5000"
},

{
  id: 1028, title: "Merge Two Sorted Lists", difficulty: "Easy", topic: "Linked List", companies: ["Google"], description: "Merge sorted lists.", example: "list1,list2", constraints: "0 <= nodes <= 50"
},

{
  id: 1029, title: "Add Two Numbers", difficulty: "Medium", topic: "Linked List", companies: ["Amazon"], description: "Add linked numbers.", example: "l1,l2", constraints: "1 <= nodes <= 100"
},

{
  id: 1030, title: "Intersection of Linked Lists", difficulty: "Easy", topic: "Linked List", companies: ["Meta"], description: "Find intersection node.", example: "headA,headB", constraints: "1 <= nodes <= 3*10^4"
},

{
  id: 1031, title: "Search Insert Position", difficulty: "Easy", topic: "Binary Search", companies: ["Google"], description: "Find insert index.", example: "nums,target", constraints: "1 <= n <= 10^4"
},

{
  id: 1032, title: "Guess Number Higher Lower", difficulty: "Easy", topic: "Binary Search", companies: ["Amazon"], description: "Guess hidden number.", example: "n", constraints: "1 <= n <= 2^31-1"
},

{
  id: 1033, title: "First Bad Version", difficulty: "Easy", topic: "Binary Search", companies: ["Meta"], description: "Find first bad version.", example: "n", constraints: "1 <= n <= 2^31-1"
},

{
  id: 1034, title: "Arranging Coins", difficulty: "Easy", topic: "Binary Search", companies: ["Google"], description: "Complete rows count.", example: "n", constraints: "0 <= n <= 2^31-1"
},

{
  id: 1035, title: "Sqrt(x)", difficulty: "Easy", topic: "Binary Search", companies: ["Amazon"], description: "Integer square root.", example: "x", constraints: "0 <= x <= 2^31-1"
},

{
  id: 1036, title: "Valid Perfect Square", difficulty: "Easy", topic: "Binary Search", companies: ["Meta"], description: "Check perfect square.", example: "num", constraints: "1 <= num <= 2^31-1"
},

{
  id: 1037, title: "Search 2D Matrix", difficulty: "Medium", topic: "Binary Search", companies: ["Google"], description: "Search matrix.", example: "matrix,target", constraints: "1 <= m,n <= 100"
},

{
  id: 1038, title: "Search 2D Matrix II", difficulty: "Medium", topic: "Binary Search", companies: ["Amazon"], description: "Search sorted matrix.", example: "matrix,target", constraints: "1 <= m,n <= 300"
},

{
  id: 1039, title: "Single Element Sorted Array", difficulty: "Medium", topic: "Binary Search", companies: ["Meta"], description: "Find unique element.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 1040, title: "Find K Closest Elements", difficulty: "Medium", topic: "Binary Search", companies: ["Google"], description: "Closest k elements.", example: "arr,k,x", constraints: "1 <= n <= 10^4"
},

{
  id: 1041, title: "Min Cost Climbing Stairs", difficulty: "Easy", topic: "DP", companies: ["Amazon"], description: "Minimum climbing cost.", example: "cost", constraints: "2 <= n <= 1000"
},

{
  id: 1042, title: "Unique Paths", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Count grid paths.", example: "m,n", constraints: "1 <= m,n <= 100"
},

{
  id: 1043, title: "Unique Paths II", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Paths with obstacles.", example: "grid", constraints: "1 <= m,n <= 100"
},

{
  id: 1044, title: "Minimum Path Sum", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Minimum grid path sum.", example: "grid", constraints: "1 <= m,n <= 200"
},

{
  id: 1045, title: "Triangle", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Minimum triangle path.", example: "triangle", constraints: "1 <= rows <= 200"
},

{
  id: 1046, title: "Longest Common Subsequence", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "LCS length.", example: "text1,text2", constraints: "1 <= n <= 1000"
},

{
  id: 1047, title: "Edit Distance", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Minimum operations.", example: "word1,word2", constraints: "0 <= n <= 500"
},

{
  id: 1048, title: "Distinct Subsequences", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Count subsequences.", example: "s,t", constraints: "1 <= n <= 1000"
},

{
  id: 1049, title: "Word Break", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "String segmentation.", example: "s,wordDict", constraints: "1 <= n <= 300"
},

{
  id: 1050, title: "Word Break II", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "All segmentations.", example: "s,wordDict", constraints: "1 <= n <= 20"
},{
  id: 1051, title: "Combination Sum III", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Find valid combinations.", example: "k,n", constraints: "1 <= k <= 9"
},

{
  id: 1052, title: "Letter Tile Possibilities", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Count tile sequences.", example: "tiles", constraints: "1 <= n <= 7"
},

{
  id: 1053, title: "Beautiful Arrangement", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Count arrangements.", example: "n", constraints: "1 <= n <= 15"
},

{
  id: 1054, title: "Combination Iterator", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Generate combinations.", example: "characters,length", constraints: "1 <= n <= 15"
},

{
  id: 1055, title: "Split String Descending", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Split descending values.", example: "s", constraints: "1 <= n <= 20"
},

{
  id: 1056, title: "Unique Paths III", difficulty: "Hard", topic: "Backtracking", companies: ["Meta"], description: "Visit every cell once.", example: "grid", constraints: "1 <= m,n <= 20"
},

{
  id: 1057, title: "Matchsticks to Square", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Form square.", example: "matchsticks", constraints: "1 <= n <= 15"
},

{
  id: 1058, title: "Partition K Equal Sum Subsets", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Partition into k subsets.", example: "nums,k", constraints: "1 <= n <= 16"
},

{
  id: 1059, title: "Fair Distribution Cookies", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Minimize unfairness.", example: "cookies,k", constraints: "2 <= n <= 8"
},

{
  id: 1060, title: "Sudoku Validator", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Validate Sudoku.", example: "board", constraints: "9x9 board"
},

{
  id: 1061, title: "Minimum Window Subsequence", difficulty: "Hard", topic: "String", companies: ["Amazon"], description: "Minimum matching window.", example: "s,t", constraints: "1 <= n <= 2*10^4"
},

{
  id: 1062, title: "Group Shifted Strings", difficulty: "Medium", topic: "String", companies: ["Meta"], description: "Group shifted patterns.", example: "strings", constraints: "1 <= n <= 200"
},

{
  id: 1063, title: "Longest Happy Prefix", difficulty: "Hard", topic: "String", companies: ["Google"], description: "Longest prefix-suffix.", example: "s", constraints: "1 <= n <= 10^5"
},

{
  id: 1064, title: "String Compression", difficulty: "Medium", topic: "String", companies: ["Amazon"], description: "Compress characters.", example: "chars", constraints: "1 <= n <= 2000"
},

{
  id: 1065, title: "Decode Ways III", difficulty: "Hard", topic: "String", companies: ["Meta"], description: "Advanced decoding.", example: "s", constraints: "1 <= n <= 10^5"
},

{
  id: 1066, title: "Shortest Word Distance", difficulty: "Easy", topic: "String", companies: ["Google"], description: "Closest word positions.", example: "words", constraints: "1 <= n <= 10^4"
},

{
  id: 1067, title: "Shortest Word Distance II", difficulty: "Medium", topic: "String", companies: ["Amazon"], description: "Repeated queries.", example: "wordsDict", constraints: "1 <= n <= 10^4"
},

{
  id: 1068, title: "Shortest Word Distance III", difficulty: "Medium", topic: "String", companies: ["Meta"], description: "Same word allowed.", example: "words", constraints: "1 <= n <= 10^4"
},

{
  id: 1069, title: "Sentence Screen Fitting", difficulty: "Medium", topic: "String", companies: ["Google"], description: "Fit sentence on screen.", example: "sentence,rows,cols", constraints: "1 <= rows <= 2*10^4"
},

{
  id: 1070, title: "Rearrange Spaces Between Words", difficulty: "Easy", topic: "String", companies: ["Amazon"], description: "Redistribute spaces.", example: "text", constraints: "1 <= n <= 100"
},

{
  id: 1071, title: "Maximum Depth Parentheses", difficulty: "Easy", topic: "Stack", companies: ["Meta"], description: "Find nesting depth.", example: "(1+(2*3)+((8)/4))+1", constraints: "1 <= n <= 100"
},

{
  id: 1072, title: "Crawler Log Folder", difficulty: "Easy", topic: "Stack", companies: ["Google"], description: "Track folder depth.", example: "logs", constraints: "1 <= n <= 10^3"
},

{
  id: 1073, title: "Remove Outermost Parentheses", difficulty: "Easy", topic: "Stack", companies: ["Amazon"], description: "Remove outer layers.", example: "(()())(())", constraints: "1 <= n <= 10^5"
},

{
  id: 1074, title: "Build Array With Stack Ops", difficulty: "Medium", topic: "Stack", companies: ["Meta"], description: "Generate operations.", example: "target,n", constraints: "1 <= n <= 100"
},

{
  id: 1075, title: "Simplify Path", difficulty: "Medium", topic: "Stack", companies: ["Google"], description: "Canonical file path.", example: "/home//foo/", constraints: "1 <= n <= 3000"
},

{
  id: 1076, title: "Exclusive Time Functions", difficulty: "Medium", topic: "Stack", companies: ["Amazon"], description: "Function execution time.", example: "logs", constraints: "1 <= n <= 500"
},

{
  id: 1077, title: "Remove Stars String", difficulty: "Medium", topic: "Stack", companies: ["Meta"], description: "Process star deletions.", example: "leet**cod*e", constraints: "1 <= n <= 10^5"
},

{
  id: 1078, title: "Final Prices Discount", difficulty: "Easy", topic: "Monotonic Stack", companies: ["Google"], description: "Apply discounts.", example: "prices", constraints: "1 <= n <= 500"
},

{
  id: 1079, title: "Stock Span Problem", difficulty: "Medium", topic: "Monotonic Stack", companies: ["Amazon"], description: "Calculate stock span.", example: "prices", constraints: "1 <= n <= 10^4"
},

{
  id: 1080, title: "Online Stock Span", difficulty: "Medium", topic: "Monotonic Stack", companies: ["Meta"], description: "Stream stock spans.", example: "next(price)", constraints: "1 <= calls <= 10^4"
},

{
  id: 1081, title: "Find Pivot Index", difficulty: "Easy", topic: "Prefix Sum", companies: ["Google"], description: "Balanced index.", example: "nums", constraints: "1 <= n <= 10^4"
},

{
  id: 1082, title: "Running Sum Array", difficulty: "Easy", topic: "Prefix Sum", companies: ["Amazon"], description: "Running totals.", example: "nums", constraints: "1 <= n <= 1000"
},

{
  id: 1083, title: "Range Sum Query Immutable", difficulty: "Easy", topic: "Prefix Sum", companies: ["Meta"], description: "Immutable range sum.", example: "NumArray", constraints: "1 <= n <= 10^4"
},

{
  id: 1084, title: "Subarray Sum Equals K", difficulty: "Medium", topic: "Prefix Sum", companies: ["Google"], description: "Count subarrays.", example: "nums,k", constraints: "1 <= n <= 2*10^4"
},

{
  id: 1085, title: "Binary Subarrays Sum", difficulty: "Medium", topic: "Prefix Sum", companies: ["Amazon"], description: "Count binary subarrays.", example: "nums,goal", constraints: "1 <= n <= 3*10^4"
},

{
  id: 1086, title: "Contiguous Array", difficulty: "Medium", topic: "Prefix Sum", companies: ["Meta"], description: "Equal zeros and ones.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 1087, title: "Maximum Average Subarray I", difficulty: "Easy", topic: "Sliding Window", companies: ["Google"], description: "Maximum average.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 1088, title: "Diet Plan Performance", difficulty: "Easy", topic: "Sliding Window", companies: ["Amazon"], description: "Calculate score.", example: "calories,k", constraints: "1 <= n <= 10^5"
},

{
  id: 1089, title: "Grumpy Bookstore Owner", difficulty: "Medium", topic: "Sliding Window", companies: ["Meta"], description: "Maximize satisfaction.", example: "customers,grumpy", constraints: "1 <= n <= 2*10^4"
},

{
  id: 1090, title: "Maximum Points Cards", difficulty: "Medium", topic: "Sliding Window", companies: ["Google"], description: "Pick cards optimally.", example: "cardPoints,k", constraints: "1 <= n <= 10^5"
},

{
  id: 1091, title: "Longest Ones III", difficulty: "Medium", topic: "Sliding Window", companies: ["Amazon"], description: "Longest ones after flips.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 1092, title: "Permutation in String", difficulty: "Medium", topic: "Sliding Window", companies: ["Meta"], description: "Check permutation.", example: "s1,s2", constraints: "1 <= n <= 10^4"
},

{
  id: 1093, title: "Maximum Vowels Substring", difficulty: "Medium", topic: "Sliding Window", companies: ["Google"], description: "Most vowels in window.", example: "s,k", constraints: "1 <= n <= 10^5"
},

{
  id: 1094, title: "Longest Subarray After Deleting One", difficulty: "Medium", topic: "Sliding Window", companies: ["Amazon"], description: "Delete one element.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 1095, title: "Defuse the Bomb", difficulty: "Easy", topic: "Sliding Window", companies: ["Meta"], description: "Circular window sum.", example: "code,k", constraints: "1 <= n <= 100"
},

{
  id: 1096, title: "Minimum Size Subarray Sum II", difficulty: "Medium", topic: "Sliding Window", companies: ["Google"], description: "Smallest valid window.", example: "target,nums", constraints: "1 <= n <= 10^5"
},

{
  id: 1097, title: "Maximum Sum Circular Subarray", difficulty: "Medium", topic: "Array", companies: ["Amazon"], description: "Maximum circular sum.", example: "nums", constraints: "1 <= n <= 3*10^4"
},

{
  id: 1098, title: "Product of Array Except Self", difficulty: "Medium", topic: "Array", companies: ["Meta"], description: "Product except self.", example: "nums", constraints: "2 <= n <= 10^5"
},

{
  id: 1099, title: "Rotate Array", difficulty: "Medium", topic: "Array", companies: ["Google"], description: "Rotate by k steps.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 1100, title: "Spiral Matrix", difficulty: "Medium", topic: "Array", companies: ["Amazon"], description: "Traverse spiral order.", example: "matrix", constraints: "1 <= m,n <= 10^4"
},{
  id: 1101, title: "Set Matrix Zeroes", difficulty: "Medium", topic: "Array", companies: ["Google"], description: "Set row and column to zero.", example: "matrix", constraints: "1 <= m,n <= 200"
},

{
  id: 1102, title: "Game of Life", difficulty: "Medium", topic: "Array", companies: ["Amazon"], description: "Simulate game rules.", example: "board", constraints: "1 <= m,n <= 25"
},

{
  id: 1103, title: "Pascal Triangle", difficulty: "Easy", topic: "Array", companies: ["Meta"], description: "Generate Pascal triangle.", example: "numRows", constraints: "1 <= n <= 30"
},

{
  id: 1104, title: "Pascal Triangle II", difficulty: "Easy", topic: "Array", companies: ["Google"], description: "Return specific row.", example: "rowIndex", constraints: "0 <= n <= 33"
},

{
  id: 1105, title: "Majority Element III", difficulty: "Medium", topic: "Array", companies: ["Amazon"], description: "Find frequent elements.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 1106, title: "Summary Ranges", difficulty: "Easy", topic: "Array", companies: ["Meta"], description: "Summarize ranges.", example: "nums", constraints: "0 <= n <= 20"
},

{
  id: 1107, title: "Missing Ranges", difficulty: "Easy", topic: "Array", companies: ["Google"], description: "Find missing intervals.", example: "nums", constraints: "0 <= n <= 100"
},

{
  id: 1108, title: "Find Duplicate Zeros", difficulty: "Easy", topic: "Array", companies: ["Amazon"], description: "Duplicate zero values.", example: "arr", constraints: "1 <= n <= 10^4"
},

{
  id: 1109, title: "Plus One", difficulty: "Easy", topic: "Array", companies: ["Meta"], description: "Increment number array.", example: "digits", constraints: "1 <= n <= 100"
},

{
  id: 1110, title: "Remove Duplicates Sorted Array", difficulty: "Easy", topic: "Array", companies: ["Google"], description: "Remove duplicates in-place.", example: "nums", constraints: "1 <= n <= 3*10^4"
},

{
  id: 1111, title: "Remove Element", difficulty: "Easy", topic: "Array", companies: ["Amazon"], description: "Remove target value.", example: "nums,val", constraints: "0 <= n <= 100"
},

{
  id: 1112, title: "Can Place Flowers", difficulty: "Easy", topic: "Greedy", companies: ["Meta"], description: "Plant flowers safely.", example: "flowerbed,n", constraints: "1 <= n <= 2*10^4"
},

{
  id: 1113, title: "Increasing Triplet Subsequence", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Find increasing triplet.", example: "nums", constraints: "1 <= n <= 5*10^5"
},

{
  id: 1114, title: "Partition Array Into Three Parts", difficulty: "Easy", topic: "Greedy", companies: ["Amazon"], description: "Equal sum partitions.", example: "arr", constraints: "3 <= n <= 5*10^4"
},

{
  id: 1115, title: "Monotonic Array", difficulty: "Easy", topic: "Greedy", companies: ["Meta"], description: "Check monotonicity.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 1116, title: "Find Difference Arrays", difficulty: "Easy", topic: "Hashing", companies: ["Google"], description: "Find distinct elements.", example: "nums1,nums2", constraints: "1 <= n <= 1000"
},

{
  id: 1117, title: "Intersection Multiple Arrays", difficulty: "Easy", topic: "Hashing", companies: ["Amazon"], description: "Common elements.", example: "nums", constraints: "1 <= n <= 1000"
},

{
  id: 1118, title: "Unique Number Occurrences", difficulty: "Easy", topic: "Hashing", companies: ["Meta"], description: "Check frequencies.", example: "arr", constraints: "1 <= n <= 1000"
},

{
  id: 1119, title: "Find Lucky Integer", difficulty: "Easy", topic: "Hashing", companies: ["Google"], description: "Lucky frequency number.", example: "arr", constraints: "1 <= n <= 500"
},

{
  id: 1120, title: "Maximum Number Balloons", difficulty: "Easy", topic: "Hashing", companies: ["Amazon"], description: "Count balloon words.", example: "text", constraints: "1 <= n <= 10^4"
},

{
  id: 1121, title: "Buddy Strings II", difficulty: "Easy", topic: "String", companies: ["Meta"], description: "Swap to match.", example: "s,goal", constraints: "1 <= n <= 2*10^4"
},

{
  id: 1122, title: "Reverse Words String", difficulty: "Medium", topic: "String", companies: ["Google"], description: "Reverse word order.", example: "the sky is blue", constraints: "1 <= n <= 10^4"
},

{
  id: 1123, title: "Reverse Words III", difficulty: "Easy", topic: "String", companies: ["Amazon"], description: "Reverse each word.", example: "Let's code", constraints: "1 <= n <= 5*10^4"
},

{
  id: 1124, title: "Detect Capital", difficulty: "Easy", topic: "String", companies: ["Meta"], description: "Validate capitalization.", example: "USA", constraints: "1 <= n <= 100"
},

{
  id: 1125, title: "Goat Latin", difficulty: "Easy", topic: "String", companies: ["Google"], description: "Convert to Goat Latin.", example: "I speak Goat Latin", constraints: "1 <= n <= 150"
},

{
  id: 1126, title: "Count Segments", difficulty: "Easy", topic: "String", companies: ["Amazon"], description: "Count words.", example: "Hello world", constraints: "0 <= n <= 300"
},

{
  id: 1127, title: "Longest Common Prefix II", difficulty: "Easy", topic: "String", companies: ["Meta"], description: "Find common prefix.", example: "strs", constraints: "1 <= n <= 200"
},

{
  id: 1128, title: "Valid Palindrome", difficulty: "Easy", topic: "String", companies: ["Google"], description: "Check palindrome string.", example: "A man a plan", constraints: "1 <= n <= 2*10^5"
},

{
  id: 1129, title: "Valid Palindrome II", difficulty: "Easy", topic: "String", companies: ["Amazon"], description: "Delete one char allowed.", example: "abca", constraints: "1 <= n <= 10^5"
},

{
  id: 1130, title: "Isomorphic Strings", difficulty: "Easy", topic: "String", companies: ["Meta"], description: "Check isomorphism.", example: "egg,add", constraints: "1 <= n <= 5*10^4"
},

{
  id: 1131, title: "Happy Number II", difficulty: "Easy", topic: "Math", companies: ["Google"], description: "Detect happy number.", example: "19", constraints: "1 <= n <= 2^31-1"
},

{
  id: 1132, title: "Power of Three", difficulty: "Easy", topic: "Math", companies: ["Amazon"], description: "Check power of 3.", example: "27", constraints: "-2^31 <= n <= 2^31-1"
},

{
  id: 1133, title: "Power of Four II", difficulty: "Easy", topic: "Math", companies: ["Meta"], description: "Check power of 4.", example: "16", constraints: "-2^31 <= n <= 2^31-1"
},

{
  id: 1134, title: "Nth Digit", difficulty: "Medium", topic: "Math", companies: ["Google"], description: "Find nth digit.", example: "11", constraints: "1 <= n <= 2^31-1"
},

{
  id: 1135, title: "Count Odd Numbers Interval", difficulty: "Easy", topic: "Math", companies: ["Amazon"], description: "Count odd values.", example: "low,high", constraints: "0 <= low <= high <= 10^9"
},

{
  id: 1136, title: "Self Dividing Numbers", difficulty: "Easy", topic: "Math", companies: ["Meta"], description: "Find self-dividing numbers.", example: "left,right", constraints: "1 <= right <= 10^4"
},

{
  id: 1137, title: "Perfect Number", difficulty: "Easy", topic: "Math", companies: ["Google"], description: "Check perfect number.", example: "28", constraints: "1 <= n <= 10^8"
},

{
  id: 1138, title: "Armstrong Number", difficulty: "Easy", topic: "Math", companies: ["Amazon"], description: "Check Armstrong number.", example: "153", constraints: "1 <= n <= 10^8"
},

{
  id: 1139, title: "Excel Column Number", difficulty: "Easy", topic: "Math", companies: ["Meta"], description: "Convert title to number.", example: "AB", constraints: "1 <= n <= 7"
},

{
  id: 1140, title: "Excel Column Title", difficulty: "Easy", topic: "Math", companies: ["Google"], description: "Convert number to title.", example: "28", constraints: "1 <= n <= 2^31-1"
},

{
  id: 1141, title: "Binary Gap", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Amazon"], description: "Largest binary distance.", example: "22", constraints: "1 <= n <= 10^9"
},

{
  id: 1142, title: "Alternating Bits", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Meta"], description: "Check alternating bits.", example: "5", constraints: "1 <= n <= 2^31-1"
},

{
  id: 1143, title: "Complement Base 10 Integer", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Google"], description: "Find complement.", example: "5", constraints: "0 <= n < 10^9"
},

{
  id: 1144, title: "Hamming Distance", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Amazon"], description: "Bit differences count.", example: "x,y", constraints: "0 <= x,y <= 2^31-1"
},

{
  id: 1145, title: "Binary Number Alternating Bits", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Meta"], description: "Validate bits.", example: "10", constraints: "1 <= n <= 2^31-1"
},

{
  id: 1146, title: "Number Complement", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Google"], description: "Find complement value.", example: "5", constraints: "1 <= n < 2^31"
},

{
  id: 1147, title: "Counting Bits II", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Amazon"], description: "Count bits array.", example: "n", constraints: "0 <= n <= 10^5"
},

{
  id: 1148, title: "Binary Watch", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Meta"], description: "Generate watch times.", example: "turnedOn", constraints: "0 <= n <= 10"
},

{
  id: 1149, title: "Prime Number Set Bits", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Google"], description: "Prime bit counts.", example: "left,right", constraints: "1 <= right <= 10^6"
},

{
  id: 1150, title: "Single Number III", difficulty: "Medium", topic: "Bit Manipulation", companies: ["Amazon"], description: "Find two unique numbers.", example: "nums", constraints: "2 <= n <= 3*10^4"
},{
  id: 1151, title: "Minimum Genetic Difference Query", difficulty: "Hard", topic: "Trie", companies: ["Google"], description: "Answer genetic queries.", example: "parents,queries", constraints: "1 <= n <= 10^5"
},

{
  id: 1152, title: "Word Search III", difficulty: "Hard", topic: "Trie", companies: ["Amazon"], description: "Advanced word search.", example: "board,words", constraints: "1 <= words <= 3*10^4"
},

{
  id: 1153, title: "Implement Magic Dictionary", difficulty: "Medium", topic: "Trie", companies: ["Meta"], description: "Search with one modification.", example: "buildDict()", constraints: "1 <= words <= 100"
},

{
  id: 1154, title: "Prefix and Suffix Search", difficulty: "Hard", topic: "Trie", companies: ["Google"], description: "Prefix suffix lookup.", example: "words", constraints: "1 <= words <= 10^4"
},

{
  id: 1155, title: "Longest Word Through Deleting", difficulty: "Medium", topic: "Trie", companies: ["Amazon"], description: "Find longest valid word.", example: "s,dictionary", constraints: "1 <= n <= 1000"
},

{
  id: 1156, title: "Design File System", difficulty: "Medium", topic: "Trie", companies: ["Meta"], description: "Create path system.", example: "createPath()", constraints: "1 <= ops <= 10^4"
},

{
  id: 1157, title: "Map Sum Pairs II", difficulty: "Medium", topic: "Trie", companies: ["Google"], description: "Prefix map sums.", example: "insert,sum", constraints: "1 <= ops <= 10^4"
},

{
  id: 1158, title: "Replace Words II", difficulty: "Medium", topic: "Trie", companies: ["Amazon"], description: "Root word replacement.", example: "dictionary,sentence", constraints: "1 <= n <= 1000"
},

{
  id: 1159, title: "Longest Common Prefix Trie", difficulty: "Easy", topic: "Trie", companies: ["Meta"], description: "Trie prefix search.", example: "strs", constraints: "1 <= n <= 200"
},

{
  id: 1160, title: "Search Suggestions III", difficulty: "Medium", topic: "Trie", companies: ["Google"], description: "Autocomplete results.", example: "products", constraints: "1 <= n <= 1000"
},

{
  id: 1161, title: "BST Iterator", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Iterate BST nodes.", example: "next(),hasNext()", constraints: "1 <= nodes <= 10^5"
},

{
  id: 1162, title: "Convert Sorted Array BST", difficulty: "Easy", topic: "Tree", companies: ["Meta"], description: "Balanced BST creation.", example: "nums", constraints: "1 <= n <= 10^4"
},

{
  id: 1163, title: "Convert Sorted List BST", difficulty: "Medium", topic: "Tree", companies: ["Google"], description: "Linked list to BST.", example: "head", constraints: "1 <= nodes <= 2*10^4"
},

{
  id: 1164, title: "Validate BST", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Check BST validity.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 1165, title: "Kth Smallest BST", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Find kth node.", example: "root,k", constraints: "1 <= nodes <= 10^4"
},

{
  id: 1166, title: "Lowest Common Ancestor BST", difficulty: "Easy", topic: "Tree", companies: ["Google"], description: "Find LCA in BST.", example: "root,p,q", constraints: "2 <= nodes <= 10^5"
},

{
  id: 1167, title: "Delete Node BST", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Delete BST node.", example: "root,key", constraints: "1 <= nodes <= 10^4"
},

{
  id: 1168, title: "Trim BST", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Trim range values.", example: "root,low,high", constraints: "1 <= nodes <= 10^4"
},

{
  id: 1169, title: "Balance BST", difficulty: "Medium", topic: "Tree", companies: ["Google"], description: "Balance tree.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 1170, title: "Recover BST", difficulty: "Hard", topic: "Tree", companies: ["Amazon"], description: "Fix swapped BST.", example: "root", constraints: "2 <= nodes <= 1000"
},

{
  id: 1171, title: "Maximum XOR Pair", difficulty: "Medium", topic: "Bit Manipulation", companies: ["Meta"], description: "Maximum XOR value.", example: "nums", constraints: "1 <= n <= 2*10^5"
},

{
  id: 1172, title: "Bitwise OR Subarrays", difficulty: "Medium", topic: "Bit Manipulation", companies: ["Google"], description: "Distinct OR values.", example: "arr", constraints: "1 <= n <= 5*10^4"
},

{
  id: 1173, title: "Minimum Flips OR Equal", difficulty: "Medium", topic: "Bit Manipulation", companies: ["Amazon"], description: "Minimum bit flips.", example: "a,b,c", constraints: "0 <= values <= 10^9"
},

{
  id: 1174, title: "XOR Queries Subarray", difficulty: "Medium", topic: "Bit Manipulation", companies: ["Meta"], description: "Answer XOR queries.", example: "arr,queries", constraints: "1 <= n <= 3*10^4"
},

{
  id: 1175, title: "Decode XORed Array", difficulty: "Easy", topic: "Bit Manipulation", companies: ["Google"], description: "Recover array.", example: "encoded,first", constraints: "1 <= n <= 10^4"
},

{
  id: 1176, title: "Decode XORed Permutation", difficulty: "Medium", topic: "Bit Manipulation", companies: ["Amazon"], description: "Recover permutation.", example: "encoded", constraints: "3 <= n <= 10^5"
},

{
  id: 1177, title: "Count Triplets XOR", difficulty: "Medium", topic: "Bit Manipulation", companies: ["Meta"], description: "Count XOR triplets.", example: "arr", constraints: "1 <= n <= 300"
},

{
  id: 1178, title: "Maximum XOR Queries", difficulty: "Hard", topic: "Bit Manipulation", companies: ["Google"], description: "Offline XOR queries.", example: "nums,queries", constraints: "1 <= n <= 10^5"
},

{
  id: 1179, title: "Smallest XOR Pair", difficulty: "Medium", topic: "Bit Manipulation", companies: ["Amazon"], description: "Minimum XOR value.", example: "nums", constraints: "2 <= n <= 10^5"
},

{
  id: 1180, title: "Bitwise AND Numbers Range", difficulty: "Medium", topic: "Bit Manipulation", companies: ["Meta"], description: "Range AND result.", example: "left,right", constraints: "0 <= left <= right <= 2^31-1"
},

{
  id: 1181, title: "Design Twitter", difficulty: "Medium", topic: "Design", companies: ["Google"], description: "Mini Twitter system.", example: "postTweet()", constraints: "1 <= ops <= 3*10^4"
},

{
  id: 1182, title: "Design Snake Game", difficulty: "Medium", topic: "Design", companies: ["Amazon"], description: "Snake simulation.", example: "move()", constraints: "1 <= moves <= 10^4"
},

{
  id: 1183, title: "Design Parking System", difficulty: "Easy", topic: "Design", companies: ["Meta"], description: "Parking slots manager.", example: "addCar()", constraints: "1 <= ops <= 1000"
},

{
  id: 1184, title: "Design HashMap", difficulty: "Easy", topic: "Design", companies: ["Google"], description: "Implement HashMap.", example: "put,get,remove", constraints: "1 <= ops <= 10^4"
},

{
  id: 1185, title: "Design HashSet", difficulty: "Easy", topic: "Design", companies: ["Amazon"], description: "Implement HashSet.", example: "add,remove", constraints: "1 <= ops <= 10^4"
},

{
  id: 1186, title: "Design Authentication Manager", difficulty: "Medium", topic: "Design", companies: ["Meta"], description: "Token expiration system.", example: "generate()", constraints: "1 <= ops <= 2000"
},

{
  id: 1187, title: "Design Movie Rental System", difficulty: "Hard", topic: "Design", companies: ["Google"], description: "Movie rental manager.", example: "search(),rent()", constraints: "1 <= ops <= 10^5"
},

{
  id: 1188, title: "Design Food Rating System", difficulty: "Medium", topic: "Design", companies: ["Amazon"], description: "Food ranking system.", example: "changeRating()", constraints: "1 <= foods <= 2*10^4"
},

{
  id: 1189, title: "Design Memory Allocator", difficulty: "Medium", topic: "Design", companies: ["Meta"], description: "Allocate memory blocks.", example: "allocate()", constraints: "1 <= n <= 1000"
},

{
  id: 1190, title: "Design ATM Machine", difficulty: "Medium", topic: "Design", companies: ["Google"], description: "ATM transactions.", example: "deposit(),withdraw()", constraints: "1 <= amount <= 10^9"
},

{
  id: 1191, title: "Maximum Product Subarray", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Maximum product range.", example: "nums", constraints: "1 <= n <= 2*10^4"
},

{
  id: 1192, title: "Longest Turbulent Subarray", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Longest turbulent segment.", example: "arr", constraints: "1 <= n <= 4*10^4"
},

{
  id: 1193, title: "Jump Game III", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Reach zero value.", example: "arr,start", constraints: "1 <= n <= 5*10^4"
},

{
  id: 1194, title: "Jump Game IV", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Minimum jumps.", example: "arr", constraints: "1 <= n <= 5*10^4"
},

{
  id: 1195, title: "Jump Game V", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Maximum jumps possible.", example: "arr,d", constraints: "1 <= n <= 1000"
},

{
  id: 1196, title: "Longest Mountain Array II", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Longest mountain length.", example: "arr", constraints: "1 <= n <= 10^4"
},

{
  id: 1197, title: "Arithmetic Subsequences", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Count arithmetic subsequences.", example: "nums", constraints: "1 <= n <= 1000"
},

{
  id: 1198, title: "Distinct Subsequences II", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Count distinct subsequences.", example: "s", constraints: "1 <= n <= 2000"
},

{
  id: 1199, title: "Largest Divisible Subset", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Largest divisible subset.", example: "nums", constraints: "1 <= n <= 1000"
},

{
  id: 1200, title: "Longest String Chain", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Longest predecessor chain.", example: "words", constraints: "1 <= words <= 1000"
},{
  id: 1201, title: "Find Duplicate Number", difficulty: "Medium", topic: "Array", companies: ["Google"], description: "Find repeated number.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 1202, title: "Find Missing Number", difficulty: "Easy", topic: "Array", companies: ["Amazon"], description: "Find missing value.", example: "nums", constraints: "1 <= n <= 10^4"
},

{
  id: 1203, title: "First Missing Positive", difficulty: "Hard", topic: "Array", companies: ["Meta"], description: "Smallest missing positive.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 1204, title: "Find All Duplicates", difficulty: "Medium", topic: "Array", companies: ["Google"], description: "Return duplicate values.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 1205, title: "Find All Missing Numbers", difficulty: "Easy", topic: "Array", companies: ["Amazon"], description: "Return missing values.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 1206, title: "Majority Element", difficulty: "Easy", topic: "Array", companies: ["Meta"], description: "Find majority element.", example: "nums", constraints: "1 <= n <= 5*10^4"
},

{
  id: 1207, title: "Majority Element II", difficulty: "Medium", topic: "Array", companies: ["Google"], description: "Elements appearing >n/3.", example: "nums", constraints: "1 <= n <= 5*10^4"
},

{
  id: 1208, title: "Third Maximum Number", difficulty: "Easy", topic: "Array", companies: ["Amazon"], description: "Find third distinct max.", example: "nums", constraints: "1 <= n <= 10^4"
},

{
  id: 1209, title: "Largest Number Arrangement", difficulty: "Medium", topic: "Array", companies: ["Meta"], description: "Arrange largest number.", example: "nums", constraints: "1 <= n <= 100"
},

{
  id: 1210, title: "Find Pivot Integer", difficulty: "Easy", topic: "Math", companies: ["Google"], description: "Balanced integer.", example: "n", constraints: "1 <= n <= 1000"
},

{
  id: 1211, title: "Minimum Domino Rotations", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "Equal domino values.", example: "tops,bottoms", constraints: "2 <= n <= 2*10^4"
},

{
  id: 1212, title: "Bag of Tokens", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Maximum score.", example: "tokens,power", constraints: "0 <= n <= 1000"
},

{
  id: 1213, title: "Lemonade Change", difficulty: "Easy", topic: "Greedy", companies: ["Google"], description: "Provide correct change.", example: "bills", constraints: "1 <= n <= 10^5"
},

{
  id: 1214, title: "Assign Cookies", difficulty: "Easy", topic: "Greedy", companies: ["Amazon"], description: "Max satisfied children.", example: "g,s", constraints: "1 <= n <= 3*10^4"
},

{
  id: 1215, title: "Minimum Arrows Balloons", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Burst all balloons.", example: "points", constraints: "1 <= n <= 10^5"
},

{
  id: 1216, title: "Queue Reconstruction Height", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Reconstruct queue.", example: "people", constraints: "1 <= n <= 2000"
},

{
  id: 1217, title: "Gas Station", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "Complete circuit.", example: "gas,cost", constraints: "1 <= n <= 10^5"
},

{
  id: 1218, title: "Candy Distribution", difficulty: "Hard", topic: "Greedy", companies: ["Meta"], description: "Minimum candies.", example: "ratings", constraints: "1 <= n <= 2*10^4"
},

{
  id: 1219, title: "Jump Game", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Reach last index.", example: "nums", constraints: "1 <= n <= 10^4"
},

{
  id: 1220, title: "Jump Game II", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "Minimum jumps.", example: "nums", constraints: "1 <= n <= 10^4"
},

{
  id: 1221, title: "Reorganize String", difficulty: "Medium", topic: "Heap", companies: ["Meta"], description: "Avoid adjacent chars.", example: "s", constraints: "1 <= n <= 500"
},

{
  id: 1222, title: "Task Scheduler", difficulty: "Medium", topic: "Heap", companies: ["Google"], description: "Minimum intervals.", example: "tasks,n", constraints: "1 <= n <= 10^4"
},

{
  id: 1223, title: "Furthest Building Reach", difficulty: "Medium", topic: "Heap", companies: ["Amazon"], description: "Use bricks ladders.", example: "heights", constraints: "1 <= n <= 10^5"
},

{
  id: 1224, title: "IPO", difficulty: "Hard", topic: "Heap", companies: ["Meta"], description: "Maximize capital.", example: "profits,capital", constraints: "1 <= n <= 10^5"
},

{
  id: 1225, title: "K Closest Points Origin", difficulty: "Medium", topic: "Heap", companies: ["Google"], description: "Nearest points.", example: "points,k", constraints: "1 <= n <= 10^4"
},

{
  id: 1226, title: "Ugly Number II", difficulty: "Medium", topic: "Heap", companies: ["Amazon"], description: "Nth ugly number.", example: "n", constraints: "1 <= n <= 1690"
},

{
  id: 1227, title: "Super Ugly Number", difficulty: "Medium", topic: "Heap", companies: ["Meta"], description: "Nth super ugly number.", example: "n,primes", constraints: "1 <= n <= 10^5"
},

{
  id: 1228, title: "Kth Smallest Matrix", difficulty: "Medium", topic: "Heap", companies: ["Google"], description: "Sorted matrix kth.", example: "matrix,k", constraints: "1 <= n <= 300"
},

{
  id: 1229, title: "Merge K Sorted Lists", difficulty: "Hard", topic: "Heap", companies: ["Amazon"], description: "Merge linked lists.", example: "lists", constraints: "0 <= k <= 10^4"
},

{
  id: 1230, title: "Smallest Range K Lists", difficulty: "Hard", topic: "Heap", companies: ["Meta"], description: "Minimum covering range.", example: "nums", constraints: "1 <= k <= 3500"
},

{
  id: 1231, title: "Minimum Stack", difficulty: "Easy", topic: "Stack", companies: ["Google"], description: "Stack with min.", example: "push,pop", constraints: "1 <= ops <= 3*10^4"
},

{
  id: 1232, title: "Baseball Game", difficulty: "Easy", topic: "Stack", companies: ["Amazon"], description: "Calculate score.", example: "ops", constraints: "1 <= n <= 1000"
},

{
  id: 1233, title: "Backspace String Compare", difficulty: "Easy", topic: "Stack", companies: ["Meta"], description: "Compare edited strings.", example: "s,t", constraints: "1 <= n <= 200"
},

{
  id: 1234, title: "Remove K Digits", difficulty: "Medium", topic: "Stack", companies: ["Google"], description: "Smallest number possible.", example: "num,k", constraints: "1 <= n <= 10^5"
},

{
  id: 1235, title: "Remove Adjacent Duplicates II", difficulty: "Medium", topic: "Stack", companies: ["Amazon"], description: "Delete duplicates k times.", example: "s,k", constraints: "1 <= n <= 10^5"
},

{
  id: 1236, title: "132 Pattern II", difficulty: "Medium", topic: "Stack", companies: ["Meta"], description: "Detect sequence pattern.", example: "nums", constraints: "1 <= n <= 2*10^5"
},

{
  id: 1237, title: "Valid Stack Sequence", difficulty: "Medium", topic: "Stack", companies: ["Google"], description: "Check push/pop order.", example: "pushed,popped", constraints: "1 <= n <= 1000"
},

{
  id: 1238, title: "Maximum Nesting Depth", difficulty: "Easy", topic: "Stack", companies: ["Amazon"], description: "Parentheses depth.", example: "s", constraints: "1 <= n <= 100"
},

{
  id: 1239, title: "Remove Outer Parentheses", difficulty: "Easy", topic: "Stack", companies: ["Meta"], description: "Delete outer layer.", example: "s", constraints: "1 <= n <= 10^5"
},

{
  id: 1240, title: "Decode String II", difficulty: "Medium", topic: "Stack", companies: ["Google"], description: "Nested string decoding.", example: "3[a2[c]]", constraints: "1 <= n <= 30"
},

{
  id: 1241, title: "Longest Repeating Character Replacement", difficulty: "Medium", topic: "Sliding Window", companies: ["Amazon"], description: "Longest valid substring.", example: "s,k", constraints: "1 <= n <= 10^5"
},

{
  id: 1242, title: "Minimum Window Substring", difficulty: "Hard", topic: "Sliding Window", companies: ["Meta"], description: "Smallest matching window.", example: "s,t", constraints: "1 <= n <= 10^5"
},

{
  id: 1243, title: "Longest Substring K Distinct", difficulty: "Medium", topic: "Sliding Window", companies: ["Google"], description: "At most k distinct.", example: "s,k", constraints: "1 <= n <= 5*10^4"
},

{
  id: 1244, title: "Fruit Into Baskets", difficulty: "Medium", topic: "Sliding Window", companies: ["Amazon"], description: "Collect maximum fruits.", example: "fruits", constraints: "1 <= n <= 10^5"
},

{
  id: 1245, title: "Subarrays Product Less Than K", difficulty: "Medium", topic: "Sliding Window", companies: ["Meta"], description: "Count valid subarrays.", example: "nums,k", constraints: "1 <= n <= 3*10^4"
},

{
  id: 1246, title: "Max Consecutive Ones III", difficulty: "Medium", topic: "Sliding Window", companies: ["Google"], description: "Longest ones segment.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 1247, title: "Sliding Window Median", difficulty: "Hard", topic: "Sliding Window", companies: ["Amazon"], description: "Median of windows.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 1248, title: "Longest Continuous Subarray", difficulty: "Medium", topic: "Sliding Window", companies: ["Meta"], description: "Absolute diff limit.", example: "nums,limit", constraints: "1 <= n <= 10^5"
},

{
  id: 1249, title: "Count Nice Subarrays", difficulty: "Medium", topic: "Sliding Window", companies: ["Google"], description: "Exactly k odds.", example: "nums,k", constraints: "1 <= n <= 5*10^4"
},

{
  id: 1250, title: "Longest Substring Without Repeating", difficulty: "Medium", topic: "Sliding Window", companies: ["Amazon"], description: "Unique characters only.", example: "abcabcbb", constraints: "0 <= n <= 5*10^4"
},{
  id: 1251, title: "Search Range", difficulty: "Medium", topic: "Binary Search", companies: ["Google"], description: "Find first and last position.", example: "nums,target", constraints: "0 <= n <= 10^5"
},

{
  id: 1252, title: "Peak Index Mountain Array", difficulty: "Easy", topic: "Binary Search", companies: ["Amazon"], description: "Find peak index.", example: "arr", constraints: "3 <= n <= 10^4"
},

{
  id: 1253, title: "Find Peak Element II", difficulty: "Medium", topic: "Binary Search", companies: ["Meta"], description: "2D peak element.", example: "mat", constraints: "1 <= m,n <= 500"
},

{
  id: 1254, title: "Search Infinite Array", difficulty: "Medium", topic: "Binary Search", companies: ["Google"], description: "Search unknown size array.", example: "reader,target", constraints: "1 <= n <= 10^4"
},

{
  id: 1255, title: "Find Closest Number", difficulty: "Easy", topic: "Binary Search", companies: ["Amazon"], description: "Nearest value to zero.", example: "nums", constraints: "1 <= n <= 1000"
},

{
  id: 1256, title: "Time Based Key Value Store", difficulty: "Medium", topic: "Binary Search", companies: ["Meta"], description: "Store timestamp values.", example: "set,get", constraints: "1 <= ops <= 2*10^5"
},

{
  id: 1257, title: "Find Right Interval II", difficulty: "Medium", topic: "Binary Search", companies: ["Google"], description: "Locate next interval.", example: "intervals", constraints: "1 <= n <= 2*10^4"
},

{
  id: 1258, title: "Maximum Candies Allocation", difficulty: "Medium", topic: "Binary Search", companies: ["Amazon"], description: "Distribute candies equally.", example: "candies,k", constraints: "1 <= n <= 10^5"
},

{
  id: 1259, title: "Successful Pairs Spells Potions", difficulty: "Medium", topic: "Binary Search", companies: ["Meta"], description: "Count successful pairs.", example: "spells,potions", constraints: "1 <= n <= 10^5"
},

{
  id: 1260, title: "Maximum Value at Index", difficulty: "Hard", topic: "Binary Search", companies: ["Google"], description: "Maximize array value.", example: "n,index,maxSum", constraints: "1 <= n <= 10^9"
},

{
  id: 1261, title: "Network Connected Components", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Count graph components.", example: "n,edges", constraints: "1 <= n <= 2000"
},

{
  id: 1262, title: "Number of Operations Network Connected", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Connect network.", example: "n,connections", constraints: "1 <= n <= 10^5"
},

{
  id: 1263, title: "Find Smallest Set Vertices", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Minimum source vertices.", example: "n,edges", constraints: "2 <= n <= 10^5"
},

{
  id: 1264, title: "Minimum Vertices Reach All Nodes", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Reach all nodes.", example: "n,edges", constraints: "2 <= n <= 10^5"
},

{
  id: 1265, title: "Shortest Path Alternating Colors", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Alternate edge colors.", example: "redEdges,blueEdges", constraints: "1 <= n <= 100"
},

{
  id: 1266, title: "Find City Smallest Neighbors", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "City with fewest neighbors.", example: "n,edges", constraints: "2 <= n <= 100"
},

{
  id: 1267, title: "Path With Maximum Probability", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Maximum success path.", example: "edges,prob", constraints: "2 <= n <= 10^4"
},

{
  id: 1268, title: "Minimum Score Path", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Minimum road score.", example: "roads", constraints: "2 <= n <= 10^5"
},

{
  id: 1269, title: "Nearest Exit Maze", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Shortest exit path.", example: "maze,entrance", constraints: "1 <= m,n <= 100"
},

{
  id: 1270, title: "Keys and Rooms II", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Room traversal.", example: "rooms", constraints: "1 <= n <= 1000"
},

{
  id: 1271, title: "Palindrome Partitioning", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "All palindrome partitions.", example: "s", constraints: "1 <= n <= 16"
},

{
  id: 1272, title: "Palindrome Partitioning II", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Minimum palindrome cuts.", example: "s", constraints: "1 <= n <= 2000"
},

{
  id: 1273, title: "Restore IP Addresses", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Generate valid IPs.", example: "s", constraints: "1 <= n <= 20"
},

{
  id: 1274, title: "Letter Combinations Phone", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Phone keypad combinations.", example: "digits", constraints: "0 <= n <= 4"
},

{
  id: 1275, title: "Generate Parentheses", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Generate valid parentheses.", example: "n", constraints: "1 <= n <= 8"
},

{
  id: 1276, title: "Subsets", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Generate all subsets.", example: "nums", constraints: "1 <= n <= 10"
},

{
  id: 1277, title: "Subsets II", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Subsets with duplicates.", example: "nums", constraints: "1 <= n <= 10"
},

{
  id: 1278, title: "Permutations", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Generate permutations.", example: "nums", constraints: "1 <= n <= 6"
},

{
  id: 1279, title: "Permutations II", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Unique permutations.", example: "nums", constraints: "1 <= n <= 8"
},

{
  id: 1280, title: "Combination Sum", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Find target combinations.", example: "candidates,target", constraints: "1 <= n <= 30"
},

{
  id: 1281, title: "Combination Sum II", difficulty: "Medium", topic: "Backtracking", companies: ["Google"], description: "Unique combinations.", example: "candidates,target", constraints: "1 <= n <= 100"
},

{
  id: 1282, title: "N Queens", difficulty: "Hard", topic: "Backtracking", companies: ["Amazon"], description: "Place queens safely.", example: "n=4", constraints: "1 <= n <= 9"
},

{
  id: 1283, title: "N Queens II", difficulty: "Hard", topic: "Backtracking", companies: ["Meta"], description: "Count valid boards.", example: "n", constraints: "1 <= n <= 9"
},

{
  id: 1284, title: "Word Search II", difficulty: "Hard", topic: "Backtracking", companies: ["Google"], description: "Find words in board.", example: "board,words", constraints: "1 <= words <= 3*10^4"
},

{
  id: 1285, title: "Rat in a Maze", difficulty: "Medium", topic: "Backtracking", companies: ["Amazon"], description: "Find valid paths.", example: "maze", constraints: "1 <= n <= 10"
},

{
  id: 1286, title: "M Coloring Problem", difficulty: "Hard", topic: "Backtracking", companies: ["Meta"], description: "Color graph vertices.", example: "graph,m", constraints: "1 <= n <= 20"
},

{
  id: 1287, title: "Knight Tour", difficulty: "Hard", topic: "Backtracking", companies: ["Google"], description: "Knight visits all cells.", example: "n", constraints: "1 <= n <= 8"
},

{
  id: 1288, title: "Sudoku Solver", difficulty: "Hard", topic: "Backtracking", companies: ["Amazon"], description: "Solve Sudoku board.", example: "board", constraints: "9x9 board"
},

{
  id: 1289, title: "Word Break Backtracking", difficulty: "Medium", topic: "Backtracking", companies: ["Meta"], description: "Generate valid splits.", example: "s,dict", constraints: "1 <= n <= 20"
},

{
  id: 1290, title: "Expression Add Operators", difficulty: "Hard", topic: "Backtracking", companies: ["Google"], description: "Generate expressions.", example: "num,target", constraints: "1 <= n <= 10"
},

{
  id: 1291, title: "Cherry Pickup", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Maximum cherries collected.", example: "grid", constraints: "1 <= n <= 50"
},

{
  id: 1292, title: "Cherry Pickup II", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Two robot collection.", example: "grid", constraints: "1 <= m,n <= 70"
},

{
  id: 1293, title: "Burst Balloons", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Maximum coins earned.", example: "nums", constraints: "1 <= n <= 300"
},

{
  id: 1294, title: "Dungeon Game", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Minimum initial health.", example: "dungeon", constraints: "1 <= m,n <= 200"
},

{
  id: 1295, title: "Wildcard Matching", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Pattern matching.", example: "s,p", constraints: "0 <= n <= 2000"
},

{
  id: 1296, title: "Regular Expression Matching", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Regex matching.", example: "s,p", constraints: "0 <= n <= 30"
},

{
  id: 1297, title: "Scramble String", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Check scramble strings.", example: "s1,s2", constraints: "1 <= n <= 30"
},

{
  id: 1298, title: "Palindrome Removal", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Minimum removals.", example: "arr", constraints: "1 <= n <= 100"
},

{
  id: 1299, title: "Remove Boxes", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Maximum points removal.", example: "boxes", constraints: "1 <= n <= 100"
},

{
  id: 1300, title: "Strange Printer II", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Minimum print turns.", example: "targetGrid", constraints: "1 <= m,n <= 60"
},{
  id: 1301, title: "Longest Increasing Path Matrix", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Longest increasing path.", example: "matrix", constraints: "1 <= m,n <= 200"
},

{
  id: 1302, title: "Maximal Square", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Largest square of ones.", example: "matrix", constraints: "1 <= m,n <= 300"
},

{
  id: 1303, title: "Maximal Rectangle II", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Largest rectangle area.", example: "matrix", constraints: "1 <= m,n <= 200"
},

{
  id: 1304, title: "Perfect Squares", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Minimum square count.", example: "n", constraints: "1 <= n <= 10^4"
},

{
  id: 1305, title: "Integer Break", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Maximum product split.", example: "n", constraints: "2 <= n <= 58"
},

{
  id: 1306, title: "Decode Ways", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Count valid decodings.", example: "226", constraints: "1 <= n <= 100"
},

{
  id: 1307, title: "Decode Ways II", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Decode with wildcard.", example: "*1", constraints: "1 <= n <= 10^5"
},

{
  id: 1308, title: "Target Sum", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Assign signs to reach target.", example: "nums,target", constraints: "1 <= n <= 20"
},

{
  id: 1309, title: "Partition Equal Subset Sum", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Split into equal subsets.", example: "nums", constraints: "1 <= n <= 200"
},

{
  id: 1310, title: "Ones and Zeroes", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Maximum subset size.", example: "strs,m,n", constraints: "1 <= strs <= 600"
},

{
  id: 1311, title: "House Robber II", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Circular houses robbery.", example: "nums", constraints: "1 <= n <= 100"
},

{
  id: 1312, title: "Delete and Earn", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Earn maximum points.", example: "nums", constraints: "1 <= n <= 2*10^4"
},

{
  id: 1313, title: "Best Time Stock II", difficulty: "Easy", topic: "DP", companies: ["Google"], description: "Unlimited transactions.", example: "prices", constraints: "1 <= n <= 3*10^4"
},

{
  id: 1314, title: "Best Time Stock III", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "At most two transactions.", example: "prices", constraints: "1 <= n <= 10^5"
},

{
  id: 1315, title: "Best Time Stock IV", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "At most k transactions.", example: "k,prices", constraints: "1 <= k <= 100"
},

{
  id: 1316, title: "Best Time Stock Cooldown", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Cooldown after sell.", example: "prices", constraints: "1 <= n <= 5000"
},

{
  id: 1317, title: "Best Time Stock Fee", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Transaction fee included.", example: "prices,fee", constraints: "1 <= n <= 5*10^4"
},

{
  id: 1318, title: "Coin Change Advanced", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Minimum coin usage.", example: "coins,amount", constraints: "1 <= amount <= 10^4"
},

{
  id: 1319, title: "Rod Cutting Problem", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Maximum obtainable value.", example: "price,n", constraints: "1 <= n <= 1000"
},

{
  id: 1320, title: "Egg Dropping Puzzle", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Minimum attempts.", example: "eggs,floors", constraints: "1 <= floors <= 10^4"
},

{
  id: 1321, title: "Trie Implementation", difficulty: "Medium", topic: "Trie", companies: ["Meta"], description: "Implement prefix tree.", example: "insert,search", constraints: "1 <= ops <= 3*10^4"
},

{
  id: 1322, title: "Word Dictionary", difficulty: "Medium", topic: "Trie", companies: ["Google"], description: "Search with wildcard.", example: "addWord,search", constraints: "1 <= ops <= 10^4"
},

{
  id: 1323, title: "Concatenated Words", difficulty: "Hard", topic: "Trie", companies: ["Amazon"], description: "Find concatenated words.", example: "words", constraints: "1 <= n <= 10^4"
},

{
  id: 1324, title: "Palindrome Pairs", difficulty: "Hard", topic: "Trie", companies: ["Meta"], description: "Find palindrome pairs.", example: "words", constraints: "1 <= n <= 5000"
},

{
  id: 1325, title: "Maximum XOR Two Numbers", difficulty: "Medium", topic: "Trie", companies: ["Google"], description: "Maximum XOR pair.", example: "nums", constraints: "1 <= n <= 2*10^5"
},

{
  id: 1326, title: "Stream Checker", difficulty: "Hard", topic: "Trie", companies: ["Amazon"], description: "Stream word matching.", example: "query()", constraints: "1 <= words <= 2000"
},

{
  id: 1327, title: "Word Squares", difficulty: "Hard", topic: "Trie", companies: ["Meta"], description: "Generate word squares.", example: "words", constraints: "1 <= words <= 1000"
},

{
  id: 1328, title: "Prefix Score Strings", difficulty: "Medium", topic: "Trie", companies: ["Google"], description: "Calculate prefix scores.", example: "words", constraints: "1 <= n <= 1000"
},

{
  id: 1329, title: "Count Prefix Suffix Pairs", difficulty: "Medium", topic: "Trie", companies: ["Amazon"], description: "Count matching pairs.", example: "words", constraints: "1 <= n <= 10^5"
},

{
  id: 1330, title: "Longest Common Prefix Trie II", difficulty: "Medium", topic: "Trie", companies: ["Meta"], description: "Advanced prefix search.", example: "words", constraints: "1 <= n <= 10^5"
},

{
  id: 1331, title: "Median Finder", difficulty: "Hard", topic: "Heap", companies: ["Google"], description: "Stream median queries.", example: "addNum()", constraints: "1 <= ops <= 5*10^4"
},

{
  id: 1332, title: "Kth Largest Element", difficulty: "Medium", topic: "Heap", companies: ["Amazon"], description: "Find kth largest.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 1333, title: "Top K Frequent Words", difficulty: "Medium", topic: "Heap", companies: ["Meta"], description: "Most frequent words.", example: "words,k", constraints: "1 <= n <= 500"
},

{
  id: 1334, title: "Connect Sticks", difficulty: "Medium", topic: "Heap", companies: ["Google"], description: "Minimum connection cost.", example: "sticks", constraints: "1 <= n <= 10^4"
},

{
  id: 1335, title: "Minimum Refuel Stops", difficulty: "Hard", topic: "Heap", companies: ["Amazon"], description: "Reach destination.", example: "target,startFuel", constraints: "1 <= n <= 500"
},

{
  id: 1336, title: "Rearrange String K Distance", difficulty: "Hard", topic: "Heap", companies: ["Meta"], description: "Maintain k distance.", example: "s,k", constraints: "1 <= n <= 3*10^5"
},

{
  id: 1337, title: "Meeting Rooms II", difficulty: "Medium", topic: "Heap", companies: ["Google"], description: "Minimum meeting rooms.", example: "intervals", constraints: "1 <= n <= 10^4"
},

{
  id: 1338, title: "Meeting Scheduler", difficulty: "Medium", topic: "Heap", companies: ["Amazon"], description: "Find available slot.", example: "slots1,slots2", constraints: "1 <= n <= 10^4"
},

{
  id: 1339, title: "Employee Free Time", difficulty: "Hard", topic: "Heap", companies: ["Meta"], description: "Find free intervals.", example: "schedule", constraints: "1 <= employees <= 50"
},

{
  id: 1340, title: "Smallest Range Elements", difficulty: "Hard", topic: "Heap", companies: ["Google"], description: "Smallest covering range.", example: "nums", constraints: "1 <= k <= 3500"
},

{
  id: 1341, title: "Union Find Basics", difficulty: "Easy", topic: "Union Find", companies: ["Amazon"], description: "Disjoint set operations.", example: "union,find", constraints: "1 <= n <= 10^5"
},

{
  id: 1342, title: "Friend Circles", difficulty: "Medium", topic: "Union Find", companies: ["Meta"], description: "Count friend groups.", example: "matrix", constraints: "1 <= n <= 200"
},

{
  id: 1343, title: "Redundant Connection Advanced", difficulty: "Medium", topic: "Union Find", companies: ["Google"], description: "Detect extra edge.", example: "edges", constraints: "3 <= n <= 1000"
},

{
  id: 1344, title: "Satisfiability Equations", difficulty: "Medium", topic: "Union Find", companies: ["Amazon"], description: "Check equation validity.", example: "equations", constraints: "1 <= n <= 500"
},

{
  id: 1345, title: "Lexicographically Smallest Equivalent", difficulty: "Medium", topic: "Union Find", companies: ["Meta"], description: "Equivalent characters.", example: "s1,s2,baseStr", constraints: "1 <= n <= 1000"
},

{
  id: 1346, title: "Optimize Water Distribution", difficulty: "Hard", topic: "Union Find", companies: ["Google"], description: "Minimum water cost.", example: "wells,pipes", constraints: "1 <= n <= 10^4"
},

{
  id: 1347, title: "Graph Connectivity Threshold", difficulty: "Hard", topic: "Union Find", companies: ["Amazon"], description: "Connectivity queries.", example: "n,threshold", constraints: "1 <= n <= 10^4"
},

{
  id: 1348, title: "Minimize Malware Spread", difficulty: "Hard", topic: "Union Find", companies: ["Meta"], description: "Remove infected node.", example: "graph,initial", constraints: "2 <= n <= 300"
},

{
  id: 1349, title: "Couples Holding Hands", difficulty: "Hard", topic: "Union Find", companies: ["Google"], description: "Minimum swaps.", example: "row", constraints: "2 <= n <= 60"
},

{
  id: 1350, title: "Sentence Similarity", difficulty: "Easy", topic: "Union Find", companies: ["Amazon"], description: "Check word similarity.", example: "sentence1,sentence2", constraints: "1 <= n <= 1000"
},

{
  id: 1351, title: "Critical Connections", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Find bridge edges.", example: "n,connections", constraints: "1 <= n <= 10^5"
},

{
  id: 1352, title: "Articulation Points", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Find cut vertices.", example: "graph", constraints: "1 <= n <= 10^5"
},

{
  id: 1353, title: "Strongly Connected Components", difficulty: "Hard", topic: "Graph", companies: ["Meta"], description: "Kosaraju algorithm.", example: "graph", constraints: "1 <= n <= 10^5"
},

{
  id: 1354, title: "Topological Sort", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Sort DAG nodes.", example: "n,edges", constraints: "1 <= n <= 10^5"
},

{
  id: 1355, title: "Alien Dictionary II", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Determine character order.", example: "words", constraints: "1 <= words <= 100"
},

{
  id: 1356, title: "Course Schedule III Advanced", difficulty: "Hard", topic: "Graph", companies: ["Meta"], description: "Advanced scheduling.", example: "courses", constraints: "1 <= n <= 10^4"
},

{
  id: 1357, title: "Dijkstra Shortest Path", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Single source shortest path.", example: "graph,src", constraints: "1 <= n <= 10^5"
},

{
  id: 1358, title: "Bellman Ford Algorithm", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Handle negative edges.", example: "graph", constraints: "1 <= n <= 5000"
},

{
  id: 1359, title: "Floyd Warshall", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "All pairs shortest path.", example: "matrix", constraints: "1 <= n <= 500"
},

{
  id: 1360, title: "Minimum Spanning Tree", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Build MST.", example: "edges", constraints: "1 <= n <= 10^5"
},

{
  id: 1361, title: "Kruskal Algorithm", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Minimum spanning tree.", example: "edges", constraints: "1 <= n <= 10^5"
},

{
  id: 1362, title: "Prim Algorithm", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "MST using heap.", example: "graph", constraints: "1 <= n <= 10^5"
},

{
  id: 1363, title: "Word Ladder Advanced", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Shortest transformation.", example: "begin,end", constraints: "1 <= words <= 5000"
},

{
  id: 1364, title: "Open Lock Advanced", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Minimum moves lock.", example: "deadends,target", constraints: "1 <= n <= 500"
},

{
  id: 1365, title: "Knight Minimum Moves", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Shortest knight path.", example: "x,y", constraints: "-300 <= x,y <= 300"
},

{
  id: 1366, title: "Rotting Oranges II", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Spread infection.", example: "grid", constraints: "1 <= m,n <= 10"
},

{
  id: 1367, title: "Walls and Gates II", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Fill gate distances.", example: "rooms", constraints: "1 <= m,n <= 250"
},

{
  id: 1368, title: "Pacific Atlantic II", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Reach both oceans.", example: "heights", constraints: "1 <= m,n <= 200"
},

{
  id: 1369, title: "Shortest Bridge", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Connect islands.", example: "grid", constraints: "2 <= n <= 100"
},

{
  id: 1370, title: "Making Large Island II", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Largest possible island.", example: "grid", constraints: "1 <= n <= 500"
},

{
  id: 1371, title: "Segment Tree Range Sum", difficulty: "Hard", topic: "Segment Tree", companies: ["Meta"], description: "Range sum updates.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 1372, title: "Segment Tree Minimum Query", difficulty: "Hard", topic: "Segment Tree", companies: ["Google"], description: "Range minimum query.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 1373, title: "Lazy Propagation", difficulty: "Hard", topic: "Segment Tree", companies: ["Amazon"], description: "Efficient range updates.", example: "queries", constraints: "1 <= n <= 10^5"
},

{
  id: 1374, title: "Range Update Query", difficulty: "Hard", topic: "Segment Tree", companies: ["Meta"], description: "Handle range modifications.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 1375, title: "Fenwick Tree", difficulty: "Medium", topic: "BIT", companies: ["Google"], description: "Prefix sum updates.", example: "update,sum", constraints: "1 <= n <= 10^5"
},

{
  id: 1376, title: "Count Inversions Advanced", difficulty: "Hard", topic: "BIT", companies: ["Amazon"], description: "Count inversions efficiently.", example: "arr", constraints: "1 <= n <= 10^5"
},

{
  id: 1377, title: "Order Statistic Tree", difficulty: "Hard", topic: "BIT", companies: ["Meta"], description: "Kth element queries.", example: "queries", constraints: "1 <= n <= 10^5"
},

{
  id: 1378, title: "Range Frequency Query", difficulty: "Medium", topic: "BIT", companies: ["Google"], description: "Frequency in range.", example: "arr", constraints: "1 <= n <= 10^5"
},

{
  id: 1379, title: "Count Smaller Elements", difficulty: "Hard", topic: "BIT", companies: ["Amazon"], description: "Elements smaller after self.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 1380, title: "Reverse Pair Count", difficulty: "Hard", topic: "BIT", companies: ["Meta"], description: "Count reverse pairs.", example: "nums", constraints: "1 <= n <= 5*10^4"
},

{
  id: 1381, title: "Geometry Distance Points", difficulty: "Easy", topic: "Geometry", companies: ["Google"], description: "Distance between points.", example: "p1,p2", constraints: "Coordinate range"
},

{
  id: 1382, title: "Check Collinear Points", difficulty: "Easy", topic: "Geometry", companies: ["Amazon"], description: "Same straight line.", example: "points", constraints: "2 <= n <= 1000"
},

{
  id: 1383, title: "Rectangle Area", difficulty: "Medium", topic: "Geometry", companies: ["Meta"], description: "Compute area overlap.", example: "rectangles", constraints: "Coordinate range"
},

{
  id: 1384, title: "Circle and Rectangle Overlap", difficulty: "Medium", topic: "Geometry", companies: ["Google"], description: "Detect overlap.", example: "radius,x,y", constraints: "Coordinate range"
},

{
  id: 1385, title: "Convex Hull", difficulty: "Hard", topic: "Geometry", companies: ["Amazon"], description: "Outer boundary points.", example: "points", constraints: "1 <= n <= 3000"
},

{
  id: 1386, title: "Line Sweep Skyline", difficulty: "Hard", topic: "Geometry", companies: ["Meta"], description: "City skyline problem.", example: "buildings", constraints: "1 <= n <= 10^4"
},

{
  id: 1387, title: "Maximum Points Circle", difficulty: "Hard", topic: "Geometry", companies: ["Google"], description: "Maximum enclosed points.", example: "points,r", constraints: "1 <= n <= 100"
},

{
  id: 1388, title: "Polygon Area", difficulty: "Medium", topic: "Geometry", companies: ["Amazon"], description: "Shoelace formula.", example: "vertices", constraints: "3 <= n <= 10^5"
},

{
  id: 1389, title: "Minimum Area Rectangle", difficulty: "Medium", topic: "Geometry", companies: ["Meta"], description: "Smallest rectangle area.", example: "points", constraints: "1 <= n <= 500"
},

{
  id: 1390, title: "Random Point Circle", difficulty: "Medium", topic: "Geometry", companies: ["Google"], description: "Generate random points.", example: "radius", constraints: "1 <= radius <= 10^5"
},

{
  id: 1391, title: "LFU Cache", difficulty: "Hard", topic: "Design", companies: ["Amazon"], description: "Least frequently used cache.", example: "put,get", constraints: "1 <= ops <= 2*10^5"
},

{
  id: 1392, title: "LRU Cache Advanced", difficulty: "Medium", topic: "Design", companies: ["Meta"], description: "Least recently used cache.", example: "put,get", constraints: "1 <= ops <= 2*10^5"
},

{
  id: 1393, title: "Design Browser History", difficulty: "Medium", topic: "Design", companies: ["Google"], description: "Navigate history.", example: "visit(),back()", constraints: "1 <= ops <= 5000"
},

{
  id: 1394, title: "Design Circular Queue", difficulty: "Medium", topic: "Design", companies: ["Amazon"], description: "Circular queue operations.", example: "enQueue()", constraints: "1 <= ops <= 1000"
},

{
  id: 1395, title: "Design Circular Deque", difficulty: "Medium", topic: "Design", companies: ["Meta"], description: "Double ended queue.", example: "insertFront()", constraints: "1 <= ops <= 2000"
},

{
  id: 1396, title: "Design Underground System", difficulty: "Medium", topic: "Design", companies: ["Google"], description: "Track travel times.", example: "checkIn()", constraints: "1 <= ops <= 2*10^4"
},

{
  id: 1397, title: "Design Leaderboard", difficulty: "Medium", topic: "Design", companies: ["Amazon"], description: "Maintain scores.", example: "addScore()", constraints: "1 <= ops <= 1000"
},

{
  id: 1398, title: "Design Tic Tac Toe", difficulty: "Medium", topic: "Design", companies: ["Meta"], description: "Efficient winner detection.", example: "move()", constraints: "2 <= n <= 100"
},

{
  id: 1399, title: "Design Spreadsheet", difficulty: "Hard", topic: "Design", companies: ["Google"], description: "Spreadsheet formulas.", example: "set,get,sum", constraints: "1 <= ops <= 10^4"
},

{
  id: 1400, title: "Design In Memory File System", difficulty: "Hard", topic: "Design", companies: ["Amazon"], description: "Virtual file system.", example: "ls,mkdir", constraints: "1 <= ops <= 10^4"
},

{
  id: 1401, title: "Serialize Binary Tree", difficulty: "Hard", topic: "Tree", companies: ["Google"], description: "Serialize and deserialize tree.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 1402, title: "Serialize N-ary Tree", difficulty: "Hard", topic: "Tree", companies: ["Amazon"], description: "Store N-ary tree.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 1403, title: "Binary Tree Zigzag Level Order", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Zigzag traversal.", example: "root", constraints: "0 <= nodes <= 2000"
},

{
  id: 1404, title: "Vertical Order Traversal", difficulty: "Hard", topic: "Tree", companies: ["Google"], description: "Vertical column traversal.", example: "root", constraints: "1 <= nodes <= 1000"
},

{
  id: 1405, title: "Boundary Binary Tree", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Boundary nodes traversal.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 1406, title: "Maximum Width Binary Tree", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Find maximum width.", example: "root", constraints: "1 <= nodes <= 3000"
},

{
  id: 1407, title: "Binary Tree Cameras", difficulty: "Hard", topic: "Tree", companies: ["Google"], description: "Minimum cameras needed.", example: "root", constraints: "1 <= nodes <= 1000"
},

{
  id: 1408, title: "Distribute Coins Tree", difficulty: "Medium", topic: "Tree", companies: ["Amazon"], description: "Minimum moves.", example: "root", constraints: "1 <= nodes <= 100"
},

{
  id: 1409, title: "House Robber III", difficulty: "Medium", topic: "Tree", companies: ["Meta"], description: "Rob tree houses.", example: "root", constraints: "1 <= nodes <= 10^4"
},

{
  id: 1410, title: "Count Complete Tree Nodes", difficulty: "Medium", topic: "Tree", companies: ["Google"], description: "Count efficiently.", example: "root", constraints: "0 <= nodes <= 5*10^4"
},

{
  id: 1411, title: "AVL Tree Operations", difficulty: "Hard", topic: "Tree", companies: ["Amazon"], description: "Balanced BST operations.", example: "insert,delete", constraints: "1 <= ops <= 10^5"
},

{
  id: 1412, title: "Red Black Tree", difficulty: "Hard", topic: "Tree", companies: ["Meta"], description: "Implement red-black tree.", example: "operations", constraints: "1 <= ops <= 10^5"
},

{
  id: 1413, title: "B Tree Insertion", difficulty: "Hard", topic: "Tree", companies: ["Google"], description: "Insert into B-tree.", example: "keys", constraints: "1 <= n <= 10^5"
},

{
  id: 1414, title: "B+ Tree Search", difficulty: "Hard", topic: "Tree", companies: ["Amazon"], description: "Search in B+ tree.", example: "keys", constraints: "1 <= n <= 10^5"
},

{
  id: 1415, title: "Recover Binary Search Tree", difficulty: "Hard", topic: "Tree", companies: ["Meta"], description: "Fix swapped nodes.", example: "root", constraints: "2 <= nodes <= 1000"
},

{
  id: 1416, title: "Kth Largest Stream", difficulty: "Easy", topic: "Heap", companies: ["Google"], description: "Maintain kth largest.", example: "k,nums", constraints: "1 <= ops <= 10^4"
},

{
  id: 1417, title: "Last Stone Weight", difficulty: "Easy", topic: "Heap", companies: ["Amazon"], description: "Smash stones.", example: "stones", constraints: "1 <= n <= 30"
},

{
  id: 1418, title: "Seat Reservation Manager", difficulty: "Medium", topic: "Heap", companies: ["Meta"], description: "Reserve smallest seat.", example: "reserve()", constraints: "1 <= ops <= 10^5"
},

{
  id: 1419, title: "Maximum Events Attend", difficulty: "Medium", topic: "Heap", companies: ["Google"], description: "Attend maximum events.", example: "events", constraints: "1 <= n <= 10^5"
},

{
  id: 1420, title: "Process Tasks Servers", difficulty: "Medium", topic: "Heap", companies: ["Amazon"], description: "Assign tasks efficiently.", example: "servers,tasks", constraints: "1 <= n <= 2*10^5"
},

{
  id: 1421, title: "Minimum Cost Hire Workers", difficulty: "Hard", topic: "Heap", companies: ["Meta"], description: "Hire k workers.", example: "quality,wage", constraints: "1 <= n <= 10^4"
},

{
  id: 1422, title: "Maximum Performance Team", difficulty: "Hard", topic: "Heap", companies: ["Google"], description: "Best team performance.", example: "speed,efficiency", constraints: "1 <= n <= 10^5"
},

{
  id: 1423, title: "Find Median Data Stream", difficulty: "Hard", topic: "Heap", companies: ["Amazon"], description: "Online median queries.", example: "addNum()", constraints: "1 <= ops <= 5*10^4"
},

{
  id: 1424, title: "Sliding Window Maximum", difficulty: "Hard", topic: "Heap", companies: ["Meta"], description: "Maximum in each window.", example: "nums,k", constraints: "1 <= n <= 10^5"
},

{
  id: 1425, title: "Kth Smallest Prime Fraction", difficulty: "Hard", topic: "Heap", companies: ["Google"], description: "Find kth fraction.", example: "arr,k", constraints: "2 <= n <= 1000"
},

{
  id: 1426, title: "Minimum Cost Connect Points", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Connect all points.", example: "points", constraints: "1 <= n <= 1000"
},

{
  id: 1427, title: "Cheapest Flights K Stops", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Cheapest route.", example: "flights", constraints: "1 <= n <= 100"
},

{
  id: 1428, title: "Network Delay Time", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Signal reach time.", example: "times,n,k", constraints: "1 <= n <= 100"
},

{
  id: 1429, title: "Path Exists Graph", difficulty: "Easy", topic: "Graph", companies: ["Amazon"], description: "Check valid path.", example: "n,edges", constraints: "1 <= n <= 2*10^5"
},

{
  id: 1430, title: "Clone Graph", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Deep copy graph.", example: "node", constraints: "0 <= nodes <= 100"
},

{
  id: 1431, title: "Minimum Height Trees", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Find tree roots.", example: "n,edges", constraints: "1 <= n <= 2*10^4"
},

{
  id: 1432, title: "Evaluate Division", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Division queries.", example: "equations", constraints: "1 <= n <= 20"
},

{
  id: 1433, title: "Reconstruct Itinerary", difficulty: "Hard", topic: "Graph", companies: ["Meta"], description: "Lexicographical itinerary.", example: "tickets", constraints: "1 <= tickets <= 300"
},

{
  id: 1434, title: "Regions Cut By Slashes", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Count regions.", example: "grid", constraints: "1 <= n <= 30"
},

{
  id: 1435, title: "Swim Rising Water", difficulty: "Hard", topic: "Graph", companies: ["Amazon"], description: "Minimum swim time.", example: "grid", constraints: "2 <= n <= 50"
},

{
  id: 1436, title: "Shortest Path Binary Matrix", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Shortest binary path.", example: "grid", constraints: "1 <= n <= 100"
},

{
  id: 1437, title: "As Far From Land", difficulty: "Medium", topic: "Graph", companies: ["Google"], description: "Maximum ocean distance.", example: "grid", constraints: "1 <= n <= 100"
},

{
  id: 1438, title: "Minimum Effort Path", difficulty: "Medium", topic: "Graph", companies: ["Amazon"], description: "Minimum path effort.", example: "heights", constraints: "1 <= m,n <= 100"
},

{
  id: 1439, title: "Path With Minimum Effort", difficulty: "Medium", topic: "Graph", companies: ["Meta"], description: "Effort minimization.", example: "heights", constraints: "1 <= m,n <= 100"
},

{
  id: 1440, title: "Shortest Path Visiting Nodes", difficulty: "Hard", topic: "Graph", companies: ["Google"], description: "Visit all nodes.", example: "graph", constraints: "1 <= n <= 12"
},

{
  id: 1441, title: "Burst Balloons II", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Maximum coins collection.", example: "nums", constraints: "1 <= n <= 300"
},

{
  id: 1442, title: "Paint House", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Minimum painting cost.", example: "costs", constraints: "1 <= n <= 100"
},

{
  id: 1443, title: "Paint House II", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Many colors version.", example: "costs", constraints: "1 <= n <= 100"
},

{
  id: 1444, title: "Paint Fence", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Count paint ways.", example: "n,k", constraints: "1 <= n <= 50"
},

{
  id: 1445, title: "Knight Probability Chessboard", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Knight remains on board.", example: "n,k,row,column", constraints: "1 <= n <= 25"
},

{
  id: 1446, title: "Out of Boundary Paths", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Count exit paths.", example: "m,n,maxMove", constraints: "1 <= m,n <= 50"
},

{
  id: 1447, title: "Minimum Falling Path Sum", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Minimum falling path.", example: "matrix", constraints: "1 <= n <= 100"
},

{
  id: 1448, title: "Triangle Minimum Path Sum", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Minimum triangle sum.", example: "triangle", constraints: "1 <= rows <= 200"
},

{
  id: 1449, title: "Stone Game", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Optimal stone picking.", example: "piles", constraints: "2 <= n <= 500"
},

{
  id: 1450, title: "Stone Game II", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Advanced stone game.", example: "piles", constraints: "1 <= n <= 100"
},{
  id: 1451, title: "Stone Game III", difficulty: "Hard", topic: "DP", companies: ["Google"], description: "Optimal stone game.", example: "stoneValue", constraints: "1 <= n <= 5*10^4"
},

{
  id: 1452, title: "Stone Game IV", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Winning square game.", example: "n", constraints: "1 <= n <= 10^5"
},

{
  id: 1453, title: "Stone Game V", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Maximum score split.", example: "stoneValue", constraints: "1 <= n <= 500"
},

{
  id: 1454, title: "Stone Game VI", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Alice vs Bob game.", example: "aliceValues,bobValues", constraints: "1 <= n <= 10^5"
},

{
  id: 1455, title: "Stone Game VII", difficulty: "Medium", topic: "DP", companies: ["Amazon"], description: "Maximum score difference.", example: "stones", constraints: "2 <= n <= 1000"
},

{
  id: 1456, title: "Stone Game VIII", difficulty: "Hard", topic: "DP", companies: ["Meta"], description: "Optimal merge game.", example: "stones", constraints: "2 <= n <= 10^5"
},

{
  id: 1457, title: "Stone Game IX", difficulty: "Medium", topic: "Math", companies: ["Google"], description: "Remove stones game.", example: "stones", constraints: "1 <= n <= 10^5"
},

{
  id: 1458, title: "Stone Game X", difficulty: "Hard", topic: "DP", companies: ["Amazon"], description: "Advanced stone strategy.", example: "stones", constraints: "1 <= n <= 10^5"
},

{
  id: 1459, title: "Partition Array Maximum Sum", difficulty: "Medium", topic: "DP", companies: ["Meta"], description: "Partition for max sum.", example: "arr,k", constraints: "1 <= n <= 500"
},

{
  id: 1460, title: "Maximum Alternating Subsequence Sum", difficulty: "Medium", topic: "DP", companies: ["Google"], description: "Best alternating sum.", example: "nums", constraints: "1 <= n <= 10^5"
},

{
  id: 1461, title: "Accounts Merge", difficulty: "Medium", topic: "Union Find", companies: ["Amazon"], description: "Merge user accounts.", example: "accounts", constraints: "1 <= n <= 1000"
},

{
  id: 1462, title: "Number of Provinces", difficulty: "Medium", topic: "Union Find", companies: ["Meta"], description: "Count connected cities.", example: "isConnected", constraints: "1 <= n <= 200"
},

{
  id: 1463, title: "Graph Valid Tree", difficulty: "Medium", topic: "Union Find", companies: ["Google"], description: "Check valid tree.", example: "n,edges", constraints: "1 <= n <= 2000"
},

{
  id: 1464, title: "Most Stones Removed", difficulty: "Medium", topic: "Union Find", companies: ["Amazon"], description: "Remove maximum stones.", example: "stones", constraints: "1 <= n <= 1000"
},

{
  id: 1465, title: "Sentence Similarity II", difficulty: "Medium", topic: "Union Find", companies: ["Meta"], description: "Transitive similarity.", example: "sentence1,sentence2", constraints: "1 <= n <= 1000"
},

{
  id: 1466, title: "Bricks Falling When Hit", difficulty: "Hard", topic: "Union Find", companies: ["Google"], description: "Bricks stability queries.", example: "grid,hits", constraints: "1 <= m,n <= 200"
},

{
  id: 1467, title: "Remove Max Edges Graph", difficulty: "Hard", topic: "Union Find", companies: ["Amazon"], description: "Keep graph traversable.", example: "n,edges", constraints: "1 <= n <= 10^5"
},

{
  id: 1468, title: "Smallest String Swaps", difficulty: "Medium", topic: "Union Find", companies: ["Meta"], description: "Lexicographically smallest string.", example: "s,pairs", constraints: "1 <= n <= 10^5"
},

{
  id: 1469, title: "Latest Group Size M", difficulty: "Hard", topic: "Union Find", companies: ["Google"], description: "Track group sizes.", example: "arr,m", constraints: "1 <= n <= 10^5"
},

{
  id: 1470, title: "Number of Good Paths", difficulty: "Hard", topic: "Union Find", companies: ["Amazon"], description: "Count good paths.", example: "vals,edges", constraints: "1 <= n <= 3*10^4"
},

{
  id: 1471, title: "Suffix Array Construction", difficulty: "Hard", topic: "String", companies: ["Meta"], description: "Build suffix array.", example: "s", constraints: "1 <= n <= 10^5"
},

{
  id: 1472, title: "Longest Repeated Substring", difficulty: "Hard", topic: "String", companies: ["Google"], description: "Longest repeated part.", example: "s", constraints: "1 <= n <= 10^5"
},

{
  id: 1473, title: "Longest Duplicate Substring", difficulty: "Hard", topic: "String", companies: ["Amazon"], description: "Find duplicate substring.", example: "s", constraints: "2 <= n <= 3*10^4"
},

{
  id: 1474, title: "Shortest Palindrome", difficulty: "Hard", topic: "String", companies: ["Meta"], description: "Minimum additions.", example: "s", constraints: "0 <= n <= 5*10^4"
},

{
  id: 1475, title: "Minimum Insertions Palindrome", difficulty: "Hard", topic: "String", companies: ["Google"], description: "Palindrome insertions.", example: "s", constraints: "1 <= n <= 500"
},

{
  id: 1476, title: "Longest Happy String", difficulty: "Medium", topic: "Greedy", companies: ["Amazon"], description: "No three consecutive chars.", example: "a,b,c", constraints: "0 <= values <= 100"
},

{
  id: 1477, title: "Remove Duplicate Letters", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Smallest unique string.", example: "s", constraints: "1 <= n <= 10^4"
},

{
  id: 1478, title: "Partition Labels", difficulty: "Medium", topic: "Greedy", companies: ["Google"], description: "Split string partitions.", example: "s", constraints: "1 <= n <= 500"
},

{
  id: 1479, title: "Maximum Units Truck", difficulty: "Easy", topic: "Greedy", companies: ["Amazon"], description: "Load maximum units.", example: "boxTypes", constraints: "1 <= n <= 1000"
},

{
  id: 1480, title: "Boats Save People", difficulty: "Medium", topic: "Greedy", companies: ["Meta"], description: "Minimum rescue boats.", example: "people,limit", constraints: "1 <= n <= 5*10^4"
},

{
  id: 1481, title: "Minimum Window Subsequence", difficulty: "Hard", topic: "String", companies: ["Google"], description: "Smallest valid window.", example: "s,t", constraints: "1 <= n <= 2*10^4"
},

{
  id: 1482, title: "Distinct Echo Substrings", difficulty: "Hard", topic: "String", companies: ["Amazon"], description: "Count echo substrings.", example: "text", constraints: "1 <= n <= 2000"
},

{
  id: 1483, title: "Repeated DNA Sequences", difficulty: "Medium", topic: "String", companies: ["Meta"], description: "Find repeated DNA.", example: "s", constraints: "1 <= n <= 10^5"
},

{
  id: 1484, title: "Rabin Karp Pattern Search", difficulty: "Medium", topic: "String", companies: ["Google"], description: "Pattern matching.", example: "text,pattern", constraints: "1 <= n <= 10^5"
},

{
id: 1485, title: "KMP Pattern Matching", difficulty: "Hard", topic: "String", companies: ["Amazon"], description: "Efficient string search.", example: "text,pattern", constraints: "1 <= n <= 10^5"
},

{id: 1486, title: "Z Algorithm Search", difficulty: "Hard", topic: "String", companies: ["Meta"], description: "Pattern searching.", example: "text,pattern", constraints: "1 <= n <= 10^5"
},

{id: 1487, title: "Manacher Algorithm", difficulty: "Hard", topic: "String", companies: ["Google"], description: "Longest palindrome.", example: "s", constraints: "1 <= n <= 10^5"
},

{id: 1488, title: "Rolling Hash Queries", difficulty: "Hard", topic: "String", companies: ["Amazon"], description: "Substring hash checks.", example: "s,queries", constraints: "1 <= n <= 10^5"
},

{id: 1489, title: "Suffix Automaton", difficulty: "Hard", topic: "String", companies: ["Meta"], description: "String automaton.", example: "s", constraints: "1 <= n <= 10^5"
},

{id: 1490, title: "Aho Corasick Matching", difficulty: "Hard", topic: "String", companies: ["Google"], description: "Multi-pattern matching.", example: "patterns,text", constraints: "1 <= n <= 10^5"
},

{id: 1491, title: "Maximum Subarray XOR", difficulty: "Hard", topic: "Trie", companies: ["Amazon"], description: "Maximum XOR subarray.", example: "nums", constraints: "1 <= n <= 10^5"
},

{id: 1492, title: "Count XOR Pairs", difficulty: "Hard", topic: "Trie", companies: ["Meta"], description: "Count XOR pairs.", example: "nums,low,high", constraints: "1 <= n <= 2*10^4"
},

{id: 1493, title: "Replace Words Trie", difficulty: "Medium", topic: "Trie", companies: ["Google"], description: "Dictionary root replacement.", example: "dictionary,sentence", constraints: "1 <= n <= 1000"
},

{id: 1494, title: "Search Suggestions System", difficulty: "Medium", topic: "Trie", companies: ["Amazon"], description: "Autocomplete search.", example: "products", constraints: "1 <= n <= 1000"
},

{id: 1495, title: "Word Filter", difficulty: "Hard", topic: "Trie", companies: ["Meta"], description: "Prefix suffix queries.", example: "words", constraints: "1 <= words <= 15000"
},

{id: 1496, title: "Design Search Autocomplete", difficulty: "Hard", topic: "Trie", companies: ["Google"], description: "Autocomplete engine.", example: "input()", constraints: "1 <= ops <= 5000"
},

{id: 1497, title: "Prefix Tree Deletion", difficulty: "Medium", topic: "Trie", companies: ["Amazon"], description: "Delete trie words.", example: "delete(word)", constraints: "1 <= words <= 10^4"
},

{id: 1498, title: "Longest Word Dictionary", difficulty: "Medium", topic: "Trie", companies: ["Meta"], description: "Longest valid word.", example: "words", constraints: "1 <= words <= 1000"
},

{id: 1499, title: "Word Break Trie", difficulty: "Medium", topic: "Trie", companies: ["Google"], description: "Trie based word break.", example: "s,dict", constraints: "1 <= n <= 300"
},

{id: 1500, title: "Advanced Trie Operations", difficulty: "Hard", topic: "Trie", companies: ["Amazon"], description: "Insert search delete prefix.", example: "operations", constraints: "1 <= ops <= 10^5"},
{
  id: 1501, title: "Add Two Numbers II", difficulty: "Medium", topic: "Linked List", companies: ["Amazon", "Microsoft", "Bloomberg"], description: "You are given two non-empty linked lists representing two non-negative integers. Most significant digit comes first. Add the two numbers and return sum as linked list.", example: "Input: l1 = [7,2,4,3], l2 = [5,6,4]\nOutput: [7,8,0,7]", constraints: "1 <= Number of nodes <= 100", sampleInput: "7 2 4 3\n5 6 4", expectedOutput: "7 8 0 7", hint: "Use two stacks to store digit values of l1 and l2 to process from least significant to most significant.", solution: "Pop values from stack, calculate sum and carry, and prepend new nodes to result list."
},

{
  id: 1502, title: "Remove Duplicates from Sorted List II", difficulty: "Medium", topic: "Linked List", companies: ["Google", "Meta", "Amazon"], description: "Given the head of a sorted linked list, delete all nodes that have duplicate numbers, leaving only distinct numbers from original list.", example: "Input: head = [1,2,3,3,4,4,5]\nOutput: [1,2,5]", constraints: "0 <= Number of nodes <= 300", sampleInput: "1 2 3 3 4 4 5", expectedOutput: "1 2 5", hint: "Use dummy head node. Check if curr.next.val == curr.next.next.val; if duplicate exists, skip all matching nodes.", solution: "Maintain prev pointer before sequence of duplicates. Skip all duplicate nodes until distinct value is reached."
},

{
  id: 1503, title: "Merge k Sorted Lists", difficulty: "Hard", topic: "Linked List", companies: ["Amazon", "Google", "Meta", "Microsoft"], description: "You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all into one sorted list.", example: "Input: lists = [[1,4,5],[1,3,4],[2,6]]\nOutput: [1,1,2,3,4,4,5,6]", constraints: "0 <= k <= 10^4\n0 <= total nodes <= 10^4", sampleInput: "1 4 5, 1 3 4, 2 6", expectedOutput: "1 1 2 3 4 4 5 6", hint: "Use Min-Heap (Priority Queue) to extract the smallest head node across all k lists in O(log k) time.", solution: "Push head of all non-empty lists to Min-Heap. Pop smallest, append to merged list, and push node.next into heap."
},

{
  id: 1504, title: "Delete Node in a Linked List", difficulty: "Easy", topic: "Linked List", companies: ["Adobe", "Apple", "Microsoft"], description: "There is a singly-linked list head and you are given a node to be deleted. You will not be given access to head, only the target node directly.", example: "Input: head = [4,5,1,9], node = 5\nOutput: [4,1,9]", constraints: "Target node is guaranteed not to be the tail node.", sampleInput: "4 5 1 9\n5", expectedOutput: "4 1 9", hint: "Copy the value of node.next into current node, then bypass node.next.", solution: "node.val = node.next.val; node.next = node.next.next; O(1) time and space."
},

{
  id: 1505, title: "Flatten a Multilevel Doubly Linked List", difficulty: "Medium", topic: "Linked List", companies: ["Amazon", "Meta", "Apple"], description: "Given a doubly linked list with next, prev, and child pointers, flatten the list so all nodes appear in a single-level doubly linked list.", example: "Input: head = [1,2,3,4,5,6,null,null,null,7,8]\nOutput: [1,2,3,7,8,4,5,6]", constraints: "0 <= Number of nodes <= 1000", sampleInput: "1 2 3 4 5 6", expectedOutput: "1 2 3 4 5 6", hint: "Traverse list. When curr has child, save curr.next to stack, connect child as curr.next, and update prev links.", solution: "Use iteration with stack or recursion to insert child sublists directly after parent nodes."
},

{
  id: 1506, title: "Rotate List", difficulty: "Medium", topic: "Linked List", companies: ["Google", "Amazon", "Microsoft"], description: "Given the head of a linked list, rotate the list to the right by k places.", example: "Input: head = [1,2,3,4,5], k = 2\nOutput: [4,5,1,2,3]", constraints: "0 <= Number of nodes <= 500\n0 <= k <= 2*10^9", sampleInput: "1 2 3 4 5\n2", expectedOutput: "4 5 1 2 3", hint: "Close list into ring (tail.next = head). Break ring at (len - k % len) node.", solution: "Compute length len. Connect tail to head. Advance (len - k % len) steps, set new head, and break next link."
},

{
  id: 1507, title: "Partition List", difficulty: "Medium", topic: "Linked List", companies: ["Amazon", "Meta", "Google"], description: "Given head of a linked list and value x, partition it such that nodes less than x come before nodes >= x. Preserve original relative order.", example: "Input: head = [1,4,3,2,5,2], x = 3\nOutput: [1,2,2,4,3,5]", constraints: "0 <= Number of nodes <= 200", sampleInput: "1 4 3 2 5 2\n3", expectedOutput: "1 2 2 4 3 5", hint: "Use two dummy lists: small and large. Append nodes based on val < x.", solution: "Traverse original list, append < x to small list, >= x to large list. Connect small.next = largeHead.next."
},

{
  id: 1508, title: "Reverse Linked List II", difficulty: "Medium", topic: "Linked List", companies: ["Meta", "Amazon", "Google"], description: "Given head of a linked list and integers left and right where left <= right, reverse nodes from position left to position right.", example: "Input: head = [1,2,3,4,5], left = 2, right = 4\nOutput: [1,4,3,2,5]", constraints: "1 <= left <= right <= n <= 500", sampleInput: "1 2 3 4 5\n2 4", expectedOutput: "1 4 3 2 5", hint: "Reach node before left. Sublist reversal for (right - left) steps using prev, curr, and temp pointers.", solution: "Maintain pre-left node pointer. Repeatedly move sublist nodes to front of sublist segment."
},

{
  id: 1509, title: "Delete Middle Node of Linked List", difficulty: "Medium", topic: "Linked List", companies: ["Amazon", "Meta"], description: "Given head of a linked list, delete middle node (floor(n/2) index) and return head.", example: "Input: head = [1,3,4,7,1,2,6]\nOutput: [1,3,4,1,2,6]", constraints: "1 <= Number of nodes <= 10^5", sampleInput: "1 3 4 7 1 2 6", expectedOutput: "1 3 4 1 2 6", hint: "Slow/fast pointers. Slow starts behind dummy node so slow stops right before middle node.", solution: "When fast reaches end, slow.next = slow.next.next."
},

{
  id: 1510, title: "Split Linked List in Parts", difficulty: "Medium", topic: "Linked List", companies: ["Amazon", "Google"], description: "Given head of a singly linked list and integer k, split list into k consecutive linked list parts with equal size as possible.", example: "Input: head = [1,2,3,4,5,6,7,8,9,10], k = 3\nOutput: [[1,2,3,4],[5,6,7],[8,9,10]]", constraints: "0 <= Number of nodes <= 1000\n1 <= k <= 50", sampleInput: "1 2 3 4 5 6 7 8 9 10\n3", expectedOutput: "parts created", hint: "Calculate length N. Base size N/k, remainder N%k. Give 1 extra node to first N%k parts.", solution: "Iterate k times. For each part, traverse required size, cut next pointer link, and store sublist head."
},

{
  id: 1511, title: "Double a Number Represented as Linked List", difficulty: "Medium", topic: "Linked List", companies: ["Amazon", "Meta"], description: "Given head of linked list representing a number without leading zeroes, double value and return head of modified list.", example: "Input: head = [1,8,9]\nOutput: [3,7,8]", constraints: "1 <= Number of nodes <= 10^4", sampleInput: "1 8 9", expectedOutput: "3 7 8", hint: "If head.val >= 5, add new node 1 at start. For each node, carry comes from next node >= 5.", solution: "Single pass without reversing list by checking if next node >= 5."
},

{
  id: 1512, title: "Design Linked List", difficulty: "Medium", topic: "Linked List", companies: ["Amazon", "Google", "Microsoft"], description: "Design implementation of Linked List supporting get, addAtHead, addAtTail, addAtIndex, deleteAtIndex.", example: "Input: addAtHead(1), addAtTail(3), addAtIndex(1,2), get(1)->2\nOutput: 2", constraints: "0 <= index, val <= 1000", sampleInput: "addAtHead(1), get(0)", expectedOutput: "1", hint: "Use doubly linked list with dummy head and tail sentinel nodes.", solution: "Doubly linked list allows O(1) head/tail insertions and O(min(k, N-k)) index traversals."
},

{
  id: 1513, title: "LFU Cache (Least Frequently Used)", difficulty: "Hard", topic: "Linked List", companies: ["Google", "Amazon", "Meta"], description: "Design and implement LFU Cache with O(1) average time complexity for get and put operations.", example: "Input: capacity = 2, put(1,1), put(2,2), get(1), put(3,3) evicts 2\nOutput: LFUCache initialized", constraints: "1 <= capacity <= 3000", sampleInput: "capacity = 2", expectedOutput: "LFUCache initialized", hint: "Maintain map of key -> node and map of frequency -> DoublyLinkedList.", solution: "Track minFrequency to evict least frequently used node in O(1) time when capacity is full."
},

{
  id: 1514, title: "Remove Linked List Elements", difficulty: "Easy", topic: "Linked List", companies: ["Amazon", "Microsoft"], description: "Given head of a linked list and an integer val, remove all nodes of linked list that has Node.val == val, and return new head.", example: "Input: head = [1,2,6,3,4,5,6], val = 6\nOutput: [1,2,3,4,5]", constraints: "0 <= Number of nodes <= 10^4", sampleInput: "1 2 6 3 4 5 6\n6", expectedOutput: "1 2 3 4 5", hint: "Use dummy node pointing to head. Traverse and bypass matching nodes.", solution: "dummy = new Node(0, head). While curr.next != null: if curr.next.val == val, curr.next = curr.next.next else curr = curr.next."
},

{
  id: 1515, title: "LRU Cache", difficulty: "Hard", topic: "Linked List", companies: ["Google", "Meta", "Amazon"], description: "Design a data structure following Least Recently Used (LRU) cache constraints. Implement get and put in O(1) average time.", example: "Input: capacity = 2, put(1,1), put(2,2), get(1)->1, put(3,3) evicts 2\nOutput: LRUCache initialized", constraints: "1 <= capacity <= 3000", sampleInput: "capacity = 2", expectedOutput: "LRUCache initialized", hint: "HashMap for O(1) access + Doubly Linked List for O(1) removal and insertion at head.", solution: "Move accessed nodes to head of DLL. Evict node right before tail DLL node when cache is full."
}
];
console.log(codingQuestions.length);
module.exports = codingQuestions;