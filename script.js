// 90-day DSA roadmap. Each day has four LeetCode assignments.
// The same problem can appear more than once for deliberate revision.
const modules = [
  ["Arrays", [
    ["Array fundamentals", [["Two Sum","Easy","two-sum"],["Remove Duplicates from Sorted Array","Easy","remove-duplicates-from-sorted-array"],["Remove Element","Easy","remove-element"],["Search Insert Position","Easy","search-insert-position"]]],
    ["Array manipulation", [["Plus One","Easy","plus-one"],["Merge Sorted Array","Easy","merge-sorted-array"],["Move Zeroes","Easy","move-zeroes"],["Majority Element","Easy","majority-element"]]],
    ["Array searching", [["Contains Duplicate","Easy","contains-duplicate"],["Missing Number","Easy","missing-number"],["Single Number","Easy","single-number"],["Find All Numbers Disappeared in an Array","Easy","find-all-numbers-disappeared-in-an-array"]]],
    ["Prefix sums", [["Running Sum of 1d Array","Easy","running-sum-of-1d-array"],["Find Pivot Index","Easy","find-pivot-index"],["Range Sum Query - Immutable","Easy","range-sum-query-immutable"],["Product of Array Except Self","Medium","product-of-array-except-self"]]],
    ["Kadane and subarrays", [["Maximum Subarray","Medium","maximum-subarray"],["Maximum Product Subarray","Medium","maximum-product-subarray"],["Best Time to Buy and Sell Stock","Easy","best-time-to-buy-and-sell-stock"],["Maximum Sum Circular Subarray","Medium","maximum-sum-circular-subarray"]]],
    ["Two-dimensional arrays", [["Transpose Matrix","Easy","transpose-matrix"],["Reshape the Matrix","Easy","reshape-the-matrix"],["Set Matrix Zeroes","Medium","set-matrix-zeroes"],["Spiral Matrix","Medium","spiral-matrix"]]],
    ["Array challenge", [["3Sum","Medium","3sum"],["Container With Most Water","Medium","container-with-most-water"],["Trapping Rain Water","Hard","trapping-rain-water"],["First Missing Positive","Hard","first-missing-positive"]]]
  ]],
  ["Strings", [
    ["String fundamentals", [["Valid Anagram","Easy","valid-anagram"],["Valid Palindrome","Easy","valid-palindrome"],["Reverse String","Easy","reverse-string"],["Longest Common Prefix","Easy","longest-common-prefix"]]],
    ["Character counting", [["First Unique Character in a String","Easy","first-unique-character-in-a-string"],["Ransom Note","Easy","ransom-note"],["Is Subsequence","Easy","is-subsequence"],["Find the Index of the First Occurrence in a String","Easy","find-the-index-of-the-first-occurrence-in-a-string"]]],
    ["Palindromes", [["Valid Palindrome II","Easy","valid-palindrome-ii"],["Palindrome Number","Easy","palindrome-number"],["Longest Palindromic Substring","Medium","longest-palindromic-substring"],["Palindromic Substrings","Medium","palindromic-substrings"]]],
    ["String grouping", [["Group Anagrams","Medium","group-anagrams"],["Sort Characters By Frequency","Medium","sort-characters-by-frequency"],["String Compression","Medium","string-compression"],["Encode and Decode Strings","Medium","encode-and-decode-strings"]]],
    ["Substring patterns", [["Longest Substring Without Repeating Characters","Medium","longest-substring-without-repeating-characters"],["Longest Repeating Character Replacement","Medium","longest-repeating-character-replacement"],["Permutation in String","Medium","permutation-in-string"],["Find All Anagrams in a String","Medium","find-all-anagrams-in-a-string"]]],
    ["String construction", [["Count and Say","Medium","count-and-say"],["Zigzag Conversion","Medium","zigzag-conversion"],["Multiply Strings","Medium","multiply-strings"],["Compare Version Numbers","Medium","compare-version-numbers"]]],
    ["String challenge", [["Simplify Path","Medium","simplify-path"],["Minimum Window Substring","Hard","minimum-window-substring"],["Text Justification","Hard","text-justification"],["Longest Duplicate Substring","Hard","longest-duplicate-substring"]]]
  ]],
  ["Hashing, Two Pointers & Sliding Window", [
    ["Hash map patterns", [["Contains Duplicate II","Easy","contains-duplicate-ii"],["Intersection of Two Arrays","Easy","intersection-of-two-arrays"],["Intersection of Two Arrays II","Easy","intersection-of-two-arrays-ii"],["Subarray Sum Equals K","Medium","subarray-sum-equals-k"]]],
    ["Two pointers", [["Squares of a Sorted Array","Easy","squares-of-a-sorted-array"],["Two Sum II","Medium","two-sum-ii-input-array-is-sorted"],["3Sum Closest","Medium","3sum-closest"],["Sort Colors","Medium","sort-colors"]]],
    ["Fixed sliding window", [["Maximum Average Subarray I","Easy","maximum-average-subarray-i"],["Maximum Number of Vowels in a Substring of Given Length","Medium","maximum-number-of-vowels-in-a-substring-of-given-length"],["Find All Anagrams in a String","Medium","find-all-anagrams-in-a-string"],["Permutation in String","Medium","permutation-in-string"]]],
    ["Variable sliding window", [["Minimum Size Subarray Sum","Medium","minimum-size-subarray-sum"],["Max Consecutive Ones III","Medium","max-consecutive-ones-iii"],["Fruit Into Baskets","Medium","fruit-into-baskets"],["Longest Subarray of 1's After Deleting One Element","Medium","longest-subarray-of-1s-after-deleting-one-element"]]],
    ["Hashing applications", [["Happy Number","Easy","happy-number"],["Isomorphic Strings","Easy","isomorphic-strings"],["Word Pattern","Easy","word-pattern"],["Longest Consecutive Sequence","Medium","longest-consecutive-sequence"]]],
    ["Prefix sum and hashing", [["Contiguous Array","Medium","contiguous-array"],["Subarray Sums Divisible by K","Medium","subarray-sums-divisible-by-k"],["Continuous Subarray Sum","Medium","continuous-subarray-sum"],["Count Number of Nice Subarrays","Medium","count-number-of-nice-subarrays"]]],
    ["Advanced windows", [["Sliding Window Maximum","Hard","sliding-window-maximum"],["Substring with Concatenation of All Words","Hard","substring-with-concatenation-of-all-words"],["Minimum Window Substring","Hard","minimum-window-substring"],["Shortest Subarray with Sum at Least K","Hard","shortest-subarray-with-sum-at-least-k"]]]
  ]],
  ["Sorting & Binary Search", [
    ["Sorting basics", [["Sort an Array","Medium","sort-an-array"],["Relative Sort Array","Easy","relative-sort-array"],["Height Checker","Easy","height-checker"],["Sort Colors","Medium","sort-colors"]]],
    ["Binary search basics", [["Binary Search","Easy","binary-search"],["Search a 2D Matrix","Medium","search-a-2d-matrix"],["Find First and Last Position of Element in Sorted Array","Medium","find-first-and-last-position-of-element-in-sorted-array"],["Search in Rotated Sorted Array","Medium","search-in-rotated-sorted-array"]]],
    ["Rotated arrays and peaks", [["Find Minimum in Rotated Sorted Array","Medium","find-minimum-in-rotated-sorted-array"],["Search in Rotated Sorted Array II","Medium","search-in-rotated-sorted-array-ii"],["Find Peak Element","Medium","find-peak-element"],["Find the Duplicate Number","Medium","find-the-duplicate-number"]]],
    ["Binary search on answer", [["Sqrt(x)","Easy","sqrtx"],["Koko Eating Bananas","Medium","koko-eating-bananas"],["Capacity To Ship Packages Within D Days","Medium","capacity-to-ship-packages-within-d-days"],["Minimum Number of Days to Make m Bouquets","Medium","minimum-number-of-days-to-make-m-bouquets"]]],
    ["Advanced binary search", [["Median of Two Sorted Arrays","Hard","median-of-two-sorted-arrays"],["Split Array Largest Sum","Hard","split-array-largest-sum"],["Find K-th Smallest Pair Distance","Hard","find-k-th-smallest-pair-distance"],["Time Based Key-Value Store","Medium","time-based-key-value-store"]]],
    ["Sorting applications", [["Kth Largest Element in an Array","Medium","kth-largest-element-in-an-array"],["Top K Frequent Elements","Medium","top-k-frequent-elements"],["Find K Closest Elements","Medium","find-k-closest-elements"],["Wiggle Sort II","Medium","wiggle-sort-ii"]]],
    ["Search challenge", [["Search a 2D Matrix II","Medium","search-a-2d-matrix-ii"],["Successful Pairs of Spells and Potions","Medium","successful-pairs-of-spells-and-potions"],["H-Index","Medium","h-index"],["Largest Number","Medium","largest-number"]]]
  ]],
  ["Linked Lists", [
    ["Linked list basics", [["Reverse Linked List","Easy","reverse-linked-list"],["Middle of the Linked List","Easy","middle-of-the-linked-list"],["Linked List Cycle","Easy","linked-list-cycle"],["Merge Two Sorted Lists","Easy","merge-two-sorted-lists"]]],
    ["Fast and slow pointers", [["Remove Nth Node From End of List","Medium","remove-nth-node-from-end-of-list"],["Palindrome Linked List","Easy","palindrome-linked-list"],["Intersection of Two Linked Lists","Easy","intersection-of-two-linked-lists"],["Linked List Cycle II","Medium","linked-list-cycle-ii"]]],
    ["Rearranging lists", [["Swap Nodes in Pairs","Medium","swap-nodes-in-pairs"],["Rotate List","Medium","rotate-list"],["Odd Even Linked List","Medium","odd-even-linked-list"],["Partition List","Medium","partition-list"]]],
    ["Sorting and merging", [["Sort List","Medium","sort-list"],["Merge k Sorted Lists","Hard","merge-k-sorted-lists"],["Insertion Sort List","Medium","insertion-sort-list"],["Merge Two Sorted Lists","Easy","merge-two-sorted-lists"]]],
    ["Complex linked lists", [["Add Two Numbers","Medium","add-two-numbers"],["Copy List with Random Pointer","Medium","copy-list-with-random-pointer"],["Reorder List","Medium","reorder-list"],["Flatten a Multilevel Doubly Linked List","Medium","flatten-a-multilevel-doubly-linked-list"]]],
    ["Pointer challenges", [["Reverse Linked List II","Medium","reverse-linked-list-ii"],["Remove Duplicates from Sorted List II","Medium","remove-duplicates-from-sorted-list-ii"],["Delete Node in a Linked List","Medium","delete-node-in-a-linked-list"],["Design Linked List","Medium","design-linked-list"]]],
    ["Linked list design", [["LRU Cache","Medium","lru-cache"],["LFU Cache","Hard","lfu-cache"],["Reverse Nodes in k-Group","Hard","reverse-nodes-in-k-group"],["Design Browser History","Medium","design-browser-history"]]]
  ]],
  ["Stacks & Queues", [
    ["Stack fundamentals", [["Valid Parentheses","Easy","valid-parentheses"],["Implement Stack using Queues","Easy","implement-stack-using-queues"],["Implement Queue using Stacks","Easy","implement-queue-using-stacks"],["Min Stack","Medium","min-stack"]]],
    ["Monotonic stack", [["Next Greater Element I","Easy","next-greater-element-i"],["Daily Temperatures","Medium","daily-temperatures"],["Next Greater Element II","Medium","next-greater-element-ii"],["Online Stock Span","Medium","online-stock-span"]]],
    ["Stack applications", [["Evaluate Reverse Polish Notation","Medium","evaluate-reverse-polish-notation"],["Decode String","Medium","decode-string"],["Simplify Path","Medium","simplify-path"],["Asteroid Collision","Medium","asteroid-collision"]]],
    ["Queue and deque", [["Number of Recent Calls","Easy","number-of-recent-calls"],["Design Circular Queue","Medium","design-circular-queue"],["Sliding Window Maximum","Hard","sliding-window-maximum"],["Dota2 Senate","Medium","dota2-senate"]]],
    ["Histogram patterns", [["Largest Rectangle in Histogram","Hard","largest-rectangle-in-histogram"],["Maximal Rectangle","Hard","maximal-rectangle"],["Remove K Digits","Medium","remove-k-digits"],["132 Pattern","Medium","132-pattern"]]],
    ["Expression problems", [["Basic Calculator","Hard","basic-calculator"],["Basic Calculator II","Medium","basic-calculator-ii"],["Score of Parentheses","Medium","score-of-parentheses"],["Valid Parenthesis String","Medium","valid-parenthesis-string"]]],
    ["Stack and queue challenge", [["Trapping Rain Water","Hard","trapping-rain-water"],["Shortest Subarray with Sum at Least K","Hard","shortest-subarray-with-sum-at-least-k"],["Maximum Frequency Stack","Hard","maximum-frequency-stack"],["Design Front Middle Back Queue","Medium","design-front-middle-back-queue"]]]
  ]],
  ["Recursion & Backtracking", [
    ["Recursion basics", [["Fibonacci Number","Easy","fibonacci-number"],["Power of Two","Easy","power-of-two"],["Pow(x, n)","Medium","powx-n"],["Reverse String","Easy","reverse-string"]]],
    ["Subsets", [["Subsets","Medium","subsets"],["Subsets II","Medium","subsets-ii"],["Combination Sum","Medium","combination-sum"],["Combination Sum II","Medium","combination-sum-ii"]]],
    ["Permutations", [["Permutations","Medium","permutations"],["Permutations II","Medium","permutations-ii"],["Letter Combinations of a Phone Number","Medium","letter-combinations-of-a-phone-number"],["Generate Parentheses","Medium","generate-parentheses"]]],
    ["Grid backtracking", [["Word Search","Medium","word-search"],["Unique Paths III","Hard","unique-paths-iii"],["Path with Maximum Gold","Medium","path-with-maximum-gold"],["Sudoku Solver","Hard","sudoku-solver"]]],
    ["Partitioning", [["Combination Sum III","Medium","combination-sum-iii"],["Palindrome Partitioning","Medium","palindrome-partitioning"],["Restore IP Addresses","Medium","restore-ip-addresses"],["Split a String Into the Max Number of Unique Substrings","Medium","split-a-string-into-the-max-number-of-unique-substrings"]]],
    ["Advanced backtracking", [["N-Queens","Hard","n-queens"],["N-Queens II","Hard","n-queens-ii"],["Word Search II","Hard","word-search-ii"],["Expression Add Operators","Hard","expression-add-operators"]]],
    ["Backtracking challenge", [["Partition to K Equal Sum Subsets","Medium","partition-to-k-equal-sum-subsets"],["Matchsticks to Square","Medium","matchsticks-to-square"],["Beautiful Arrangement","Medium","beautiful-arrangement"],["Shopping Offers","Medium","shopping-offers"]]]
  ]],
  ["Binary Trees", [
    ["Tree fundamentals", [["Maximum Depth of Binary Tree","Easy","maximum-depth-of-binary-tree"],["Invert Binary Tree","Easy","invert-binary-tree"],["Same Tree","Easy","same-tree"],["Symmetric Tree","Easy","symmetric-tree"]]],
    ["Tree traversals", [["Binary Tree Inorder Traversal","Easy","binary-tree-inorder-traversal"],["Binary Tree Preorder Traversal","Easy","binary-tree-preorder-traversal"],["Binary Tree Postorder Traversal","Easy","binary-tree-postorder-traversal"],["Binary Tree Level Order Traversal","Medium","binary-tree-level-order-traversal"]]],
    ["Tree properties", [["Balanced Binary Tree","Easy","balanced-binary-tree"],["Diameter of Binary Tree","Easy","diameter-of-binary-tree"],["Minimum Depth of Binary Tree","Easy","minimum-depth-of-binary-tree"],["Count Complete Tree Nodes","Easy","count-complete-tree-nodes"]]],
    ["Tree construction", [["Construct Binary Tree from Preorder and Inorder Traversal","Medium","construct-binary-tree-from-preorder-and-inorder-traversal"],["Construct Binary Tree from Inorder and Postorder Traversal","Medium","construct-binary-tree-from-inorder-and-postorder-traversal"],["Convert Sorted Array to Binary Search Tree","Easy","convert-sorted-array-to-binary-search-tree"],["Serialize and Deserialize Binary Tree","Hard","serialize-and-deserialize-binary-tree"]]],
    ["Tree paths", [["Path Sum","Easy","path-sum"],["Path Sum II","Medium","path-sum-ii"],["Binary Tree Maximum Path Sum","Hard","binary-tree-maximum-path-sum"],["Sum Root to Leaf Numbers","Medium","sum-root-to-leaf-numbers"]]],
    ["Advanced tree patterns", [["Lowest Common Ancestor of a Binary Tree","Medium","lowest-common-ancestor-of-a-binary-tree"],["Binary Tree Right Side View","Medium","binary-tree-right-side-view"],["Binary Tree Zigzag Level Order Traversal","Medium","binary-tree-zigzag-level-order-traversal"],["Vertical Order Traversal of a Binary Tree","Hard","vertical-order-traversal-of-a-binary-tree"]]],
    ["Tree challenge", [["Flatten Binary Tree to Linked List","Medium","flatten-binary-tree-to-linked-list"],["Populating Next Right Pointers in Each Node","Medium","populating-next-right-pointers-in-each-node"],["All Nodes Distance K in Binary Tree","Medium","all-nodes-distance-k-in-binary-tree"],["Maximum Width of Binary Tree","Medium","maximum-width-of-binary-tree"]]]
  ]],
  ["BST, Heaps & Tries", [
    ["BST fundamentals", [["Search in a Binary Search Tree","Easy","search-in-a-binary-search-tree"],["Insert into a Binary Search Tree","Medium","insert-into-a-binary-search-tree"],["Validate Binary Search Tree","Medium","validate-binary-search-tree"],["Minimum Absolute Difference in BST","Easy","minimum-absolute-difference-in-bst"]]],
    ["BST operations", [["Delete Node in a BST","Medium","delete-node-in-a-bst"],["Kth Smallest Element in a BST","Medium","kth-smallest-element-in-a-bst"],["Lowest Common Ancestor of a BST","Medium","lowest-common-ancestor-of-a-binary-search-tree"],["Convert BST to Greater Tree","Medium","convert-bst-to-greater-tree"]]],
    ["Heap fundamentals", [["Kth Largest Element in an Array","Medium","kth-largest-element-in-an-array"],["Last Stone Weight","Easy","last-stone-weight"],["K Closest Points to Origin","Medium","k-closest-points-to-origin"],["Find K Pairs with Smallest Sums","Medium","find-k-pairs-with-smallest-sums"]]],
    ["Advanced heaps", [["Find Median from Data Stream","Hard","find-median-from-data-stream"],["Task Scheduler","Medium","task-scheduler"],["Reorganize String","Medium","reorganize-string"],["IPO","Hard","ipo"]]],
    ["Trie fundamentals", [["Implement Trie (Prefix Tree)","Medium","implement-trie-prefix-tree"],["Design Add and Search Words Data Structure","Medium","design-add-and-search-words-data-structure"],["Replace Words","Medium","replace-words"],["Map Sum Pairs","Medium","map-sum-pairs"]]],
    ["Advanced trie", [["Word Search II","Hard","word-search-ii"],["Search Suggestions System","Medium","search-suggestions-system"],["Maximum XOR of Two Numbers in an Array","Medium","maximum-xor-of-two-numbers-in-an-array"],["Longest Word in Dictionary","Medium","longest-word-in-dictionary"]]],
    ["BST and heap challenge", [["Smallest Range Covering Elements from K Lists","Hard","smallest-range-covering-elements-from-k-lists"],["Kth Largest Element in a Stream","Easy","kth-largest-element-in-a-stream"],["Design Twitter","Medium","design-twitter"],["Find K-th Smallest Pair Distance","Hard","find-k-th-smallest-pair-distance"]]]
  ]],
  ["Graphs", [
    ["Graph fundamentals", [["Find if Path Exists in Graph","Easy","find-if-path-exists-in-graph"],["Number of Provinces","Medium","number-of-provinces"],["Find the Town Judge","Easy","find-the-town-judge"],["Keys and Rooms","Medium","keys-and-rooms"]]],
    ["Breadth-first search", [["Shortest Path in Binary Matrix","Medium","shortest-path-in-binary-matrix"],["Rotting Oranges","Medium","rotting-oranges"],["01 Matrix","Medium","01-matrix"],["Nearest Exit from Entrance in Maze","Medium","nearest-exit-from-entrance-in-maze"]]],
    ["Depth-first search", [["Max Area of Island","Medium","max-area-of-island"],["Number of Islands","Medium","number-of-islands"],["Surrounded Regions","Medium","surrounded-regions"],["Pacific Atlantic Water Flow","Medium","pacific-atlantic-water-flow"]]],
    ["Topological sorting", [["Course Schedule","Medium","course-schedule"],["Course Schedule II","Medium","course-schedule-ii"],["Find Eventual Safe States","Medium","find-eventual-safe-states"],["Minimum Height Trees","Medium","minimum-height-trees"]]],
    ["Union Find", [["Redundant Connection","Medium","redundant-connection"],["Accounts Merge","Medium","accounts-merge"],["Number of Connected Components in an Undirected Graph","Medium","number-of-connected-components-in-an-undirected-graph"],["Satisfiability of Equality Equations","Medium","satisfiability-of-equality-equations"]]],
    ["Shortest paths", [["Network Delay Time","Medium","network-delay-time"],["Path With Minimum Effort","Medium","path-with-minimum-effort"],["Cheapest Flights Within K Stops","Medium","cheapest-flights-within-k-stops"],["Path with Maximum Probability","Medium","path-with-maximum-probability"]]],
    ["Advanced graph problems", [["Word Ladder","Hard","word-ladder"],["Alien Dictionary","Hard","alien-dictionary"],["Critical Connections in a Network","Hard","critical-connections-in-a-network"],["Reconstruct Itinerary","Hard","reconstruct-itinerary"]]]
  ]],
  ["Dynamic Programming", [
    ["DP fundamentals", [["Climbing Stairs","Easy","climbing-stairs"],["Min Cost Climbing Stairs","Easy","min-cost-climbing-stairs"],["Fibonacci Number","Easy","fibonacci-number"],["N-th Tribonacci Number","Easy","n-th-tribonacci-number"]]],
    ["One-dimensional DP", [["House Robber","Medium","house-robber"],["House Robber II","Medium","house-robber-ii"],["Delete and Earn","Medium","delete-and-earn"],["Decode Ways","Medium","decode-ways"]]],
    ["Grid DP", [["Unique Paths","Medium","unique-paths"],["Unique Paths II","Medium","unique-paths-ii"],["Minimum Path Sum","Medium","minimum-path-sum"],["Triangle","Medium","triangle"]]],
    ["Knapsack patterns", [["Partition Equal Subset Sum","Medium","partition-equal-subset-sum"],["Target Sum","Medium","target-sum"],["Coin Change","Medium","coin-change"],["Coin Change II","Medium","coin-change-2"]]],
    ["Subsequence DP", [["Longest Increasing Subsequence","Medium","longest-increasing-subsequence"],["Longest Common Subsequence","Medium","longest-common-subsequence"],["Longest Palindromic Subsequence","Medium","longest-palindromic-subsequence"],["Edit Distance","Medium","edit-distance"]]],
    ["String and interval DP", [["Word Break","Medium","word-break"],["Word Break II","Hard","word-break-ii"],["Distinct Subsequences","Hard","distinct-subsequences"],["Burst Balloons","Hard","burst-balloons"]]],
    ["Advanced DP", [["Regular Expression Matching","Hard","regular-expression-matching"],["Wildcard Matching","Hard","wildcard-matching"],["Best Time to Buy and Sell Stock III","Hard","best-time-to-buy-and-sell-stock-iii"],["Best Time to Buy and Sell Stock IV","Hard","best-time-to-buy-and-sell-stock-iv"]]]
  ]],
  ["Greedy, Intervals & Bit Manipulation", [
    ["Greedy fundamentals", [["Assign Cookies","Easy","assign-cookies"],["Lemonade Change","Easy","lemonade-change"],["Jump Game","Medium","jump-game"],["Jump Game II","Medium","jump-game-ii"]]],
    ["Interval patterns", [["Merge Intervals","Medium","merge-intervals"],["Insert Interval","Medium","insert-interval"],["Non-overlapping Intervals","Medium","non-overlapping-intervals"],["Meeting Rooms II","Medium","meeting-rooms-ii"]]],
    ["Greedy scheduling", [["Gas Station","Medium","gas-station"],["Partition Labels","Medium","partition-labels"],["Task Scheduler","Medium","task-scheduler"],["Minimum Number of Arrows to Burst Balloons","Medium","minimum-number-of-arrows-to-burst-balloons"]]],
    ["Bit manipulation basics", [["Number of 1 Bits","Easy","number-of-1-bits"],["Counting Bits","Easy","counting-bits"],["Reverse Bits","Easy","reverse-bits"],["Missing Number","Easy","missing-number"]]],
    ["Advanced bit manipulation", [["Single Number II","Medium","single-number-ii"],["Single Number III","Medium","single-number-iii"],["Sum of Two Integers","Medium","sum-of-two-integers"],["Bitwise AND of Numbers Range","Medium","bitwise-and-of-numbers-range"]]],
    ["Greedy challenge", [["Candy","Hard","candy"],["Queue Reconstruction by Height","Medium","queue-reconstruction-by-height"],["Wiggle Subsequence","Medium","wiggle-subsequence"],["Maximum Length of Pair Chain","Medium","maximum-length-of-pair-chain"]]],
    ["Mixed greedy patterns", [["Hand of Straights","Medium","hand-of-straights"],["Boats to Save People","Medium","boats-to-save-people"],["Minimum Number of Refueling Stops","Hard","minimum-number-of-refueling-stops"],["Create Maximum Number","Hard","create-maximum-number"]]]
  ]],
  ["Advanced Algorithms & Interview Practice", [
    ["Advanced arrays", [["Median of Two Sorted Arrays","Hard","median-of-two-sorted-arrays"],["Trapping Rain Water","Hard","trapping-rain-water"],["First Missing Positive","Hard","first-missing-positive"],["Maximum Gap","Medium","maximum-gap"]]],
    ["Advanced graph problems", [["Word Ladder II","Hard","word-ladder-ii"],["Swim in Rising Water","Hard","swim-in-rising-water"],["Shortest Path Visiting All Nodes","Hard","shortest-path-visiting-all-nodes"],["Bus Routes","Hard","bus-routes"]]],
    ["Advanced data structures", [["LRU Cache","Medium","lru-cache"],["LFU Cache","Hard","lfu-cache"],["Find Median from Data Stream","Hard","find-median-from-data-stream"],["Design Skiplist","Hard","design-skiplist"]]],
    ["Advanced recursion and DP", [["N-Queens","Hard","n-queens"],["Sudoku Solver","Hard","sudoku-solver"],["Palindrome Partitioning II","Hard","palindrome-partitioning-ii"],["Regular Expression Matching","Hard","regular-expression-matching"]]],
    ["Interview practice I", [["Merge k Sorted Lists","Hard","merge-k-sorted-lists"],["Serialize and Deserialize Binary Tree","Hard","serialize-and-deserialize-binary-tree"],["Word Search II","Hard","word-search-ii"],["Sliding Window Maximum","Hard","sliding-window-maximum"]]],
    ["Interview practice II", [["Course Schedule","Medium","course-schedule"],["Coin Change","Medium","coin-change"],["Kth Largest Element in an Array","Medium","kth-largest-element-in-an-array"],["Subarray Sum Equals K","Medium","subarray-sum-equals-k"]]]
  ]]
];

// Convert the 13 modules into exactly 90 days. Each module's final practice set
// is repeated for additional spaced revision days where needed.
const roadmap = [];
let globalDay = 0;
modules.forEach((module, moduleIndex) => {
  const [moduleName, daySets] = module;
  const targetDays = moduleIndex < 12 ? 7 : 6;
  for (let i = 0; i < targetDays; i++) {
    const set = daySets[i % daySets.length];
    globalDay++;
    roadmap.push({
      day: globalDay,
      moduleIndex,
      moduleName,
      topic: set[0] + (i >= daySets.length ? " · Revision" : ""),
      questions: set[1]
    });
  }
});

const STORAGE_KEY = "dsa-tracker-final-v1";
let progress = loadProgress();
let activeDay = null;

function loadProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); }
  catch { return {}; }
}
function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}
function assignmentId(day, index) { return `day-${day}-q-${index}`; }
function isSolved(day, index) { return Boolean(progress[assignmentId(day, index)]?.done); }
function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
}
function getSolvedDates() {
  return new Set(Object.values(progress).filter(x => x?.done && x.date).map(x => x.date));
}
function currentStreak() {
  const dates = getSolvedDates();
  const today = new Date(); today.setHours(0,0,0,0);
  const yesterday = new Date(today); yesterday.setDate(yesterday.getDate()-1);
  let cursor = today;
  if (!dates.has(dateKey(today))) {
    if (dates.has(dateKey(yesterday))) cursor = yesterday;
    else return 0;
  }
  let count = 0;
  while (dates.has(dateKey(cursor))) {
    count++;
    cursor.setDate(cursor.getDate()-1);
  }
  return count;
}
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function buildSidebar() {
  const nav = document.getElementById("moduleNav");
  nav.innerHTML = "";
  modules.forEach((module, moduleIndex) => {
    const group = document.createElement("div");
    group.className = "module-group";
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "module-toggle";
    toggle.innerHTML = `<span class="module-name">${moduleIndex+1}. ${escapeHtml(module[0])}</span><span class="chevron">⌄</span>`;
    const list = document.createElement("div");
    list.className = "day-list";
    roadmap.filter(d => d.moduleIndex === moduleIndex).forEach(day => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "day-link";
      button.dataset.day = day.day;
      button.textContent = `Day ${day.day} — ${day.topic}`;
      button.addEventListener("click", () => openDay(day.day));
      list.appendChild(button);
    });
    toggle.addEventListener("click", () => list.classList.toggle("expanded"));
    group.append(toggle, list);
    nav.appendChild(group);
  });
  refreshSidebar();
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function refreshSidebar() {
  document.querySelectorAll(".day-link").forEach(button => {
    const day = roadmap.find(d => d.day === Number(button.dataset.day));
    const count = day.questions.filter((_, i) => isSolved(day.day, i)).length;
    button.classList.toggle("done", count === day.questions.length);
    button.classList.toggle("active", activeDay === day.day);
  });
}
function showDashboard() {
  activeDay = null;
  document.getElementById("dashboardView").classList.remove("hidden");
  document.getElementById("dayView").classList.add("hidden");
  document.getElementById("dashboardNav").classList.add("active");
  refreshSidebar();
  updateDashboard();
}
function openDay(dayNumber) {
  const day = roadmap.find(d => d.day === dayNumber);
  if (!day) return;
  activeDay = dayNumber;
  document.getElementById("dashboardView").classList.add("hidden");
  document.getElementById("dayView").classList.remove("hidden");
  document.getElementById("dashboardNav").classList.remove("active");
  document.getElementById("dayModuleLabel").textContent = day.moduleName.toUpperCase();
  document.getElementById("dayTitle").textContent = `Day ${day.day}`;
  document.getElementById("dayTopic").textContent = day.topic;
  document.getElementById("sidebar").classList.remove("open");
  document.querySelectorAll(".day-link").forEach(b => {
    if (Number(b.dataset.day) === day.day) b.closest(".day-list").classList.add("expanded");
  });
  renderQuestions(day);
  refreshSidebar();
}
function renderQuestions(day) {
  const list = document.getElementById("questionList");
  list.innerHTML = "";
  day.questions.forEach((question, index) => {
    const [name, difficulty, slug] = question;
    const row = document.createElement("label");
    row.className = "question-row";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isSolved(day.day, index);
    const link = document.createElement("a");
    link.href = `https://leetcode.com/problems/${slug}/`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = name;
    link.addEventListener("click", event => event.stopPropagation());
    const badge = document.createElement("span");
    badge.className = `difficulty ${difficulty.toLowerCase()}`;
    badge.textContent = difficulty;
    row.classList.toggle("solved", checkbox.checked);
    checkbox.addEventListener("change", () => {
      const id = assignmentId(day.day, index);
      if (checkbox.checked) progress[id] = { done: true, date: dateKey(new Date()) };
      else delete progress[id];
      row.classList.toggle("solved", checkbox.checked);
      saveProgress();
      updateDashboard();
      updateDayProgress(day);
      refreshSidebar();
      showToast(checkbox.checked ? "Problem marked as solved" : "Completion unchecked");
    });
    row.append(checkbox, link, badge);
    list.appendChild(row);
  });
  updateDayProgress(day);
}
function updateDayProgress(day) {
  const solved = day.questions.filter((_, i) => isSolved(day.day, i)).length;
  const total = day.questions.length;
  document.getElementById("dayCounter").textContent = `${solved} / ${total} completed`;
  document.getElementById("dayProgressBar").style.width = `${solved / total * 100}%`;
}
function updateDashboard() {
  const solved = Object.values(progress).filter(x => x?.done).length;
  document.getElementById("solvedCount").textContent = solved;
  document.getElementById("streakCount").textContent = currentStreak();
  renderBubbleChart();
}
function renderBubbleChart() {
  const svg = document.getElementById("bubbleChart");
  if (!svg) return;
  svg.innerHTML = "";
  const positions = [
    [115,105],[315,90],[520,105],[735,105],
    [205,265],[430,245],[655,265],
    [105,430],[315,425],[525,430],[745,425],
    [430,475],[430,30]
  ];
  const NS = "http://www.w3.org/2000/svg";
  modules.forEach((module, index) => {
    const days = roadmap.filter(d => d.moduleIndex === index);
    const total = days.reduce((sum, d) => sum + d.questions.length, 0);
    const solved = days.reduce((sum, d) => sum + d.questions.filter((_, qi) => isSolved(d.day, qi)).length, 0);
    const ratio = total ? solved / total : 0;
    const radius = Math.min(76, 47 + Math.sqrt(total) * 1.15);
    const [x,y] = positions[index];
    const fill = ratio === 1 ? "#16834a" : ratio > 0 ? "#2563a9" : "#526176";
    const circle = document.createElementNS(NS, "circle");
    circle.setAttribute("cx", x); circle.setAttribute("cy", y);
    circle.setAttribute("r", radius); circle.setAttribute("fill", fill);
    circle.setAttribute("fill-opacity", ".88");
    circle.setAttribute("stroke", ratio === 1 ? "#4ade80" : "#8da0b8");
    circle.setAttribute("stroke-opacity", ".55");
    circle.setAttribute("stroke-width", "2");
    circle.setAttribute("class", "bubble");
    circle.setAttribute("tabindex", "0");
    circle.setAttribute("role", "button");
    circle.setAttribute("aria-label", `${module[0]}: ${solved} of ${total} solved`);
    circle.addEventListener("click", () => openDay(days[0].day));
    circle.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") openDay(days[0].day); });
    svg.appendChild(circle);

    const label = document.createElementNS(NS, "text");
    label.setAttribute("x", x); label.setAttribute("y", y - 4);
    label.setAttribute("class", "bubble-label");
    label.textContent = module[0].length > 19 ? module[0].slice(0,17) + "…" : module[0];
    svg.appendChild(label);

    const count = document.createElementNS(NS, "text");
    count.setAttribute("x", x); count.setAttribute("y", y + 16);
    count.setAttribute("class", "bubble-count");
    count.textContent = `${solved}/${total} solved`;
    svg.appendChild(count);
  });
}

document.getElementById("dashboardNav").addEventListener("click", showDashboard);
document.getElementById("backToDashboard").addEventListener("click", showDashboard);
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

// Validate roadmap size to catch accidental data changes.
if (roadmap.length !== 90 || roadmap.reduce((n, d) => n + d.questions.length, 0) !== 360) {
  console.error("Roadmap validation failed", roadmap.length);
}
buildSidebar();
updateDashboard();
