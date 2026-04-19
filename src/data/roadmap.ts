export const roadmapTopics: any[] = [
  {
    name: 'I. Arrays & Hashing',
    description: 'Core array and hashing problems for Amazon-level preparation.',
    categories: [
      {
        name: 'Must-Do Array & Hashing Problems',
        description: 'Building blocks that appear in most interview rounds.',
        unlocked: true,
        problems: [
          { id: 217, title: 'Contains Duplicate', difficulty: 'Easy', url: 'https://leetcode.com/problems/contains-duplicate/', solved: false },
          { id: 1, title: 'Two Sum', difficulty: 'Easy', url: 'https://leetcode.com/problems/two-sum/', solved: false },
          { id: 242, title: 'Valid Anagram', difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-anagram/', solved: false },
          { id: 49, title: 'Group Anagrams', difficulty: 'Medium', url: 'https://leetcode.com/problems/group-anagrams/', solved: false },
          { id: 347, title: 'Top K Frequent Elements', difficulty: 'Medium', url: 'https://leetcode.com/problems/top-k-frequent-elements/', solved: false },
          { id: 238, title: 'Product of Array Except Self', difficulty: 'Medium', url: 'https://leetcode.com/problems/product-of-array-except-self/', solved: false },
          { id: 36, title: 'Valid Sudoku', difficulty: 'Medium', url: 'https://leetcode.com/problems/valid-sudoku/', solved: false },
          { id: 128, title: 'Longest Consecutive Sequence', difficulty: 'Hard', url: 'https://leetcode.com/problems/longest-consecutive-sequence/', solved: false },
        ]
      }
    ]
  },
  {
    name: 'II. Two Pointers & Sliding Window',
    description: 'Pointer-driven array and string problems with window or collision strategies.',
    categories: [
      {
        name: 'Pointer Patterns',
        description: 'Problems that benefit from bidirectional or sliding window techniques.',
        unlocked: true,
        problems: [
          { id: 125, title: 'Valid Palindrome', difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-palindrome/', solved: false },
          { id: 167, title: 'Two Sum II - Input Array Is Sorted', difficulty: 'Medium', url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/', solved: false },
          { id: 15, title: '3Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/3sum/', solved: false },
          { id: 11, title: 'Container With Most Water', difficulty: 'Medium', url: 'https://leetcode.com/problems/container-with-most-water/', solved: false },
          { id: 42, title: 'Trapping Rain Water', difficulty: 'Hard', url: 'https://leetcode.com/problems/trapping-rain-water/', solved: false },
          { id: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/', solved: false },
          { id: 424, title: 'Longest Repeating Character Replacement', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-repeating-character-replacement/', solved: false },
          { id: 76, title: 'Minimum Window Substring', difficulty: 'Hard', url: 'https://leetcode.com/problems/minimum-window-substring/', solved: false },
          { id: 567, title: 'Permutation in String', difficulty: 'Medium', url: 'https://leetcode.com/problems/permutation-in-string/', solved: false },
          { id: 1004, title: 'Max Consecutive Ones III', difficulty: 'Medium', url: 'https://leetcode.com/problems/max-consecutive-ones-iii/', solved: false },
        ]
      }
    ]
  },
  {
    name: 'III. Stacks & Monotonic Patterns',
    description: 'Stack-based patterns and monotonic structures for controlled state transitions.',
    categories: [
      {
        name: 'Stack and Monotonic Stack Practice',
        description: 'Template problems that rely on stack behavior or monotonic order.',
        unlocked: true,
        problems: [
          { id: 20, title: 'Valid Parentheses', difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-parentheses/', solved: false },
          { id: 155, title: 'Min Stack', difficulty: 'Medium', url: 'https://leetcode.com/problems/min-stack/', solved: false },
          { id: 150, title: 'Evaluate Reverse Polish Notation', difficulty: 'Medium', url: 'https://leetcode.com/problems/evaluate-reverse-polish-notation/', solved: false },
          { id: 739, title: 'Daily Temperatures', difficulty: 'Medium', url: 'https://leetcode.com/problems/daily-temperatures/', solved: false },
          { id: 496, title: 'Next Greater Element I', difficulty: 'Easy', url: 'https://leetcode.com/problems/next-greater-element-i/', solved: false },
          { id: 84, title: 'Largest Rectangle in Histogram', difficulty: 'Hard', url: 'https://leetcode.com/problems/largest-rectangle-in-histogram/', solved: false },
          { id: 85, title: 'Maximal Rectangle', difficulty: 'Hard', url: 'https://leetcode.com/problems/maximal-rectangle/', solved: false },
        ]
      }
    ]
  },
  {
    name: 'IV. Binary Search',
    description: 'Binary search patterns for sorted data and search-space reduction.',
    categories: [
      {
        name: 'Binary Search Essentials',
        description: 'Classic binary search and search-space optimization problems.',
        unlocked: true,
        problems: [
          { id: 704, title: 'Binary Search', difficulty: 'Easy', url: 'https://leetcode.com/problems/binary-search/', solved: false },
          { id: 74, title: 'Search a 2D Matrix', difficulty: 'Medium', url: 'https://leetcode.com/problems/search-a-2d-matrix/', solved: false },
          { id: 875, title: 'Koko Eating Bananas', difficulty: 'Medium', url: 'https://leetcode.com/problems/koko-eating-bananas/', solved: false },
          { id: 153, title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/', solved: false },
          { id: 33, title: 'Search in Rotated Sorted Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/', solved: false },
          { id: 4, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', url: 'https://leetcode.com/problems/median-of-two-sorted-arrays/', solved: false },
          { id: 35, title: 'Search Insert Position', difficulty: 'Easy', url: 'https://leetcode.com/problems/search-insert-position/', solved: false },
        ]
      }
    ]
  },
  {
    name: 'V. Linked Lists',
    description: 'Linked list fundamentals and pointer-based patterns.',
    categories: [
      {
        name: 'Core Linked List Problems',
        description: 'Essential node-based pointer problems for interviews.',
        unlocked: true,
        problems: [
          { id: 206, title: 'Reverse Linked List', difficulty: 'Easy', url: 'https://leetcode.com/problems/reverse-linked-list/', solved: false },
          { id: 21, title: 'Merge Two Sorted Lists', difficulty: 'Easy', url: 'https://leetcode.com/problems/merge-two-sorted-lists/', solved: false },
          { id: 141, title: 'Linked List Cycle', difficulty: 'Easy', url: 'https://leetcode.com/problems/linked-list-cycle/', solved: false },
          { id: 143, title: 'Reorder List', difficulty: 'Medium', url: 'https://leetcode.com/problems/reorder-list/', solved: false },
          { id: 19, title: 'Remove Nth Node From End of List', difficulty: 'Medium', url: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/', solved: false },
          { id: 138, title: 'Copy List with Random Pointer', difficulty: 'Medium', url: 'https://leetcode.com/problems/copy-list-with-random-pointer/', solved: false },
          { id: 2, title: 'Add Two Numbers', difficulty: 'Medium', url: 'https://leetcode.com/problems/add-two-numbers/', solved: false },
          { id: 287, title: 'Find the Duplicate Number', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-the-duplicate-number/', solved: false },
        ]
      }
    ]
  },
  {
    name: 'VI. Trees & Graphs',
    description: 'Tree and graph problems used in system design and interview rounds.',
    categories: [
      {
        name: 'Tree and Graph Essentials',
        description: 'Core BFS/DFS and tree traversal problems.',
        unlocked: true,
        problems: [
          { id: 226, title: 'Invert Binary Tree', difficulty: 'Easy', url: 'https://leetcode.com/problems/invert-binary-tree/', solved: false },
          { id: 104, title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/', solved: false },
          { id: 100, title: 'Same Tree', difficulty: 'Easy', url: 'https://leetcode.com/problems/same-tree/', solved: false },
          { id: 102, title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/', solved: false },
          { id: 230, title: 'Kth Smallest Element in a BST', difficulty: 'Medium', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/', solved: false },
          { id: 235, title: 'Lowest Common Ancestor of a BST', difficulty: 'Medium', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/', solved: false },
          { id: 200, title: 'Number of Islands', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-islands/', solved: false },
          { id: 133, title: 'Clone Graph', difficulty: 'Medium', url: 'https://leetcode.com/problems/clone-graph/', solved: false },
          { id: 207, title: 'Course Schedule', difficulty: 'Medium', url: 'https://leetcode.com/problems/course-schedule/', solved: false },
          { id: 210, title: 'Course Schedule II', difficulty: 'Medium', url: 'https://leetcode.com/problems/course-schedule-ii/', solved: false },
          { id: 994, title: 'Rotting Oranges', difficulty: 'Medium', url: 'https://leetcode.com/problems/rotting-oranges/', solved: false },
        ]
      }
    ]
  },
  {
    name: 'VII. Dynamic Programming & Greedy',
    description: 'Optimization patterns for time and space tradeoffs.',
    categories: [
      {
        name: 'DP and Greedy Must-Do Problems',
        description: 'Common DP and greedy problem families for interviews.',
        unlocked: true,
        problems: [
          { id: 70, title: 'Climbing Stairs', difficulty: 'Easy', url: 'https://leetcode.com/problems/climbing-stairs/', solved: false },
          { id: 198, title: 'House Robber', difficulty: 'Medium', url: 'https://leetcode.com/problems/house-robber/', solved: false },
          { id: 213, title: 'House Robber II', difficulty: 'Medium', url: 'https://leetcode.com/problems/house-robber-ii/', solved: false },
          { id: 5, title: 'Longest Palindromic Substring', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-palindromic-substring/', solved: false },
          { id: 647, title: 'Palindromic Substrings', difficulty: 'Medium', url: 'https://leetcode.com/problems/palindromic-substrings/', solved: false },
          { id: 300, title: 'Longest Increasing Subsequence', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-increasing-subsequence/', solved: false },
          { id: 1143, title: 'Longest Common Subsequence', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-common-subsequence/', solved: false },
          { id: 62, title: 'Unique Paths', difficulty: 'Medium', url: 'https://leetcode.com/problems/unique-paths/', solved: false },
          { id: 55, title: 'Jump Game', difficulty: 'Medium', url: 'https://leetcode.com/problems/jump-game/', solved: false },
          { id: 45, title: 'Jump Game II', difficulty: 'Medium', url: 'https://leetcode.com/problems/jump-game-ii/', solved: false },
          { id: 134, title: 'Gas Station', difficulty: 'Medium', url: 'https://leetcode.com/problems/gas-station/', solved: false },
        ]
      }
    ]
  },
  {
    name: 'VIII. Advanced',
    description: 'Advanced array patterns using prefix sums, line sweep, and heaps.',
    categories: [
      {
        name: 'Advanced Array Patterns',
        description: 'Must-do prefix sum and heap problems for senior-level interviews.',
        unlocked: true,
        problems: [
          { id: 560, title: 'Subarray Sum Equals K', difficulty: 'Medium', url: 'https://leetcode.com/problems/subarray-sum-equals-k/', solved: false },
          { id: 525, title: 'Contiguous Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/contiguous-array/', solved: false },
          { id: 974, title: 'Subarray Sums Divisible by K', difficulty: 'Medium', url: 'https://leetcode.com/problems/subarray-sums-divisible-by-k/', solved: false },
          { id: 1094, title: 'Car Pooling', difficulty: 'Medium', url: 'https://leetcode.com/problems/car-pooling/', solved: false },
          { id: 215, title: 'Kth Largest Element in an Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/', solved: false },
          { id: 295, title: 'Find Median from Data Stream', difficulty: 'Hard', url: 'https://leetcode.com/problems/find-median-from-data-stream/', solved: false },
          { id: 239, title: 'Sliding Window Maximum', difficulty: 'Hard', url: 'https://leetcode.com/problems/sliding-window-maximum/', solved: false },
        ]
      }
    ]
  }
]
