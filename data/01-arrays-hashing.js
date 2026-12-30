window.DSA_PROBLEMS.push(
  {
    id: 1,
    title: "Two Sum",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/two-sum/",
    description_summary: "Given an integer array nums and an integer target, return the indices of the two distinct elements that add up to target.",
    solution: {
      intuition: "Instead of asking for every number 'which future number completes my target?', flip the question: 'have I already seen the exact complement I need?' A hash map acts like an instant memory bank of numbers seen so far.",
      approach: "Brute force checks all pairs in O(N^2). Optimal stores each visited value->index in a hash map and looks up (target - current) in O(1) average time during a single pass.",
      code: "def twoSum(nums, target):\n    seen = {}  # value -> index\n    for i, x in enumerate(nums):\n        need = target - x\n        if need in seen:\n            return [seen[need], i]\n        seen[x] = i\n    return []",
      code_cpp: "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        unordered_map<int, int> seen; // value -> index\n        for (int i = 0; i < (int)nums.size(); ++i) {\n            int need = target - nums[i];\n            auto it = seen.find(need);\n            if (it != seen.end()) {\n                return {it->second, i};\n            }\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};",
      time_complexity: "O(N) — single linear scan with O(1) average hash lookups",
      space_complexity: "O(N) — hash map stores up to N elements"
    }
  },
  {
    id: 217,
    title: "Contains Duplicate",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/contains-duplicate/",
    description_summary: "Return true if any value appears at least twice in the integer array nums, and false if every element is distinct.",
    solution: {
      intuition: "Think of checking tickets at a door: keep a guestbook of everyone who already entered. The moment someone's name is already in the guestbook, you found a duplicate.",
      approach: "Brute force compares all pairs in O(N^2) or sorts in O(N log N). Optimal inserts elements into a hash set and returns true immediately on a collision.",
      code: "def containsDuplicate(nums):\n    seen = set()\n    for x in nums:\n        if x in seen:\n            return True\n        seen.add(x)\n    return False",
      code_cpp: "class Solution {\npublic:\n    bool containsDuplicate(vector<int>& nums) {\n        unordered_set<int> seen;\n        for (int x : nums) {\n            if (!seen.insert(x).second) {\n                return true;\n            }\n        }\n        return false;\n    }\n};",
      time_complexity: "O(N) — one pass with O(1) average set lookup/insert",
      space_complexity: "O(N) — set stores up to N distinct values"
    }
  },
  {
    id: 219,
    title: "Contains Duplicate II",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/contains-duplicate-ii/",
    description_summary: "Determine whether there exist two distinct indices i and j in nums such that nums[i] == nums[j] and abs(i - j) <= k.",
    solution: {
      intuition: "Among all past occurrences of a value, only the most recent index matters because it is closest to the current index. If even the nearest previous match is more than k steps away, older ones are even farther.",
      approach: "Brute force checks a k-sized window for each element in O(N*k). Optimal tracks value->last_index in a hash map and checks (i - last_idx <= k).",
      code: "def containsNearbyDuplicate(nums, k):\n    last_idx = {}\n    for i, x in enumerate(nums):\n        if x in last_idx and i - last_idx[x] <= k:\n            return True\n        last_idx[x] = i\n    return False",
      code_cpp: "class Solution {\npublic:\n    bool containsNearbyDuplicate(vector<int>& nums, int k) {\n        unordered_map<int, int> lastIdx;\n        for (int i = 0; i < (int)nums.size(); ++i) {\n            auto it = lastIdx.find(nums[i]);\n            if (it != lastIdx.end() && i - it->second <= k) {\n                return true;\n            }\n            lastIdx[nums[i]] = i;\n        }\n        return false;\n    }\n};",
      time_complexity: "O(N) — single pass with O(1) map updates",
      space_complexity: "O(N) — stores last seen index per unique value"
    }
  },
  {
    id: 242,
    title: "Valid Anagram",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/valid-anagram/",
    description_summary: "Given two strings s and t, return true if t is an anagram of s (same characters with identical frequencies), and false otherwise.",
    solution: {
      intuition: "Two words are anagrams if they are built from the exact same bag of Scrabble tiles. Count tiles up for the first word and down for the second; every bin must end at zero.",
      approach: "Sorting both strings takes O(N log N). Optimal uses a fixed 26-slot frequency array (or hash map) to balance character counts in linear time.",
      code: "def isAnagram(s, t):\n    if len(s) != len(t):\n        return False\n    counts = [0] * 26\n    for a, b in zip(s, t):\n        counts[ord(a) - 97] += 1\n        counts[ord(b) - 97] -= 1\n    return all(c == 0 for c in counts)",
      code_cpp: "class Solution {\npublic:\n    bool isAnagram(string s, string t) {\n        if (s.size() != t.size()) {\n            return false;\n        }\n        int counts[26] = {};\n        for (size_t i = 0; i < s.size(); ++i) {\n            counts[s[i] - 'a']++;\n            counts[t[i] - 'a']--;\n        }\n        for (int c : counts) {\n            if (c != 0) {\n                return false;\n            }\n        }\n        return true;\n    }\n};",
      time_complexity: "O(N) — linear scan over both strings",
      space_complexity: "O(1) — fixed 26-element array for lowercase English letters"
    }
  },
  {
    id: 49,
    title: "Group Anagrams",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/group-anagrams/",
    description_summary: "Given an array of strings strs, group the anagrams together into sublists in any order.",
    solution: {
      intuition: "Every anagram family shares a unique fingerprint. A 26-number frequency tuple is a deterministic fingerprint that avoids sorting each string.",
      approach: "Brute force compares strings pairwise or sorts each string in O(N * K log K). Optimal hashes each string by its 26-letter frequency tuple in O(N * K).",
      code: "from collections import defaultdict\n\ndef groupAnagrams(strs):\n    groups = defaultdict(list)\n    for s in strs:\n        freq = [0] * 26\n        for ch in s:\n            freq[ord(ch) - 97] += 1\n        groups[tuple(freq)].append(s)\n    return list(groups.values())",
      code_cpp: "class Solution {\npublic:\n    vector<vector<string>> groupAnagrams(vector<string>& strs) {\n        unordered_map<string, vector<string>> groups;\n        for (const string& s : strs) {\n            int freq[26] = {};\n            for (char ch : s) {\n                freq[ch - 'a']++;\n            }\n            string key;\n            for (int c : freq) {\n                key += '#';\n                key += to_string(c);\n            }\n            groups[key].push_back(s);\n        }\n        vector<vector<string>> res;\n        res.reserve(groups.size());\n        for (auto& [k, grp] : groups) {\n            res.push_back(move(grp));\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N * K) — N strings of average length K",
      space_complexity: "O(N * K) — stores grouped strings and keys"
    }
  },
  {
    id: 347,
    title: "Top K Frequent Elements",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/top-k-frequent-elements/",
    description_summary: "Given an integer array nums and an integer k, return the k most frequent elements.",
    solution: {
      intuition: "Frequencies can never exceed N, the length of the array. Instead of sorting counts, create buckets numbered 1..N and drop each number into its frequency bucket, then read backwards.",
      approach: "Sorting or max-heap takes O(N log N) or O(N log k). Bucket sort by frequency achieves linear O(N) time.",
      code: "from collections import Counter\n\ndef topKFrequent(nums, k):\n    counts = Counter(nums)\n    buckets = [[] for _ in range(len(nums) + 1)]\n    for val, freq in counts.items():\n        buckets[freq].append(val)\n    res = []\n    for freq in range(len(buckets) - 1, 0, -1):\n        for val in buckets[freq]:\n            res.append(val)\n            if len(res) == k:\n                return res\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> topKFrequent(vector<int>& nums, int k) {\n        unordered_map<int, int> counts;\n        for (int x : nums) {\n            counts[x]++;\n        }\n        vector<vector<int>> buckets(nums.size() + 1);\n        for (const auto& [val, freq] : counts) {\n            buckets[freq].push_back(val);\n        }\n        vector<int> res;\n        for (int freq = (int)buckets.size() - 1; freq >= 1; --freq) {\n            for (int val : buckets[freq]) {\n                res.push_back(val);\n                if ((int)res.size() == k) {\n                    return res;\n                }\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — counting plus linear scan of N+1 buckets",
      space_complexity: "O(N) — frequency map and buckets"
    }
  },
  {
    id: 36,
    title: "Valid Sudoku",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/valid-sudoku/",
    description_summary: "Determine if a partially filled 9x9 Sudoku board is valid according to row, column, and 3x3 sub-box uniqueness rules.",
    solution: {
      intuition: "Each placed digit belongs to three clubs simultaneously: its row, its column, and its 3x3 box (indexed by r//3, c//3). Track seen digits in all three clubs in one pass.",
      approach: "Scanning rows, columns, and boxes separately does three passes. Using 9 sets each for rows, cols, and boxes validates everything in a single 81-cell scan.",
      code: "def isValidSudoku(board):\n    rows = [set() for _ in range(9)]\n    cols = [set() for _ in range(9)]\n    boxes = [set() for _ in range(9)]\n    for r in range(9):\n        for c in range(9):\n            val = board[r][c]\n            if val == '.':\n                continue\n            b = (r // 3) * 3 + (c // 3)\n            if val in rows[r] or val in cols[c] or val in boxes[b]:\n                return False\n            rows[r].add(val)\n            cols[c].add(val)\n            boxes[b].add(val)\n    return True",
      code_cpp: "class Solution {\npublic:\n    bool isValidSudoku(vector<vector<char>>& board) {\n        vector<unordered_set<char>> rows(9), cols(9), boxes(9);\n        for (int r = 0; r < 9; ++r) {\n            for (int c = 0; c < 9; ++c) {\n                char val = board[r][c];\n                if (val == '.') {\n                    continue;\n                }\n                int b = (r / 3) * 3 + (c / 3);\n                if (rows[r].count(val) || cols[c].count(val) || boxes[b].count(val)) {\n                    return false;\n                }\n                rows[r].insert(val);\n                cols[c].insert(val);\n                boxes[b].insert(val);\n            }\n        }\n        return true;\n    }\n};",
      time_complexity: "O(1) — fixed 9x9 board (81 cells)",
      space_complexity: "O(1) — fixed 27 sets holding at most 9 digits each"
    }
  },
  {
    id: 128,
    title: "Longest Consecutive Sequence",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/longest-consecutive-sequence/",
    description_summary: "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence in O(N) time.",
    solution: {
      intuition: "Only start counting a streak from its true beginning. A number x starts a streak if and only if (x - 1) is NOT in the set. That ensures every number is walked at most once.",
      approach: "Sorting takes O(N log N). Converting nums to a hash set and expanding upward only from sequence heads runs in O(N).",
      code: "def longestConsecutive(nums):\n    num_set = set(nums)\n    best = 0\n    for x in num_set:\n        if x - 1 not in num_set:\n            cur = x\n            while cur + 1 in num_set:\n                cur += 1\n            best = max(best, cur - x + 1)\n    return best",
      code_cpp: "class Solution {\npublic:\n    int longestConsecutive(vector<int>& nums) {\n        unordered_set<int> numSet(nums.begin(), nums.end());\n        int best = 0;\n        for (int x : numSet) {\n            if (!numSet.count(x - 1)) {\n                int cur = x;\n                while (numSet.count(cur + 1)) {\n                    cur++;\n                }\n                best = max(best, cur - x + 1);\n            }\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — each element is visited at most twice",
      space_complexity: "O(N) — hash set of unique integers"
    }
  },
  {
    id: 169,
    title: "Majority Element",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/majority-element/",
    description_summary: "Find the element that appears more than floor(n / 2) times in the array, assuming it always exists.",
    solution: {
      intuition: "Boyer-Moore Voting: imagine pairing off different numbers and cancelling them out in pairs. Because the majority element has strictly more than half the votes, it can never be completely cancelled out.",
      approach: "A frequency map uses O(N) space. Boyer-Moore tracks a candidate and net vote count in O(1) space.",
      code: "def majorityElement(nums):\n    cand = None\n    count = 0\n    for x in nums:\n        if count == 0:\n            cand = x\n        count += 1 if x == cand else -1\n    return cand",
      code_cpp: "class Solution {\npublic:\n    int majorityElement(vector<int>& nums) {\n        int cand = 0;\n        int count = 0;\n        for (int x : nums) {\n            if (count == 0) {\n                cand = x;\n            }\n            count += (x == cand) ? 1 : -1;\n        }\n        return cand;\n    }\n};",
      time_complexity: "O(N) — single linear scan",
      space_complexity: "O(1) — only candidate and counter variables"
    }
  },
  {
    id: 229,
    title: "Majority Element II",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/majority-element-ii/",
    description_summary: "Given an integer array of size n, find all elements that appear more than floor(n / 3) times.",
    solution: {
      intuition: "At most TWO elements can each own strictly more than 1/3 of the array. Generalize Boyer-Moore to hold two candidates and cancel triples of distinct elements, then verify their actual counts.",
      approach: "Hash map counting takes O(N) space. Extended Boyer-Moore keeps two candidate slots in O(1) space, followed by a verification pass.",
      code: "def majorityElement(nums):\n    c1 = c2 = None\n    v1 = v2 = 0\n    for x in nums:\n        if x == c1:\n            v1 += 1\n        elif x == c2:\n            v2 += 1\n        elif v1 == 0:\n            c1, v1 = x, 1\n        elif v2 == 0:\n            c2, v2 = x, 1\n        else:\n            v1 -= 1\n            v2 -= 1\n    threshold = len(nums) // 3\n    return [c for c in (c1, c2) if c is not None and nums.count(c) > threshold]",
      code_cpp: "class Solution {\npublic:\n    vector<int> majorityElement(vector<int>& nums) {\n        int c1 = 0, c2 = 1;\n        int v1 = 0, v2 = 0;\n        for (int x : nums) {\n            if (v1 > 0 && x == c1) {\n                v1++;\n            } else if (v2 > 0 && x == c2) {\n                v2++;\n            } else if (v1 == 0) {\n                c1 = x;\n                v1 = 1;\n            } else if (v2 == 0) {\n                c2 = x;\n                v2 = 1;\n            } else {\n                v1--;\n                v2--;\n            }\n        }\n        int cnt1 = 0, cnt2 = 0;\n        for (int x : nums) {\n            if (v1 > 0 && x == c1) {\n                cnt1++;\n            } else if (v2 > 0 && x == c2) {\n                cnt2++;\n            }\n        }\n        vector<int> res;\n        int threshold = (int)nums.size() / 3;\n        if (cnt1 > threshold) res.push_back(c1);\n        if (cnt2 > threshold) res.push_back(c2);\n        return res;\n    }\n};",
      time_complexity: "O(N) — two linear passes",
      space_complexity: "O(1) — constant candidate variables"
    }
  },
  {
    id: 136,
    title: "Single Number",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/single-number/",
    description_summary: "Every element appears twice except for one element that appears once. Find that single element in linear time and constant space.",
    solution: {
      intuition: "XOR is self-cancelling: a ^ a = 0 and a ^ 0 = a. XORing every number in the array pairs off all duplicates to zero, leaving only the unique number.",
      approach: "Frequency maps require O(N) space. Bitwise XOR accumulates across the array in O(1) space.",
      code: "def singleNumber(nums):\n    ans = 0\n    for x in nums:\n        ans ^= x\n    return ans",
      code_cpp: "class Solution {\npublic:\n    int singleNumber(vector<int>& nums) {\n        int ans = 0;\n        for (int x : nums) {\n            ans ^= x;\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — single integer accumulator"
    }
  },
  {
    id: 268,
    title: "Missing Number",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/missing-number/",
    description_summary: "Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range missing from the array.",
    solution: {
      intuition: "Compare what should be there (0 + 1 + ... + n) against what is actually there. Or XOR every index 0..n with every value—duplicates vanish and the missing number remains.",
      approach: "Sorting takes O(N log N) and sets take O(N) space. XORing indices and values together takes O(N) time and O(1) space without overflow risk.",
      code: "def missingNumber(nums):\n    ans = len(nums)\n    for i, x in enumerate(nums):\n        ans ^= i ^ x\n    return ans",
      code_cpp: "class Solution {\npublic:\n    int missingNumber(vector<int>& nums) {\n        int ans = (int)nums.size();\n        for (int i = 0; i < (int)nums.size(); ++i) {\n            ans ^= i ^ nums[i];\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 448,
    title: "Find All Numbers Disappeared in an Array",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/",
    description_summary: "Given an array nums of n integers where values are in [1, n], return all integers in [1, n] that do not appear in nums.",
    solution: {
      intuition: "Since values are 1..n and indices are 0..n-1, the array itself can act as its own boolean checklist. Negate the number at index (val - 1) to mark 'val was seen' without losing its original magnitude.",
      approach: "A hash set uses O(N) extra space. In-place sign marking records presence in O(1) auxiliary space.",
      code: "def findDisappearedNumbers(nums):\n    for x in nums:\n        idx = abs(x) - 1\n        if nums[idx] > 0:\n            nums[idx] = -nums[idx]\n    return [i + 1 for i, v in enumerate(nums) if v > 0]",
      code_cpp: "class Solution {\npublic:\n    vector<int> findDisappearedNumbers(vector<int>& nums) {\n        for (int x : nums) {\n            int idx = abs(x) - 1;\n            if (nums[idx] > 0) {\n                nums[idx] = -nums[idx];\n            }\n        }\n        vector<int> res;\n        for (int i = 0; i < (int)nums.size(); ++i) {\n            if (nums[i] > 0) {\n                res.push_back(i + 1);\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — two linear passes",
      space_complexity: "O(1) — in-place sign marking (excluding output list)"
    }
  },
  {
    id: 442,
    title: "Find All Duplicates in an Array",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/find-all-duplicates-in-an-array/",
    description_summary: "Given an integer array nums of length n where integers are in [1, n] and appear once or twice, return all integers that appear twice.",
    solution: {
      intuition: "Use each value's home index (val - 1) as a light switch. Flip the sign when you visit it; if the sign is already negative when you arrive, this value is visiting a second time.",
      approach: "Sorting takes O(N log N) and sets take O(N) space. In-place negation detects second visits in O(N) time and O(1) space.",
      code: "def findDuplicates(nums):\n    res = []\n    for x in nums:\n        idx = abs(x) - 1\n        if nums[idx] < 0:\n            res.append(idx + 1)\n        else:\n            nums[idx] = -nums[idx]\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> findDuplicates(vector<int>& nums) {\n        vector<int> res;\n        for (int x : nums) {\n            int idx = abs(x) - 1;\n            if (nums[idx] < 0) {\n                res.push_back(idx + 1);\n            } else {\n                nums[idx] = -nums[idx];\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — auxiliary space"
    }
  },
  {
    id: 41,
    title: "First Missing Positive",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/first-missing-positive/",
    description_summary: "Given an unsorted integer array nums, return the smallest positive integer that is not present in nums in O(N) time and O(1) space.",
    solution: {
      intuition: "The answer must lie in [1, N+1]. Put every number x in [1, N] into its rightful seat (index x - 1) via cyclic swaps. Afterward, the first seat holding the wrong occupant reveals the missing integer.",
      approach: "A hash set uses O(N) space. Cyclic sort places each valid positive number at nums[x - 1] in O(N) total swaps and O(1) space.",
      code: "def firstMissingPositive(nums):\n    n = len(nums)\n    for i in range(n):\n        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:\n            target = nums[i] - 1\n            nums[i], nums[target] = nums[target], nums[i]\n    for i in range(n):\n        if nums[i] != i + 1:\n            return i + 1\n    return n + 1",
      code_cpp: "class Solution {\npublic:\n    int firstMissingPositive(vector<int>& nums) {\n        int n = (int)nums.size();\n        for (int i = 0; i < n; ++i) {\n            while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {\n                swap(nums[i], nums[nums[i] - 1]);\n            }\n        }\n        for (int i = 0; i < n; ++i) {\n            if (nums[i] != i + 1) {\n                return i + 1;\n            }\n        }\n        return n + 1;\n    }\n};",
      time_complexity: "O(N) — each swap places at least one number into its final position",
      space_complexity: "O(1) — in-place cyclic placement"
    }
  },
  {
    id: 349,
    title: "Intersection of Two Arrays",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/intersection-of-two-arrays/",
    description_summary: "Given two integer arrays nums1 and nums2, return an array of their unique intersection elements.",
    solution: {
      intuition: "Convert the smaller array into a lookup set so membership checks are instant, then collect matches from the other array and discard them once matched to keep results unique.",
      approach: "Nested loops take O(N*M). Hash set intersection takes O(N + M) time.",
      code: "def intersection(nums1, nums2):\n    s1 = set(nums1)\n    res = []\n    for x in nums2:\n        if x in s1:\n            res.append(x)\n            s1.remove(x)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> intersection(vector<int>& nums1, vector<int>& nums2) {\n        unordered_set<int> s1(nums1.begin(), nums1.end());\n        vector<int> res;\n        for (int x : nums2) {\n            if (s1.erase(x)) {\n                res.push_back(x);\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N + M) — linear in total input size",
      space_complexity: "O(min(N, M)) — storing smaller set"
    }
  },
  {
    id: 350,
    title: "Intersection of Two Arrays II",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/intersection-of-two-arrays-ii/",
    description_summary: "Return the intersection of two integer arrays where each element appears as many times as it shows in both arrays.",
    solution: {
      intuition: "Build an inventory count of the smaller array. As you scan the second array, whenever an item is in stock (count > 0), emit it and decrement stock.",
      approach: "Sorting + two pointers takes O(N log N + M log M). Frequency map counting takes O(N + M) time.",
      code: "from collections import Counter\n\ndef intersect(nums1, nums2):\n    if len(nums1) > len(nums2):\n        nums1, nums2 = nums2, nums1\n    counts = Counter(nums1)\n    res = []\n    for x in nums2:\n        if counts[x] > 0:\n            res.append(x)\n            counts[x] -= 1\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> intersect(vector<int>& nums1, vector<int>& nums2) {\n        if (nums1.size() > nums2.size()) {\n            return intersect(nums2, nums1);\n        }\n        unordered_map<int, int> counts;\n        for (int x : nums1) {\n            counts[x]++;\n        }\n        vector<int> res;\n        for (int x : nums2) {\n            auto it = counts.find(x);\n            if (it != counts.end() && it->second > 0) {\n                res.push_back(x);\n                it->second--;\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N + M) — single pass over both arrays",
      space_complexity: "O(min(N, M)) — frequency map for smaller array"
    }
  },
  {
    id: 380,
    title: "Insert Delete GetRandom O(1)",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/insert-delete-getrandom-o1/",
    description_summary: "Design a data structure supporting insert, remove, and getRandom in average O(1) time.",
    solution: {
      intuition: "Arrays give O(1) random access by index, while hash maps give O(1) lookup. To delete from the middle of an array in O(1), overwrite the target slot with the last element and pop the tail.",
      approach: "Keep a list of values and a map val->index. Swap-with-last turns arbitrary deletion into an O(1) tail pop.",
      code: "import random\n\nclass RandomizedSet:\n    def __init__(self):\n        self.arr = []\n        self.pos = {}\n\n    def insert(self, val: int) -> bool:\n        if val in self.pos:\n            return False\n        self.pos[val] = len(self.arr)\n        self.arr.append(val)\n        return True\n\n    def remove(self, val: int) -> bool:\n        if val not in self.pos:\n            return False\n        idx = self.pos[val]\n        last = self.arr[-1]\n        self.arr[idx] = last\n        self.pos[last] = idx\n        self.arr.pop()\n        del self.pos[val]\n        return True\n\n    def getRandom(self) -> int:\n        return random.choice(self.arr)",
      code_cpp: "class RandomizedSet {\n    vector<int> arr;\n    unordered_map<int, int> pos;\npublic:\n    RandomizedSet() {}\n\n    bool insert(int val) {\n        if (pos.count(val)) {\n            return false;\n        }\n        pos[val] = (int)arr.size();\n        arr.push_back(val);\n        return true;\n    }\n\n    bool remove(int val) {\n        auto it = pos.find(val);\n        if (it == pos.end()) {\n            return false;\n        }\n        int idx = it->second;\n        int last = arr.back();\n        arr[idx] = last;\n        pos[last] = idx;\n        arr.pop_back();\n        pos.erase(it);\n        return true;\n    }\n\n    int getRandom() {\n        return arr[rand() % arr.size()];\n    }\n};",
      time_complexity: "O(1) average per operation",
      space_complexity: "O(N) — stores elements and index map"
    }
  },
  {
    id: 290,
    title: "Word Pattern",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/word-pattern/",
    description_summary: "Given a pattern string and a space-separated string s, check whether s follows the exact same bijection between pattern letters and words.",
    solution: {
      intuition: "A bijection means one-to-one in BOTH directions: a pattern letter cannot map to two different words, and two different letters cannot map to the same word. Check both maps simultaneously.",
      approach: "Split s into words, verify equal length, and enforce consistency using two dictionaries (char->word and word->char).",
      code: "def wordPattern(pattern, s):\n    words = s.split()\n    if len(pattern) != len(words):\n        return False\n    p2w, w2p = {}, {}\n    for ch, w in zip(pattern, words):\n        if p2w.get(ch, w) != w or w2p.get(w, ch) != ch:\n            return False\n        p2w[ch] = w\n        w2p[w] = ch\n    return True",
      code_cpp: "class Solution {\npublic:\n    bool wordPattern(string pattern, string s) {\n        vector<string> words;\n        istringstream iss(s);\n        string word;\n        while (iss >> word) {\n            words.push_back(word);\n        }\n        if (pattern.size() != words.size()) {\n            return false;\n        }\n        unordered_map<char, string> p2w;\n        unordered_map<string, char> w2p;\n        for (size_t i = 0; i < pattern.size(); ++i) {\n            char ch = pattern[i];\n            const string& w = words[i];\n            if ((p2w.count(ch) && p2w[ch] != w) || (w2p.count(w) && w2p[w] != ch)) {\n                return false;\n            }\n            p2w[ch] = w;\n            w2p[w] = ch;\n        }\n        return true;\n    }\n};",
      time_complexity: "O(N + M) — splitting s and scanning N tokens",
      space_complexity: "O(N + M) — words list and bijection maps"
    }
  },
  {
    id: 454,
    title: "4Sum II",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/4sum-ii/",
    description_summary: "Given four integer arrays of length n, count how many tuples (i, j, k, l) satisfy nums1[i] + nums2[j] + nums3[k] + nums4[l] == 0.",
    solution: {
      intuition: "Split the four-way sum in half: (A + B) + (C + D) = 0 means (A + B) = -(C + D). Precompute all pair sums of the first two arrays in a frequency map, then query negatives from the last two.",
      approach: "Brute force checks N^4 tuples. Meet-in-the-middle reduces time from O(N^4) to O(N^2).",
      code: "from collections import Counter\n\ndef fourSumCount(nums1, nums2, nums3, nums4):\n    ab = Counter(a + b for a in nums1 for b in nums2)\n    return sum(ab[-(c + d)] for c in nums3 for d in nums4)",
      code_cpp: "class Solution {\npublic:\n    int fourSumCount(vector<int>& nums1, vector<int>& nums2, vector<int>& nums3, vector<int>& nums4) {\n        unordered_map<int, int> ab;\n        for (int a : nums1) {\n            for (int b : nums2) {\n                ab[a + b]++;\n            }\n        }\n        int ans = 0;\n        for (int c : nums3) {\n            for (int d : nums4) {\n                auto it = ab.find(-(c + d));\n                if (it != ab.end()) {\n                    ans += it->second;\n                }\n            }\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(N^2) — two nested pair loops",
      space_complexity: "O(N^2) — stores up to N^2 pair sums"
    }
  },
  {
    id: 554,
    title: "Brick Wall",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/brick-wall/",
    description_summary: "Draw a vertical line from top to bottom of a brick wall crossing the fewest bricks, without using the outer left or right edges.",
    solution: {
      intuition: "Instead of counting bricks crossed, count brick cracks (edges) aligned! Every crack you hit saves you from cutting one brick. Maximum aligned internal edges gives minimum bricks crossed.",
      approach: "Testing every x-coordinate is slow if brick widths are large. Hashing internal prefix widths per row finds the best vertical line in linear time over total bricks.",
      code: "from collections import Counter\n\ndef leastBricks(wall):\n    edges = Counter()\n    for row in wall:\n        pos = 0\n        for brick in row[:-1]:\n            pos += brick\n            edges[pos] += 1\n    max_edges = max(edges.values(), default=0)\n    return len(wall) - max_edges",
      code_cpp: "class Solution {\npublic:\n    int leastBricks(vector<vector<int>>& wall) {\n        unordered_map<long long, int> edges;\n        int maxEdges = 0;\n        for (const auto& row : wall) {\n            long long pos = 0;\n            for (size_t i = 0; i + 1 < row.size(); ++i) {\n                pos += row[i];\n                maxEdges = max(maxEdges, ++edges[pos]);\n            }\n        }\n        return (int)wall.size() - maxEdges;\n    }\n};",
      time_complexity: "O(B) — B is total number of bricks",
      space_complexity: "O(W) — distinct edge x-positions"
    }
  },
  {
    id: 532,
    title: "K-diff Pairs in an Array",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/k-diff-pairs-in-an-array/",
    description_summary: "Return the number of unique k-diff pairs (nums[i], nums[j]) in the array where |nums[i] - nums[j]| == k.",
    solution: {
      intuition: "Store frequencies of each unique number. For k > 0, check if (x + k) exists; for k == 0, check if x appears at least twice. Iterating over unique keys guarantees unique pairs.",
      approach: "Brute force checks O(N^2) pairs. Frequency map counting solves it cleanly in O(N) without sorting.",
      code: "from collections import Counter\n\ndef findPairs(nums, k):\n    counts = Counter(nums)\n    res = 0\n    for x, freq in counts.items():\n        if k == 0:\n            if freq >= 2:\n                res += 1\n        elif x + k in counts:\n            res += 1\n    return res",
      code_cpp: "class Solution {\npublic:\n    int findPairs(vector<int>& nums, int k) {\n        unordered_map<int, int> counts;\n        for (int x : nums) {\n            counts[x]++;\n        }\n        int res = 0;\n        for (const auto& [x, freq] : counts) {\n            if (k == 0) {\n                if (freq >= 2) {\n                    res++;\n                }\n            } else if (x <= INT_MAX - k && counts.count(x + k)) {\n                res++;\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — building Counter and scanning unique keys",
      space_complexity: "O(N) — frequency map"
    }
  },
  {
    id: 1497,
    title: "Check If Array Pairs Are Divisible by k",
    concept: "Arrays & Hashing",
    subtopic: "Frequency maps",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/check-if-array-pairs-are-divisible-by-k/",
    description_summary: "Determine if an even-length integer array can be divided into n/2 pairs such that every pair's sum is divisible by k.",
    solution: {
      intuition: "Only remainders modulo k matter for divisibility. A remainder r can only pair with (k - r). Remainder 0 (and k/2 when k is even) must have an even count to pair among themselves.",
      approach: "Count remainders (x % k) in an array of size k, then verify count[r] == count[k - r] for all r.",
      code: "def canArrange(arr, k):\n    rem = [0] * k\n    for x in arr:\n        rem[x % k] += 1\n    if rem[0] % 2 != 0:\n        return False\n    for r in range(1, k // 2 + 1):\n        if r == k - r:\n            if rem[r] % 2 != 0:\n                return False\n        elif rem[r] != rem[k - r]:\n            return False\n    return True",
      code_cpp: "class Solution {\npublic:\n    bool canArrange(vector<int>& arr, int k) {\n        vector<int> rem(k, 0);\n        for (int x : arr) {\n            rem[((x % k) + k) % k]++;\n        }\n        if (rem[0] % 2 != 0) {\n            return false;\n        }\n        for (int r = 1; r <= k / 2; ++r) {\n            if (r == k - r) {\n                if (rem[r] % 2 != 0) {\n                    return false;\n                }\n            } else if (rem[r] != rem[k - r]) {\n                return false;\n            }\n        }\n        return true;\n    }\n};",
      time_complexity: "O(N + k) — linear pass plus remainder check",
      space_complexity: "O(k) — remainder frequency table"
    }
  },
  {
    id: 238,
    title: "Product of Array Except Self",
    concept: "Arrays & Hashing",
    subtopic: "Prefix/suffix sums",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/product-of-array-except-self/",
    description_summary: "Return an array answer where answer[i] equals the product of all elements of nums except nums[i], without using division and in O(N) time.",
    solution: {
      intuition: "Everything except element i is simply (everything to the left of i) multiplied by (everything to the right of i). Build left products forward into the output array, then sweep right products backward.",
      approach: "Brute force takes O(N^2); division fails on zeros. Two-pass prefix/suffix accumulation uses O(1) extra space.",
      code: "def productExceptSelf(nums):\n    n = len(nums)\n    res = [1] * n\n    prefix = 1\n    for i in range(n):\n        res[i] = prefix\n        prefix *= nums[i]\n    suffix = 1\n    for i in range(n - 1, -1, -1):\n        res[i] *= suffix\n        suffix *= nums[i]\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> productExceptSelf(vector<int>& nums) {\n        int n = (int)nums.size();\n        vector<int> res(n, 1);\n        int prefix = 1;\n        for (int i = 0; i < n; ++i) {\n            res[i] = prefix;\n            prefix *= nums[i];\n        }\n        int suffix = 1;\n        for (int i = n - 1; i >= 0; --i) {\n            res[i] *= suffix;\n            suffix *= nums[i];\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — two linear passes",
      space_complexity: "O(1) — output array excluded"
    }
  },
  {
    id: 303,
    title: "Range Sum Query - Immutable",
    concept: "Arrays & Hashing",
    subtopic: "Prefix/suffix sums",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/range-sum-query-immutable/",
    description_summary: "Handle multiple sumRange(left, right) queries on a static integer array efficiently.",
    solution: {
      intuition: "Precompute a running odometer from index 0. The distance traveled between mile marker left and mile marker right is simply total[right + 1] - total[left].",
      approach: "Summing per query takes O(N) each. Prefix sums answer every range sum query in O(1).",
      code: "class NumArray:\n    def __init__(self, nums):\n        self.pref = [0]\n        for x in nums:\n            self.pref.append(self.pref[-1] + x)\n\n    def sumRange(self, left: int, right: int) -> int:\n        return self.pref[right + 1] - self.pref[left]",
      code_cpp: "class NumArray {\n    vector<int> pref;\npublic:\n    NumArray(vector<int>& nums) {\n        pref.reserve(nums.size() + 1);\n        pref.push_back(0);\n        for (int x : nums) {\n            pref.push_back(pref.back() + x);\n        }\n    }\n\n    int sumRange(int left, int right) {\n        return pref[right + 1] - pref[left];\n    }\n};",
      time_complexity: "O(N) init, O(1) per sumRange query",
      space_complexity: "O(N) — prefix sum array"
    }
  },
  {
    id: 304,
    title: "Range Sum Query 2D - Immutable",
    concept: "Arrays & Hashing",
    subtopic: "Prefix/suffix sums",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/range-sum-query-2d-immutable/",
    description_summary: "Answer multiple 2D submatrix sum queries sumRegion(r1, c1, r2, c2) in O(1) time.",
    solution: {
      intuition: "Store the sum of the rectangle from (0,0) to (r,c). By inclusion-exclusion, any sub-rectangle equals big rectangle minus top strip minus left strip plus the doubly-subtracted top-left corner.",
      approach: "Scanning submatrices takes O(R*C) per query. A 1-indexed 2D prefix table answers queries in O(1).",
      code: "class NumMatrix:\n    def __init__(self, matrix):\n        m, n = len(matrix), len(matrix[0])\n        self.p = [[0] * (n + 1) for _ in range(m + 1)]\n        for r in range(m):\n            for c in range(n):\n                self.p[r + 1][c + 1] = (\n                    matrix[r][c] + self.p[r][c + 1] + self.p[r + 1][c] - self.p[r][c]\n                )\n\n    def sumRegion(self, r1: int, c1: int, r2: int, c2: int) -> int:\n        return self.p[r2 + 1][c2 + 1] - self.p[r1][c2 + 1] - self.p[r2 + 1][c1] + self.p[r1][c1]",
      code_cpp: "class NumMatrix {\n    vector<vector<int>> p;\npublic:\n    NumMatrix(vector<vector<int>>& matrix) {\n        int m = (int)matrix.size();\n        int n = (int)matrix[0].size();\n        p.assign(m + 1, vector<int>(n + 1, 0));\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                p[r + 1][c + 1] = matrix[r][c] + p[r][c + 1] + p[r + 1][c] - p[r][c];\n            }\n        }\n    }\n\n    int sumRegion(int r1, int c1, int r2, int c2) {\n        return p[r2 + 1][c2 + 1] - p[r1][c2 + 1] - p[r2 + 1][c1] + p[r1][c1];\n    }\n};",
      time_complexity: "O(R * C) init, O(1) per query",
      space_complexity: "O(R * C) — 2D prefix table"
    }
  },
  {
    id: 560,
    title: "Subarray Sum Equals K",
    concept: "Arrays & Hashing",
    subtopic: "Prefix/suffix sums",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/subarray-sum-equals-k/",
    description_summary: "Count the total number of contiguous subarrays whose sum equals k (array may contain negative numbers).",
    solution: {
      intuition: "Because negatives break sliding window monotonicity, rely on prefix sums: a subarray ending at j sums to k iff an earlier prefix had sum (cur_sum - k). Count how many times that earlier prefix sum occurred.",
      approach: "Brute force checks all subarrays in O(N^2). Prefix sum + frequency map counts valid subarrays in O(N).",
      code: "from collections import defaultdict\n\ndef subarraySum(nums, k):\n    pref_counts = defaultdict(int)\n    pref_counts[0] = 1\n    cur = 0\n    ans = 0\n    for x in nums:\n        cur += x\n        ans += pref_counts[cur - k]\n        pref_counts[cur] += 1\n    return ans",
      code_cpp: "class Solution {\npublic:\n    int subarraySum(vector<int>& nums, int k) {\n        unordered_map<int, int> prefCounts;\n        prefCounts[0] = 1;\n        int cur = 0;\n        int ans = 0;\n        for (int x : nums) {\n            cur += x;\n            auto it = prefCounts.find(cur - k);\n            if (it != prefCounts.end()) {\n                ans += it->second;\n            }\n            prefCounts[cur]++;\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(N) — prefix frequency map"
    }
  },
  {
    id: 523,
    title: "Continuous Subarray Sum",
    concept: "Arrays & Hashing",
    subtopic: "Prefix/suffix sums",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/continuous-subarray-sum/",
    description_summary: "Return true if nums has a subarray of length at least 2 whose elements sum up to a multiple of k.",
    solution: {
      intuition: "If two prefix sums leave the exact same remainder when divided by k, their difference (the subarray between them) is divisible by k. Store the earliest index of each remainder so we guarantee length >= 2.",
      approach: "Checking all pairs takes O(N^2). Hashing prefix_sum % k -> earliest_index runs in O(N).",
      code: "def checkSubarraySum(nums, k):\n    rem_idx = {0: -1}\n    cur = 0\n    for i, x in enumerate(nums):\n        cur = (cur + x) % k\n        if cur in rem_idx:\n            if i - rem_idx[cur] >= 2:\n                return True\n        else:\n            rem_idx[cur] = i\n    return False",
      code_cpp: "class Solution {\npublic:\n    bool checkSubarraySum(vector<int>& nums, int k) {\n        unordered_map<int, int> remIdx;\n        remIdx[0] = -1;\n        int cur = 0;\n        for (int i = 0; i < (int)nums.size(); ++i) {\n            cur = ((cur + nums[i]) % k + k) % k;\n            auto it = remIdx.find(cur);\n            if (it != remIdx.end()) {\n                if (i - it->second >= 2) {\n                    return true;\n                }\n            } else {\n                remIdx[cur] = i;\n            }\n        }\n        return false;\n    }\n};",
      time_complexity: "O(N) — single linear scan",
      space_complexity: "O(min(N, k)) — remainder index map"
    }
  },
  {
    id: 525,
    title: "Contiguous Array",
    concept: "Arrays & Hashing",
    subtopic: "Prefix/suffix sums",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/contiguous-array/",
    description_summary: "Given a binary array nums, return the maximum length of a contiguous subarray with an equal number of 0 and 1.",
    solution: {
      intuition: "Treat 0 as -1 and 1 as +1. Equal 0s and 1s now means a subarray sum of 0! Whenever the running balance repeats a value seen earlier, everything between those two indices sums to zero.",
      approach: "Brute force checks O(N^2) subarrays. Mapping running balance -> earliest index finds the longest zero-sum span in O(N).",
      code: "def findMaxLength(nums):\n    first_seen = {0: -1}\n    balance = 0\n    best = 0\n    for i, x in enumerate(nums):\n        balance += 1 if x == 1 else -1\n        if balance in first_seen:\n            best = max(best, i - first_seen[balance])\n        else:\n            first_seen[balance] = i\n    return best",
      code_cpp: "class Solution {\npublic:\n    int findMaxLength(vector<int>& nums) {\n        unordered_map<int, int> firstSeen;\n        firstSeen[0] = -1;\n        int balance = 0;\n        int best = 0;\n        for (int i = 0; i < (int)nums.size(); ++i) {\n            balance += (nums[i] == 1) ? 1 : -1;\n            auto it = firstSeen.find(balance);\n            if (it != firstSeen.end()) {\n                best = max(best, i - it->second);\n            } else {\n                firstSeen[balance] = i;\n            }\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(N) — stores earliest index per balance"
    }
  },
  {
    id: 974,
    title: "Subarray Sums Divisible by K",
    concept: "Arrays & Hashing",
    subtopic: "Prefix/suffix sums",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/subarray-sums-divisible-by-k/",
    description_summary: "Return the number of non-empty subarrays that have a sum divisible by k.",
    solution: {
      intuition: "Two prefix sums with the same remainder mod k enclose a subarray divisible by k. Track how many times each remainder (normalized to [0, k-1]) has appeared so far.",
      approach: "O(N^2) subarray sums vs O(N) prefix remainder counting array.",
      code: "def subarraysDivByK(nums, k):\n    counts = [0] * k\n    counts[0] = 1\n    cur = 0\n    ans = 0\n    for x in nums:\n        cur = (cur + x) % k\n        ans += counts[cur]\n        counts[cur] += 1\n    return ans",
      code_cpp: "class Solution {\npublic:\n    int subarraysDivByK(vector<int>& nums, int k) {\n        vector<int> counts(k, 0);\n        counts[0] = 1;\n        int cur = 0;\n        int ans = 0;\n        for (int x : nums) {\n            cur = ((cur + x) % k + k) % k;\n            ans += counts[cur];\n            counts[cur]++;\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(k) — remainder count array"
    }
  },
  {
    id: 724,
    title: "Find Pivot Index",
    concept: "Arrays & Hashing",
    subtopic: "Prefix/suffix sums",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/find-pivot-index/",
    description_summary: "Return the leftmost index where the sum of elements strictly to its left equals the sum of elements strictly to its right.",
    solution: {
      intuition: "If you know the total sum of the array and the running left sum, you already know the right sum without another pass: right = total - left - nums[i].",
      approach: "Precomputing prefix and suffix arrays uses O(N) space. Total sum + single running left sum solves it in O(1) space.",
      code: "def pivotIndex(nums):\n    total = sum(nums)\n    left = 0\n    for i, x in enumerate(nums):\n        if left == total - left - x:\n            return i\n        left += x\n    return -1",
      code_cpp: "class Solution {\npublic:\n    int pivotIndex(vector<int>& nums) {\n        int total = accumulate(nums.begin(), nums.end(), 0);\n        int left = 0;\n        for (int i = 0; i < (int)nums.size(); ++i) {\n            if (left == total - left - nums[i]) {\n                return i;\n            }\n            left += nums[i];\n        }\n        return -1;\n    }\n};",
      time_complexity: "O(N) — total sum plus single scan",
      space_complexity: "O(1) — constant variables"
    }
  },
  {
    id: 1480,
    title: "Running Sum of 1d Array",
    concept: "Arrays & Hashing",
    subtopic: "Prefix/suffix sums",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/running-sum-of-1d-array/",
    description_summary: "Return an array runningSum where runningSum[i] = sum(nums[0]..nums[i]).",
    solution: {
      intuition: "Each new prefix sum simply adds the current number to the previous prefix sum instead of re-adding from the start.",
      approach: "Re-summing from 0 takes O(N^2). Accumulating sequentially takes O(N).",
      code: "def runningSum(nums):\n    for i in range(1, len(nums)):\n        nums[i] += nums[i - 1]\n    return nums",
      code_cpp: "class Solution {\npublic:\n    vector<int> runningSum(vector<int>& nums) {\n        for (size_t i = 1; i < nums.size(); ++i) {\n            nums[i] += nums[i - 1];\n        }\n        return nums;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — in-place update"
    }
  },
  {
    id: 1732,
    title: "Find the Highest Altitude",
    concept: "Arrays & Hashing",
    subtopic: "Prefix/suffix sums",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/find-the-highest-altitude/",
    description_summary: "Starting at altitude 0 with net elevation changes given in gain[i], return the highest altitude reached.",
    solution: {
      intuition: "Track the running prefix sum of elevation changes starting from 0 and keep the maximum altitude seen along the hike.",
      approach: "Single pass prefix accumulator with a running maximum.",
      code: "def largestAltitude(gain):\n    alt = 0\n    best = 0\n    for g in gain:\n        alt += g\n        if alt > best:\n            best = alt\n    return best",
      code_cpp: "class Solution {\npublic:\n    int largestAltitude(vector<int>& gain) {\n        int alt = 0;\n        int best = 0;\n        for (int g : gain) {\n            alt += g;\n            best = max(best, alt);\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — single linear scan",
      space_complexity: "O(1) — constant variables"
    }
  },
  {
    id: 1248,
    title: "Count Number of Nice Subarrays",
    concept: "Arrays & Hashing",
    subtopic: "Prefix/suffix sums",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/count-number-of-nice-subarrays/",
    description_summary: "Given an integer array nums and an integer k, return the number of contiguous subarrays containing exactly k odd numbers.",
    solution: {
      intuition: "Replace every even number with 0 and every odd number with 1. Counting subarrays with k odds is identical to Subarray Sum Equals K on this binary projection.",
      approach: "Prefix odd-count array/map counts earlier prefixes with (odd_count - k) odds in O(N).",
      code: "def numberOfSubarrays(nums, k):\n    counts = [0] * (len(nums) + 1)\n    counts[0] = 1\n    odds = 0\n    ans = 0\n    for x in nums:\n        odds += x & 1\n        if odds >= k:\n            ans += counts[odds - k]\n        counts[odds] += 1\n    return ans",
      code_cpp: "class Solution {\npublic:\n    int numberOfSubarrays(vector<int>& nums, int k) {\n        vector<int> counts(nums.size() + 1, 0);\n        counts[0] = 1;\n        int odds = 0;\n        int ans = 0;\n        for (int x : nums) {\n            odds += (x & 1);\n            if (odds >= k) {\n                ans += counts[odds - k];\n            }\n            counts[odds]++;\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(N) — prefix odd-count frequency array"
    }
  },
  {
    id: 930,
    title: "Binary Subarrays With Sum",
    concept: "Arrays & Hashing",
    subtopic: "Prefix/suffix sums",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/binary-subarrays-with-sum/",
    description_summary: "Given a binary array nums and an integer goal, return the number of non-empty subarrays with sum equal to goal.",
    solution: {
      intuition: "Count how many earlier prefix sums equal (current_sum - goal). Since all values are 0 or 1, prefix sums stay within [0, N], allowing an array counter.",
      approach: "Prefix sum frequency array solves in O(N) time without sliding window edge-case splitting.",
      code: "def numSubarraysWithSum(nums, goal):\n    counts = [0] * (len(nums) + 1)\n    counts[0] = 1\n    cur = 0\n    ans = 0\n    for x in nums:\n        cur += x\n        if cur >= goal:\n            ans += counts[cur - goal]\n        counts[cur] += 1\n    return ans",
      code_cpp: "class Solution {\npublic:\n    int numSubarraysWithSum(vector<int>& nums, int goal) {\n        vector<int> counts(nums.size() + 1, 0);\n        counts[0] = 1;\n        int cur = 0;\n        int ans = 0;\n        for (int x : nums) {\n            cur += x;\n            if (cur >= goal) {\n                ans += counts[cur - goal];\n            }\n            counts[cur]++;\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(N) — single linear scan",
      space_complexity: "O(N) — prefix frequency array"
    }
  },
  {
    id: 53,
    title: "Maximum Subarray",
    concept: "Arrays & Hashing",
    subtopic: "Kadane's algorithm",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximum-subarray/",
    description_summary: "Find the contiguous subarray with the largest sum and return its sum.",
    solution: {
      intuition: "Kadane's rule: if the sum you are carrying from the left becomes negative, it is dead weight—drop it and start fresh at the current element.",
      approach: "Brute force checks O(N^2) subarrays; divide-and-conquer takes O(N log N). Kadane's algorithm maintains cur_max = max(x, cur_max + x) in O(N) time and O(1) space.",
      code: "def maxSubArray(nums):\n    cur = best = nums[0]\n    for x in nums[1:]:\n        cur = max(x, cur + x)\n        best = max(best, cur)\n    return best",
      code_cpp: "class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        int cur = nums[0];\n        int best = nums[0];\n        for (size_t i = 1; i < nums.size(); ++i) {\n            cur = max(nums[i], cur + nums[i]);\n            best = max(best, cur);\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — single linear scan",
      space_complexity: "O(1) — constant variables"
    }
  },
  {
    id: 152,
    title: "Maximum Product Subarray",
    concept: "Arrays & Hashing",
    subtopic: "Kadane's algorithm",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximum-product-subarray/",
    description_summary: "Find a contiguous subarray within an integer array that has the largest product and return that product.",
    solution: {
      intuition: "Unlike sums, a huge negative product is one negative multiplier away from becoming the largest positive product. Track BOTH the best max product and worst min product ending here.",
      approach: "Brute force checks O(N^2) subarrays. Tracking (cur_max, cur_min) at each step handles negative flips and zeros in O(N) time and O(1) space.",
      code: "def maxProduct(nums):\n    cur_max = cur_min = best = nums[0]\n    for x in nums[1:]:\n        if x < 0:\n            cur_max, cur_min = cur_min, cur_max\n        cur_max = max(x, cur_max * x)\n        cur_min = min(x, cur_min * x)\n        best = max(best, cur_max)\n    return best",
      code_cpp: "class Solution {\npublic:\n    int maxProduct(vector<int>& nums) {\n        long long curMax = nums[0], curMin = nums[0], best = nums[0];\n        for (size_t i = 1; i < nums.size(); ++i) {\n            long long x = nums[i];\n            if (x < 0) {\n                swap(curMax, curMin);\n            }\n            curMax = max(x, curMax * x);\n            curMin = min(x, curMin * x);\n            best = max(best, curMax);\n        }\n        return (int)best;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 918,
    title: "Maximum Sum Circular Subarray",
    concept: "Arrays & Hashing",
    subtopic: "Kadane's algorithm",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximum-sum-circular-subarray/",
    description_summary: "Find the maximum possible sum of a non-empty subarray of a circular integer array.",
    solution: {
      intuition: "A circular subarray either stays inside the array (standard max Kadane) OR wraps around the ends, which leaves an unpicked contiguous block in the middle—so maximizing the wrap equals (total_sum - min_subarray_sum).",
      approach: "Run max-Kadane and min-Kadane simultaneously in one pass. Guard the all-negative edge case where (total - min_sum) would represent an empty subarray.",
      code: "def maxSubarraySumCircular(nums):\n    total = 0\n    cur_max = max_sum = nums[0]\n    cur_min = min_sum = nums[0]\n    for i, x in enumerate(nums):\n        total += x\n        if i > 0:\n            cur_max = max(x, cur_max + x)\n            max_sum = max(max_sum, cur_max)\n            cur_min = min(x, cur_min + x)\n            min_sum = min(min_sum, cur_min)\n    if max_sum < 0:\n        return max_sum\n    return max(max_sum, total - min_sum)",
      code_cpp: "class Solution {\npublic:\n    int maxSubarraySumCircular(vector<int>& nums) {\n        int total = 0;\n        int curMax = nums[0], maxSum = nums[0];\n        int curMin = nums[0], minSum = nums[0];\n        for (size_t i = 0; i < nums.size(); ++i) {\n            int x = nums[i];\n            total += x;\n            if (i > 0) {\n                curMax = max(x, curMax + x);\n                maxSum = max(maxSum, curMax);\n                curMin = min(x, curMin + x);\n                minSum = min(minSum, curMin);\n            }\n        }\n        if (maxSum < 0) {\n            return maxSum;\n        }\n        return max(maxSum, total - minSum);\n    }\n};",
      time_complexity: "O(N) — single linear scan",
      space_complexity: "O(1) — constant variables"
    }
  },
  {
    id: 121,
    title: "Best Time to Buy and Sell Stock",
    concept: "Arrays & Hashing",
    subtopic: "Kadane's algorithm",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    description_summary: "Choose one day to buy a stock and a later day to sell it to maximize profit; return 0 if no profit is possible.",
    solution: {
      intuition: "To maximize profit selling today, you should have bought at the lowest price seen on any earlier day. Track the running minimum price and update the best profit at each step.",
      approach: "Brute force checks all (buy, sell) pairs in O(N^2). A single-pass running minimum solves it in O(N) time and O(1) space (equivalent to Kadane on price deltas).",
      code: "def maxProfit(prices):\n    min_price = float('inf')\n    best = 0\n    for p in prices:\n        if p < min_price:\n            min_price = p\n        elif p - min_price > best:\n            best = p - min_price\n    return best",
      code_cpp: "class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        int minPrice = INT_MAX;\n        int best = 0;\n        for (int p : prices) {\n            if (p < minPrice) {\n                minPrice = p;\n            } else {\n                best = max(best, p - minPrice);\n            }\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant variables"
    }
  },
  {
    id: 1749,
    title: "Maximum Absolute Sum of Any Subarray",
    concept: "Arrays & Hashing",
    subtopic: "Kadane's algorithm",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/",
    description_summary: "Return the maximum absolute value of the sum of any contiguous subarray (possibly empty).",
    solution: {
      intuition: "Any subarray sum equals prefix[j] - prefix[i]. To maximize |prefix[j] - prefix[i]|, simply find the maximum prefix sum and minimum prefix sum (including 0) and take their difference!",
      approach: "Running both max-Kadane and min-Kadane works, or equivalently tracking (max_prefix - min_prefix) in a single pass.",
      code: "def maxAbsoluteSum(nums):\n    pref = max_p = min_p = 0\n    for x in nums:\n        pref += x\n        if pref > max_p:\n            max_p = pref\n        if pref < min_p:\n            min_p = pref\n    return max_p - min_p",
      code_cpp: "class Solution {\npublic:\n    int maxAbsoluteSum(vector<int>& nums) {\n        int pref = 0, maxP = 0, minP = 0;\n        for (int x : nums) {\n            pref += x;\n            maxP = max(maxP, pref);\n            minP = min(minP, pref);\n        }\n        return maxP - minP;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant variables"
    }
  }
);
