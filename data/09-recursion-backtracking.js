window.DSA_PROBLEMS.push(
  {
    id: 78,
    title: "Subsets",
    concept: "Recursion & Backtracking",
    subtopic: "Subsets",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/subsets/",
    description_summary: "Given an integer array of unique elements, return all possible subsets (the power set).",
    solution: {
      intuition: "At each element, you make a binary choice: include it or skip it. Or equivalently, record every partial path during DFS as you pick the next element from index i..n-1.",
      approach: "Standard DFS backtracking over start index emits all 2^N subsets.",
      code: "def subsets(nums):\n    res = []\n    path = []\n    def dfs(start):\n        res.append(path[:])\n        for i in range(start, len(nums)):\n            path.append(nums[i])\n            dfs(i + 1)\n            path.pop()\n    dfs(0)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> subsets(vector<int>& nums) {\n        vector<vector<int>> res;\n        vector<int> path;\n        dfs(nums, 0, path, res);\n        return res;\n    }\nprivate:\n    void dfs(const vector<int>& nums, int start, vector<int>& path, vector<vector<int>>& res) {\n        res.push_back(path);\n        for (int i = start; i < (int)nums.size(); ++i) {\n            path.push_back(nums[i]);\n            dfs(nums, i + 1, path, res);\n            path.pop_back();\n        }\n    }\n};",
      time_complexity: "O(N * 2^N) — 2^N subsets copied of average size N/2",
      space_complexity: "O(N) — recursion depth (excluding output)"
    }
  },
  {
    id: 90,
    title: "Subsets II",
    concept: "Recursion & Backtracking",
    subtopic: "Subsets",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/subsets-ii/",
    description_summary: "Given an integer array that may contain duplicates, return all unique subsets.",
    solution: {
      intuition: "Sort first so duplicates sit side by side. Within the SAME recursion depth (loop over i), skip nums[i] if i > start and nums[i] == nums[i - 1]—you may take duplicates across levels, never twice at the same choice point.",
      approach: "Sort + level-duplicate pruning avoids set-of-tuples deduplication.",
      code: "def subsetsWithDup(nums):\n    nums.sort()\n    res, path = [], []\n    def dfs(start):\n        res.append(path[:])\n        for i in range(start, len(nums)):\n            if i > start and nums[i] == nums[i - 1]:\n                continue\n            path.append(nums[i])\n            dfs(i + 1)\n            path.pop()\n    dfs(0)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> subsetsWithDup(vector<int>& nums) {\n        sort(nums.begin(), nums.end());\n        vector<vector<int>> res;\n        vector<int> path;\n        dfs(nums, 0, path, res);\n        return res;\n    }\nprivate:\n    void dfs(const vector<int>& nums, int start, vector<int>& path, vector<vector<int>>& res) {\n        res.push_back(path);\n        for (int i = start; i < (int)nums.size(); ++i) {\n            if (i > start && nums[i] == nums[i - 1]) continue;\n            path.push_back(nums[i]);\n            dfs(nums, i + 1, path, res);\n            path.pop_back();\n        }\n    }\n};",
      time_complexity: "O(N * 2^N) — worst-case unique subsets",
      space_complexity: "O(N) — recursion stack"
    }
  },
  {
    id: 1863,
    title: "Sum of All Subset XOR Totals",
    concept: "Recursion & Backtracking",
    subtopic: "Subsets",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/sum-of-all-subset-xor-totals/",
    description_summary: "Return the sum of XOR totals for every subset of nums.",
    solution: {
      intuition: "Branch on include (cur_xor ^ nums[i]) vs exclude (cur_xor) at each index and sum leaf totals—or use bit math: every bit set in at least one number appears in exactly half (2^(n-1)) of all subsets!",
      approach: "Backtracking explores 2^N subsets cleanly; bitwise OR * 2^(N-1) runs in O(N).",
      code: "def subsetXORSum(nums):\n    def dfs(i, cur):\n        if i == len(nums):\n            return cur\n        return dfs(i + 1, cur ^ nums[i]) + dfs(i + 1, cur)\n    return dfs(0, 0)",
      code_cpp: "class Solution {\npublic:\n    int subsetXORSum(vector<int>& nums) {\n        return dfs(nums, 0, 0);\n    }\nprivate:\n    int dfs(const vector<int>& nums, int i, int cur) {\n        if (i == (int)nums.size()) return cur;\n        return dfs(nums, i + 1, cur ^ nums[i]) + dfs(nums, i + 1, cur);\n    }\n};",
      time_complexity: "O(2^N) — binary include/exclude recursion tree",
      space_complexity: "O(N) — recursion depth"
    }
  },
  {
    id: 491,
    title: "Non-decreasing Subsequences",
    concept: "Recursion & Backtracking",
    subtopic: "Subsets",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/non-decreasing-subsequences/",
    description_summary: "Return all unique non-decreasing subsequences of length at least 2 from an unsorted integer array.",
    solution: {
      intuition: "Because we cannot sort the array (order defines subsequences), use a local `used` set inside each recursion level so the same value is never picked twice at the same decision slot.",
      approach: "DFS backtracking with per-level `used` set and monotonicity guard.",
      code: "def findSubsequences(nums):\n    res, path = [], []\n    def dfs(start):\n        if len(path) >= 2:\n            res.append(path[:])\n        used = set()\n        for i in range(start, len(nums)):\n            if nums[i] in used or (path and nums[i] < path[-1]):\n                continue\n            used.add(nums[i])\n            path.append(nums[i])\n            dfs(i + 1)\n            path.pop()\n    dfs(0)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> findSubsequences(vector<int>& nums) {\n        vector<vector<int>> res;\n        vector<int> path;\n        dfs(nums, 0, path, res);\n        return res;\n    }\nprivate:\n    void dfs(const vector<int>& nums, int start, vector<int>& path, vector<vector<int>>& res) {\n        if (path.size() >= 2) res.push_back(path);\n        unordered_set<int> used;\n        for (int i = start; i < (int)nums.size(); ++i) {\n            if (used.count(nums[i]) || (!path.empty() && nums[i] < path.back())) continue;\n            used.insert(nums[i]);\n            path.push_back(nums[i]);\n            dfs(nums, i + 1, path, res);\n            path.pop_back();\n        }\n    }\n};",
      time_complexity: "O(N * 2^N) — worst case",
      space_complexity: "O(N^2) — per-level used sets across depth N"
    }
  },
  {
    id: 1239,
    title: "Maximum Length of a Concatenated String with Unique Characters",
    concept: "Recursion & Backtracking",
    subtopic: "Subsets",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximum-length-of-a-concatenated-string-with-unique-characters/",
    description_summary: "Select a subsequence of strings from arr whose concatenation has all unique characters and maximize its length.",
    solution: {
      intuition: "Represent each valid word (having no internal duplicates) as a 26-bit mask! Two words collide iff (mask1 & mask2) != 0. Backtrack over bitmasks for O(1) collision checks.",
      approach: "Pre-filter valid strings to bitmasks, then DFS subset exploration.",
      code: "def maxLength(arr):\n    masks = []\n    for s in arr:\n        m = 0\n        ok = True\n        for ch in s:\n            bit = 1 << (ord(ch) - 97)\n            if m & bit:\n                ok = False\n                break\n            m |= bit\n        if ok:\n            masks.append((m, len(s)))\n\n    def dfs(i, used_mask):\n        if i == len(masks):\n            return 0\n        best = dfs(i + 1, used_mask)\n        m, length = masks[i]\n        if (used_mask & m) == 0:\n            best = max(best, length + dfs(i + 1, used_mask | m))\n        return best\n\n    return dfs(0, 0)",
      code_cpp: "class Solution {\npublic:\n    int maxLength(vector<string>& arr) {\n        vector<pair<int, int>> masks;\n        for (const string& s : arr) {\n            int m = 0;\n            bool ok = true;\n            for (char ch : s) {\n                int bit = 1 << (ch - 'a');\n                if (m & bit) {\n                    ok = false;\n                    break;\n                }\n                m |= bit;\n            }\n            if (ok) masks.emplace_back(m, (int)s.size());\n        }\n        return dfs(masks, 0, 0);\n    }\nprivate:\n    int dfs(const vector<pair<int, int>>& masks, int i, int usedMask) {\n        if (i == (int)masks.size()) return 0;\n        int best = dfs(masks, i + 1, usedMask);\n        auto [m, len] = masks[i];\n        if ((usedMask & m) == 0) {\n            best = max(best, len + dfs(masks, i + 1, usedMask | m));\n        }\n        return best;\n    }\n};",
      time_complexity: "O(2^N) — N <= 16 words",
      space_complexity: "O(N) — recursion stack"
    }
  },
  {
    id: 784,
    title: "Letter Case Permutation",
    concept: "Recursion & Backtracking",
    subtopic: "Subsets",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/letter-case-permutation/",
    description_summary: "Return all strings formed by toggling each letter in s between lowercase and uppercase (digits stay fixed).",
    solution: {
      intuition: "Walk character by character: digits branch once, letters branch twice (lower and upper). Collect complete strings at index == len(s).",
      approach: "Backtracking over character index toggling alpha cases.",
      code: "def letterCasePermutation(s):\n    res = []\n    buf = list(s)\n    def dfs(i):\n        if i == len(buf):\n            res.append(''.join(buf))\n            return\n        if buf[i].isalpha():\n            buf[i] = buf[i].lower()\n            dfs(i + 1)\n            buf[i] = buf[i].upper()\n            dfs(i + 1)\n        else:\n            dfs(i + 1)\n    dfs(0)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<string> letterCasePermutation(string s) {\n        vector<string> res;\n        dfs(s, 0, res);\n        return res;\n    }\nprivate:\n    void dfs(string& s, int i, vector<string>& res) {\n        if (i == (int)s.size()) {\n            res.push_back(s);\n            return;\n        }\n        if (isalpha(static_cast<unsigned char>(s[i]))) {\n            s[i] = tolower(static_cast<unsigned char>(s[i]));\n            dfs(s, i + 1, res);\n            s[i] = toupper(static_cast<unsigned char>(s[i]));\n            dfs(s, i + 1, res);\n        } else {\n            dfs(s, i + 1, res);\n        }\n    }\n};",
      time_complexity: "O(N * 2^L) — L is number of letters",
      space_complexity: "O(N) — recursion stack and buffer"
    }
  },
  {
    id: 2044,
    title: "Count Number of Maximum Bitwise-OR Subsets",
    concept: "Recursion & Backtracking",
    subtopic: "Subsets",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/count-number-of-maximum-bitwise-or-subsets/",
    description_summary: "Count how many non-empty subsets of nums achieve the maximum possible bitwise OR.",
    solution: {
      intuition: "The maximum possible OR of ANY subset is simply the OR of ALL numbers in nums (bitwise OR never decreases). DFS through subsets; whenever cur_or already equals target_or, all 2^(remaining) extensions also achieve target_or!",
      approach: "Compute max_or upfront, then DFS with early subtree counting shortcut.",
      code: "def countMaxOrSubsets(nums):\n    target = 0\n    for x in nums:\n        target |= x\n    n = len(nums)\n\n    def dfs(i, cur):\n        if cur == target:\n            return 1 << (n - i)\n        if i == n:\n            return 0\n        return dfs(i + 1, cur | nums[i]) + dfs(i + 1, cur)\n\n    return dfs(0, 0)",
      code_cpp: "class Solution {\npublic:\n    int countMaxOrSubsets(vector<int>& nums) {\n        int target = 0;\n        for (int x : nums) target |= x;\n        return dfs(nums, 0, 0, target);\n    }\nprivate:\n    int dfs(const vector<int>& nums, int i, int cur, int target) {\n        int n = nums.size();\n        if (cur == target) return 1 << (n - i);\n        if (i == n) return 0;\n        return dfs(nums, i + 1, cur | nums[i], target) + dfs(nums, i + 1, cur, target);\n    }\n};",
      time_complexity: "O(2^N) worst case (often much faster due to early cut)",
      space_complexity: "O(N) — recursion stack"
    }
  },
  {
    id: 46,
    title: "Permutations",
    concept: "Recursion & Backtracking",
    subtopic: "Permutations",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/permutations/",
    description_summary: "Given an array nums of distinct integers, return all possible permutations.",
    solution: {
      intuition: "At slot idx, swap every candidate from idx..n-1 into position idx, recurse on idx + 1, and swap back to restore state (or track a `used` boolean array).",
      approach: "In-place swap backtracking generates all N! permutations cleanly.",
      code: "def permute(nums):\n    res = []\n    def dfs(idx):\n        if idx == len(nums):\n            res.append(nums[:])\n            return\n        for i in range(idx, len(nums)):\n            nums[idx], nums[i] = nums[i], nums[idx]\n            dfs(idx + 1)\n            nums[idx], nums[i] = nums[i], nums[idx]\n    dfs(0)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> permute(vector<int>& nums) {\n        vector<vector<int>> res;\n        dfs(nums, 0, res);\n        return res;\n    }\nprivate:\n    void dfs(vector<int>& nums, int idx, vector<vector<int>>& res) {\n        if (idx == (int)nums.size()) {\n            res.push_back(nums);\n            return;\n        }\n        for (int i = idx; i < (int)nums.size(); ++i) {\n            swap(nums[idx], nums[i]);\n            dfs(nums, idx + 1, res);\n            swap(nums[idx], nums[i]);\n        }\n    }\n};",
      time_complexity: "O(N * N!) — N! permutations of length N",
      space_complexity: "O(N) — recursion depth"
    }
  },
  {
    id: 47,
    title: "Permutations II",
    concept: "Recursion & Backtracking",
    subtopic: "Permutations",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/permutations-ii/",
    description_summary: "Given a collection of numbers that might contain duplicates, return all unique permutations.",
    solution: {
      intuition: "Use a Counter of available frequencies instead of positional indices! At each slot, iterate over distinct keys in the Counter with count > 0—guaranteeing identical values are never chosen twice at the same slot.",
      approach: "Frequency-map DFS generates each unique permutation exactly once.",
      code: "from collections import Counter\n\ndef permuteUnique(nums):\n    counts = Counter(nums)\n    res, path = [], []\n    def dfs():\n        if len(path) == len(nums):\n            res.append(path[:])\n            return\n        for x in counts:\n            if counts[x] > 0:\n                counts[x] -= 1\n                path.append(x)\n                dfs()\n                path.pop()\n                counts[x] += 1\n    dfs()\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> permuteUnique(vector<int>& nums) {\n        unordered_map<int, int> counts;\n        for (int x : nums) ++counts[x];\n        vector<vector<int>> res;\n        vector<int> path;\n        dfs(nums.size(), counts, path, res);\n        return res;\n    }\nprivate:\n    void dfs(size_t n, unordered_map<int, int>& counts, vector<int>& path, vector<vector<int>>& res) {\n        if (path.size() == n) {\n            res.push_back(path);\n            return;\n        }\n        for (auto& [x, cnt] : counts) {\n            if (cnt > 0) {\n                --cnt;\n                path.push_back(x);\n                dfs(n, counts, path, res);\n                path.pop_back();\n                ++cnt;\n            }\n        }\n    }\n};",
      time_complexity: "O(N * N!) — worst case all distinct",
      space_complexity: "O(N) — counter and recursion path"
    }
  },
  {
    id: 60,
    title: "Permutation Sequence",
    concept: "Recursion & Backtracking",
    subtopic: "Permutations",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/permutation-sequence/",
    description_summary: "Return the kth permutation sequence (1-indexed) of numbers [1, 2, ..., n].",
    solution: {
      intuition: "Do NOT generate all k permutations! With n digits, fixing the first digit leaves (n - 1)! permutations in each block. Divide (k - 1) by (n - 1)! to pick the exact first digit directly, then repeat for the remainder!",
      approach: "Factorial number system (Lehmer code) picks each digit directly in O(N^2).",
      code: "import math\n\ndef getPermutation(n, k):\n    digits = [str(i) for i in range(1, n + 1)]\n    fact = math.factorial(n - 1)\n    k -= 1\n    res = []\n    for rem in range(n - 1, 0, -1):\n        idx, k = divmod(k, fact)\n        res.append(digits.pop(idx))\n        fact //= rem\n    res.append(digits[0])\n    return ''.join(res)",
      code_cpp: "class Solution {\npublic:\n    string getPermutation(int n, int k) {\n        vector<int> digits(n);\n        int fact = 1;\n        for (int i = 0; i < n; ++i) {\n            digits[i] = i + 1;\n            if (i > 0) fact *= i;\n        }\n        --k;\n        string res;\n        for (int rem = n - 1; rem > 0; --rem) {\n            int idx = k / fact;\n            k %= fact;\n            res += to_string(digits[idx]);\n            digits.erase(digits.begin() + idx);\n            fact /= rem;\n        }\n        res += to_string(digits[0]);\n        return res;\n    }\n};",
      time_complexity: "O(N^2) — N list pops",
      space_complexity: "O(N) — remaining digits list"
    }
  },
  {
    id: 1079,
    title: "Letter Tile Possibilities",
    concept: "Recursion & Backtracking",
    subtopic: "Permutations",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/letter-tile-possibilities/",
    description_summary: "Return the number of possible non-empty sequences of letters you can make using the given tiles.",
    solution: {
      intuition: "Every node in a Counter-driven permutation tree (except the root) represents a distinct valid non-empty sequence! Just count 1 for every branch taken where count[ch] > 0.",
      approach: "Frequency-map backtracking counting all non-empty partial paths.",
      code: "from collections import Counter\n\ndef numTilePossibilities(tiles):\n    counts = Counter(tiles)\n    def dfs():\n        total = 0\n        for ch in counts:\n            if counts[ch] > 0:\n                counts[ch] -= 1\n                total += 1 + dfs()\n                counts[ch] += 1\n        return total\n    return dfs()",
      code_cpp: "class Solution {\npublic:\n    int numTilePossibilities(string tiles) {\n        int counts[26] = {};\n        for (char ch : tiles) ++counts[ch - 'A'];\n        return dfs(counts);\n    }\nprivate:\n    int dfs(int counts[26]) {\n        int total = 0;\n        for (int i = 0; i < 26; ++i) {\n            if (counts[i] > 0) {\n                --counts[i];\n                total += 1 + dfs(counts);\n                ++counts[i];\n            }\n        }\n        return total;\n    }\n};",
      time_complexity: "O(sum(N! / prod(c_i!))) — proportional to distinct sequences",
      space_complexity: "O(N) — recursion stack"
    }
  },
  {
    id: 526,
    title: "Beautiful Arrangement",
    concept: "Recursion & Backtracking",
    subtopic: "Permutations",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/beautiful-arrangement/",
    description_summary: "Count permutations of 1..n where for every 1-indexed position i, either perm[i] % i == 0 or i % perm[i] == 0.",
    solution: {
      intuition: "Place numbers backward from position n down to 1 (larger positions have fewer valid divisors/multiples, pruning faster!) and track used numbers via a bitmask.",
      approach: "Backtracking with divisibility pruning and bitmask visited state.",
      code: "def countArrangement(n):\n    def dfs(pos, mask):\n        if pos == 0:\n            return 1\n        total = 0\n        for num in range(1, n + 1):\n            if not (mask & (1 << num)) and (num % pos == 0 or pos % num == 0):\n                total += dfs(pos - 1, mask | (1 << num))\n        return total\n    return dfs(n, 0)",
      code_cpp: "class Solution {\npublic:\n    int countArrangement(int n) {\n        return dfs(n, n, 0);\n    }\nprivate:\n    int dfs(int n, int pos, int mask) {\n        if (pos == 0) return 1;\n        int total = 0;\n        for (int num = 1; num <= n; ++num) {\n            if (!(mask & (1 << num)) && (num % pos == 0 || pos % num == 0)) {\n                total += dfs(n, pos - 1, mask | (1 << num));\n            }\n        }\n        return total;\n    }\n};",
      time_complexity: "O(k) — k is valid arrangements (far less than N!)",
      space_complexity: "O(N) — recursion depth"
    }
  },
  {
    id: 996,
    title: "Number of Squareful Arrays",
    concept: "Recursion & Backtracking",
    subtopic: "Permutations",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/number-of-squareful-arrays/",
    description_summary: "Count unique permutations of nums where the sum of every adjacent pair is a perfect square.",
    solution: {
      intuition: "Build a graph connecting unique numbers whose sum is a perfect square. Backtrack using Counter frequencies and only transition along valid square-sum neighbors—turning N! into tiny valid paths.",
      approach: "Counter-based backtracking pruned by precomputed perfect-square adjacency.",
      code: "import math\nfrom collections import Counter\n\ndef numSquarefulPerms(nums):\n    counts = Counter(nums)\n    adj = {x: [] for x in counts}\n    for x in counts:\n        for y in counts:\n            r = math.isqrt(x + y)\n            if r * r == x + y:\n                adj[x].append(y)\n\n    def dfs(prev, left):\n        if left == 0:\n            return 1\n        total = 0\n        for nxt in adj[prev]:\n            if counts[nxt] > 0:\n                counts[nxt] -= 1\n                total += dfs(nxt, left - 1)\n                counts[nxt] += 1\n        return total\n\n    ans = 0\n    for start in counts:\n        counts[start] -= 1\n        ans += dfs(start, len(nums) - 1)\n        counts[start] += 1\n    return ans",
      code_cpp: "class Solution {\npublic:\n    int numSquarefulPerms(vector<int>& nums) {\n        unordered_map<int, int> counts;\n        for (int x : nums) ++counts[x];\n        unordered_map<int, vector<int>> adj;\n        for (const auto& [x, _] : counts) {\n            for (const auto& [y, __] : counts) {\n                int r = (int)sqrt((double)x + y);\n                if (r * r == x + y) adj[x].push_back(y);\n            }\n        }\n        int ans = 0;\n        for (auto& [start, cnt] : counts) {\n            --cnt;\n            ans += dfs(start, (int)nums.size() - 1, counts, adj);\n            ++cnt;\n        }\n        return ans;\n    }\nprivate:\n    int dfs(int prev, int left, unordered_map<int, int>& counts, unordered_map<int, vector<int>>& adj) {\n        if (left == 0) return 1;\n        int total = 0;\n        for (int nxt : adj[prev]) {\n            if (counts[nxt] > 0) {\n                --counts[nxt];\n                total += dfs(nxt, left - 1, counts, adj);\n                ++counts[nxt];\n            }\n        }\n        return total;\n    }\n};",
      time_complexity: "O(N * 2^N) — strongly pruned by square-sum graph",
      space_complexity: "O(N^2) — adjacency map and recursion stack"
    }
  },
  {
    id: 77,
    title: "Combinations",
    concept: "Recursion & Backtracking",
    subtopic: "Combinations",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/combinations/",
    description_summary: "Return all possible combinations of k numbers chosen from the range [1, n].",
    solution: {
      intuition: "Pick numbers strictly ascending from start to n. Prune the loop upper bound to (n - need + 1) because starting any higher leaves too few numbers to finish the combination.",
      approach: "DFS combination generator with remaining-length upper-bound pruning.",
      code: "def combine(n, k):\n    res, path = [], []\n    def dfs(start):\n        need = k - len(path)\n        if need == 0:\n            res.append(path[:])\n            return\n        for i in range(start, n - need + 2):\n            path.append(i)\n            dfs(i + 1)\n            path.pop()\n    dfs(1)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> combine(int n, int k) {\n        vector<vector<int>> res;\n        vector<int> path;\n        dfs(n, k, 1, path, res);\n        return res;\n    }\nprivate:\n    void dfs(int n, int k, int start, vector<int>& path, vector<vector<int>>& res) {\n        int need = k - (int)path.size();\n        if (need == 0) {\n            res.push_back(path);\n            return;\n        }\n        for (int i = start; i <= n - need + 1; ++i) {\n            path.push_back(i);\n            dfs(n, k, i + 1, path, res);\n            path.pop_back();\n        }\n    }\n};",
      time_complexity: "O(k * C(n, k)) — exact number of output elements",
      space_complexity: "O(k) — recursion depth"
    }
  },
  {
    id: 39,
    title: "Combination Sum",
    concept: "Recursion & Backtracking",
    subtopic: "Combinations",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/combination-sum/",
    description_summary: "Find all unique combinations of distinct candidates that sum to target, where each number may be chosen unlimited times.",
    solution: {
      intuition: "Sort candidates first. At index i, you can reuse candidates[i] by recursing with the SAME index i (not i + 1). The moment candidates[i] > remaining_target, break out of the loop early!",
      approach: "Sorted DFS allowing index reuse with early overshoot break.",
      code: "def combinationSum(candidates, target):\n    candidates.sort()\n    res, path = [], []\n    def dfs(start, rem):\n        if rem == 0:\n            res.append(path[:])\n            return\n        for i in range(start, len(candidates)):\n            if candidates[i] > rem:\n                break\n            path.append(candidates[i])\n            dfs(i, rem - candidates[i])\n            path.pop()\n    dfs(0, target)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {\n        sort(candidates.begin(), candidates.end());\n        vector<vector<int>> res;\n        vector<int> path;\n        dfs(candidates, 0, target, path, res);\n        return res;\n    }\nprivate:\n    void dfs(const vector<int>& cand, int start, int rem, vector<int>& path, vector<vector<int>>& res) {\n        if (rem == 0) {\n            res.push_back(path);\n            return;\n        }\n        for (int i = start; i < (int)cand.size(); ++i) {\n            if (cand[i] > rem) break;\n            path.push_back(cand[i]);\n            dfs(cand, i, rem - cand[i], path, res);\n            path.pop_back();\n        }\n    }\n};",
      time_complexity: "O(N^(T/M)) — T target, M min candidate",
      space_complexity: "O(T/M) — max recursion depth"
    }
  },
  {
    id: 40,
    title: "Combination Sum II",
    concept: "Recursion & Backtracking",
    subtopic: "Combinations",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/combination-sum-ii/",
    description_summary: "Find all unique combinations in candidates (which may have duplicates) that sum to target using each element at most once.",
    solution: {
      intuition: "Sort candidates, advance to i + 1 (no reuse), break when candidates[i] > rem, and skip level duplicates (i > start and candidates[i] == candidates[i - 1]).",
      approach: "Sorted backtracking with level deduplication and overshoot pruning.",
      code: "def combinationSum2(candidates, target):\n    candidates.sort()\n    res, path = [], []\n    def dfs(start, rem):\n        if rem == 0:\n            res.append(path[:])\n            return\n        for i in range(start, len(candidates)):\n            if candidates[i] > rem:\n                break\n            if i > start and candidates[i] == candidates[i - 1]:\n                continue\n            path.append(candidates[i])\n            dfs(i + 1, rem - candidates[i])\n            path.pop()\n    dfs(0, target)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> combinationSum2(vector<int>& candidates, int target) {\n        sort(candidates.begin(), candidates.end());\n        vector<vector<int>> res;\n        vector<int> path;\n        dfs(candidates, 0, target, path, res);\n        return res;\n    }\nprivate:\n    void dfs(const vector<int>& cand, int start, int rem, vector<int>& path, vector<vector<int>>& res) {\n        if (rem == 0) {\n            res.push_back(path);\n            return;\n        }\n        for (int i = start; i < (int)cand.size(); ++i) {\n            if (cand[i] > rem) break;\n            if (i > start && cand[i] == cand[i - 1]) continue;\n            path.push_back(cand[i]);\n            dfs(cand, i + 1, rem - cand[i], path, res);\n            path.pop_back();\n        }\n    }\n};",
      time_complexity: "O(2^N) — worst case subset combinations",
      space_complexity: "O(N) — recursion depth"
    }
  },
  {
    id: 216,
    title: "Combination Sum III",
    concept: "Recursion & Backtracking",
    subtopic: "Combinations",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/combination-sum-iii/",
    description_summary: "Find all valid combinations of k distinct digits from 1..9 that sum up to n.",
    solution: {
      intuition: "Search ascending digits from 1..9 while tracking remaining slots k and remaining sum n. Stop immediately when len(path) == k or digit > rem.",
      approach: "Bounded backtracking over 9 digits.",
      code: "def combinationSum3(k, n):\n    res, path = [], []\n    def dfs(start, rem):\n        if len(path) == k:\n            if rem == 0:\n                res.append(path[:])\n            return\n        for d in range(start, 10):\n            if d > rem:\n                break\n            path.append(d)\n            dfs(d + 1, rem - d)\n            path.pop()\n    dfs(1, n)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> combinationSum3(int k, int n) {\n        vector<vector<int>> res;\n        vector<int> path;\n        dfs(k, 1, n, path, res);\n        return res;\n    }\nprivate:\n    void dfs(int k, int start, int rem, vector<int>& path, vector<vector<int>>& res) {\n        if ((int)path.size() == k) {\n            if (rem == 0) res.push_back(path);\n            return;\n        }\n        for (int d = start; d <= 9; ++d) {\n            if (d > rem) break;\n            path.push_back(d);\n            dfs(k, d + 1, rem - d, path, res);\n            path.pop_back();\n        }\n    }\n};",
      time_complexity: "O(C(9, k)) — bounded by 512 subsets",
      space_complexity: "O(k) — recursion depth"
    }
  },
  {
    id: 17,
    title: "Letter Combinations of a Phone Number",
    concept: "Recursion & Backtracking",
    subtopic: "Combinations",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
    description_summary: "Return all possible letter combinations that a string of digits 2-9 could represent on a telephone keypad.",
    solution: {
      intuition: "Each digit position i maps to 3 or 4 candidate letters. Walk index i forward choosing one mapped letter per digit until i == len(digits).",
      approach: "Backtracking Cartesian product across keypad mappings.",
      code: "def letterCombinations(digits):\n    if not digits:\n        return []\n    pad = {'2':'abc','3':'def','4':'ghi','5':'jkl','6':'mno','7':'pqrs','8':'tuv','9':'wxyz'}\n    res, path = [], []\n    def dfs(i):\n        if i == len(digits):\n            res.append(''.join(path))\n            return\n        for ch in pad[digits[i]]:\n            path.append(ch)\n            dfs(i + 1)\n            path.pop()\n    dfs(0)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<string> letterCombinations(string digits) {\n        if (digits.empty()) return {};\n        static const string pad[] = {\"\", \"\", \"abc\", \"def\", \"ghi\", \"jkl\", \"mno\", \"pqrs\", \"tuv\", \"wxyz\"};\n        vector<string> res;\n        string path;\n        dfs(digits, 0, pad, path, res);\n        return res;\n    }\nprivate:\n    void dfs(const string& digits, int i, const string pad[], string& path, vector<string>& res) {\n        if (i == (int)digits.size()) {\n            res.push_back(path);\n            return;\n        }\n        for (char ch : pad[digits[i] - '0']) {\n            path.push_back(ch);\n            dfs(digits, i + 1, pad, path, res);\n            path.pop_back();\n        }\n    }\n};",
      time_complexity: "O(N * 4^N) — at most 4 choices per digit",
      space_complexity: "O(N) — recursion depth"
    }
  },
  {
    id: 22,
    title: "Generate Parentheses",
    concept: "Recursion & Backtracking",
    subtopic: "Combinations",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/generate-parentheses/",
    description_summary: "Generate all valid combinations of n pairs of well-formed parentheses.",
    solution: {
      intuition: "Build left to right tracking open_count and close_count. You may add '(' whenever open_count < n, and you may add ')' ONLY when close_count < open_count.",
      approach: "Constrained backtracking generates strictly valid Catalan-number strings with zero wasted branches.",
      code: "def generateParenthesis(n):\n    res, path = [], []\n    def dfs(o, c):\n        if len(path) == 2 * n:\n            res.append(''.join(path))\n            return\n        if o < n:\n            path.append('(')\n            dfs(o + 1, c)\n            path.pop()\n        if c < o:\n            path.append(')')\n            dfs(o, c + 1)\n            path.pop()\n    dfs(0, 0)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<string> generateParenthesis(int n) {\n        vector<string> res;\n        string path;\n        dfs(n, 0, 0, path, res);\n        return res;\n    }\nprivate:\n    void dfs(int n, int o, int c, string& path, vector<string>& res) {\n        if ((int)path.size() == 2 * n) {\n            res.push_back(path);\n            return;\n        }\n        if (o < n) {\n            path.push_back('(');\n            dfs(n, o + 1, c, path, res);\n            path.pop_back();\n        }\n        if (c < o) {\n            path.push_back(')');\n            dfs(n, o, c + 1, path, res);\n            path.pop_back();\n        }\n    }\n};",
      time_complexity: "O(4^N / sqrt(N)) — Catalan number output size",
      space_complexity: "O(N) — recursion depth 2N"
    }
  },
  {
    id: 93,
    title: "Restore IP Addresses",
    concept: "Recursion & Backtracking",
    subtopic: "Combinations",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/restore-ip-addresses/",
    description_summary: "Return all valid IPv4 addresses formed by inserting three dots into digit string s (segments 0..255, no leading zeros).",
    solution: {
      intuition: "Try cutting 1, 2, or 3 digits for each of the 4 octets. Reject segments > 255 or multi-digit segments starting with '0'. Also prune whenever remaining digits cannot fit in remaining octets.",
      approach: "4-level bounded backtracking with octet validity checks.",
      code: "def restoreIpAddresses(s):\n    res, parts = [], []\n    def dfs(i):\n        if len(parts) == 4:\n            if i == len(s):\n                res.append('.'.join(parts))\n            return\n        for l in (1, 2, 3):\n            if i + l > len(s):\n                break\n            seg = s[i:i + l]\n            if (l > 1 and seg[0] == '0') or int(seg) > 255:\n                continue\n            parts.append(seg)\n            dfs(i + l)\n            parts.pop()\n    dfs(0)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<string> restoreIpAddresses(string s) {\n        vector<string> res, parts;\n        dfs(s, 0, parts, res);\n        return res;\n    }\nprivate:\n    void dfs(const string& s, int i, vector<string>& parts, vector<string>& res) {\n        if (parts.size() == 4) {\n            if (i == (int)s.size()) {\n                res.push_back(parts[0] + \".\" + parts[1] + \".\" + parts[2] + \".\" + parts[3]);\n            }\n            return;\n        }\n        for (int len = 1; len <= 3; ++len) {\n            if (i + len > (int)s.size()) break;\n            string seg = s.substr(i, len);\n            if ((len > 1 && seg[0] == '0') || stoi(seg) > 255) continue;\n            parts.push_back(seg);\n            dfs(s, i + len, parts, res);\n            parts.pop_back();\n        }\n    }\n};",
      time_complexity: "O(1) — at most 3^4 = 81 splits (since IP length <= 12)",
      space_complexity: "O(1) — depth at most 4"
    }
  },
  {
    id: 131,
    title: "Palindrome Partitioning",
    concept: "Recursion & Backtracking",
    subtopic: "Combinations",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/palindrome-partitioning/",
    description_summary: "Partition string s so every substring in the partition is a palindrome; return all possible partitions.",
    solution: {
      intuition: "At index start, try every prefix s[start : end + 1] that is a palindrome, push it to the current partition, and recurse from end + 1.",
      approach: "Backtracking over cut positions (optionally precomputing a palindrome DP table).",
      code: "def partition(s):\n    res, path = [], []\n    def dfs(start):\n        if start == len(s):\n            res.append(path[:])\n            return\n        for end in range(start, len(s)):\n            sub = s[start:end + 1]\n            if sub == sub[::-1]:\n                path.append(sub)\n                dfs(end + 1)\n                path.pop()\n    dfs(0)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<string>> partition(string s) {\n        vector<vector<string>> res;\n        vector<string> path;\n        dfs(s, 0, path, res);\n        return res;\n    }\nprivate:\n    bool isPal(const string& s, int l, int r) {\n        while (l < r) {\n            if (s[l++] != s[r--]) return false;\n        }\n        return true;\n    }\n    void dfs(const string& s, int start, vector<string>& path, vector<vector<string>>& res) {\n        if (start == (int)s.size()) {\n            res.push_back(path);\n            return;\n        }\n        for (int end = start; end < (int)s.size(); ++end) {\n            if (isPal(s, start, end)) {\n                path.push_back(s.substr(start, end - start + 1));\n                dfs(s, end + 1, path, res);\n                path.pop_back();\n            }\n        }\n    }\n};",
      time_complexity: "O(N * 2^N) — up to 2^(N-1) partitions",
      space_complexity: "O(N) — recursion stack"
    }
  },
  {
    id: 79,
    title: "Word Search",
    concept: "Recursion & Backtracking",
    subtopic: "Pruning",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/word-search/",
    description_summary: "Return true if word exists in an m x n character grid using orthogonally adjacent cells without reusing any cell.",
    solution: {
      intuition: "Start DFS from any cell matching word[0]. Temporarily overwrite board[r][c] with '#' to mark it visited in-place, explore 4 neighbors for word[k+1], then restore the character on backtrack. Reverse word if its last char is rarer than its first!",
      approach: "In-place grid DFS backtracking with character-frequency reversal pruning.",
      code: "def exist(board, word):\n    m, n = len(board), len(board[0])\n    def dfs(r, c, k):\n        if k == len(word):\n            return True\n        if not (0 <= r < m and 0 <= c < n) or board[r][c] != word[k]:\n            return False\n        ch = board[r][c]\n        board[r][c] = '#'\n        found = (dfs(r + 1, c, k + 1) or dfs(r - 1, c, k + 1) or\n                 dfs(r, c + 1, k + 1) or dfs(r, c - 1, k + 1))\n        board[r][c] = ch\n        return found\n\n    for r in range(m):\n        for c in range(n):\n            if dfs(r, c, 0):\n                return True\n    return False",
      code_cpp: "class Solution {\npublic:\n    bool exist(vector<vector<char>>& board, string word) {\n        int m = board.size(), n = board[0].size();\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (dfs(board, word, r, c, 0)) return true;\n            }\n        }\n        return false;\n    }\nprivate:\n    bool dfs(vector<vector<char>>& board, const string& word, int r, int c, int k) {\n        if (k == (int)word.size()) return true;\n        int m = board.size(), n = board[0].size();\n        if (r < 0 || r >= m || c < 0 || c >= n || board[r][c] != word[k]) return false;\n        char ch = board[r][c];\n        board[r][c] = '#';\n        bool found = dfs(board, word, r + 1, c, k + 1) || dfs(board, word, r - 1, c, k + 1) ||\n                     dfs(board, word, r, c + 1, k + 1) || dfs(board, word, r, c - 1, k + 1);\n        board[r][c] = ch;\n        return found;\n    }\n};",
      time_complexity: "O(M * N * 3^L) — branching factor 3 after first step",
      space_complexity: "O(L) — recursion depth equal to word length"
    }
  },
  {
    id: 212,
    title: "Word Search II",
    concept: "Recursion & Backtracking",
    subtopic: "Pruning",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/word-search-ii/",
    description_summary: "Find all words from a dictionary that can be formed on a 2D character board simultaneously.",
    solution: {
      intuition: "Running Word Search separately for every dictionary word repeats the same grid walks. Instead, insert ALL words into a Trie and walk the grid ONCE while stepping through Trie nodes simultaneously, pruning finished Trie leaves!",
      approach: "Trie + grid DFS backtracking with dead-branch Trie pruning.",
      code: "def findWords(board, words):\n    trie = {}\n    for w in words:\n        node = trie\n        for ch in w:\n            node = node.setdefault(ch, {})\n        node['$'] = w\n\n    m, n = len(board), len(board[0])\n    res = []\n\n    def dfs(r, c, parent):\n        ch = board[r][c]\n        cur = parent[ch]\n        word = cur.pop('$', None)\n        if word:\n            res.append(word)\n        board[r][c] = '#'\n        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < m and 0 <= nc < n and board[nr][nc] in cur:\n                dfs(nr, nc, cur)\n        board[r][c] = ch\n        if not cur:\n            del parent[ch]\n\n    for r in range(m):\n        for c in range(n):\n            if board[r][c] in trie:\n                dfs(r, c, trie)\n    return res",
      code_cpp: "class Solution {\n    struct TrieNode {\n        TrieNode* children[26]{};\n        string word;\n        int active = 0;\n    };\npublic:\n    vector<string> findWords(vector<vector<char>>& board, vector<string>& words) {\n        TrieNode root;\n        for (const string& w : words) {\n            TrieNode* node = &root;\n            for (char ch : w) {\n                int idx = ch - 'a';\n                if (!node->children[idx]) node->children[idx] = new TrieNode();\n                node = node->children[idx];\n                ++node->active;\n            }\n            node->word = w;\n        }\n        int m = board.size(), n = board[0].size();\n        vector<string> res;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                TrieNode* nxt = root.children[board[r][c] - 'a'];\n                if (nxt && nxt->active > 0) dfs(board, r, c, nxt, res);\n            }\n        }\n        return res;\n    }\nprivate:\n    int dfs(vector<vector<char>>& board, int r, int c, TrieNode* cur, vector<string>& res) {\n        int found = 0;\n        if (!cur->word.empty()) {\n            res.push_back(cur->word);\n            cur->word.clear();\n            ++found;\n        }\n        char ch = board[r][c];\n        board[r][c] = '#';\n        int m = board.size(), n = board[0].size();\n        static const int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        for (auto& d : dirs) {\n            int nr = r + d[0], nc = c + d[1];\n            if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] != '#') {\n                TrieNode* nxt = cur->children[board[nr][nc] - 'a'];\n                if (nxt && nxt->active > 0) found += dfs(board, nr, nc, nxt, res);\n            }\n        }\n        board[r][c] = ch;\n        cur->active -= found;\n        return found;\n    }\n};",
      time_complexity: "O(M * N * 3^L) — single combined grid search",
      space_complexity: "O(W * L) — Trie storing dictionary words"
    }
  },
  {
    id: 51,
    title: "N-Queens",
    concept: "Recursion & Backtracking",
    subtopic: "Pruning",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/n-queens/",
    description_summary: "Place n queens on an n x n chessboard so no two queens attack each other; return all distinct board configurations.",
    solution: {
      intuition: "Place one queen per row. Every cell on the same main diagonal shares (row - col), and every cell on the same anti-diagonal shares (row + col). Track occupied cols, (r - c), and (r + c) sets for O(1) conflict checks.",
      approach: "Row-by-row backtracking with three O(1) hash/boolean conflict trackers.",
      code: "def solveNQueens(n):\n    cols, diag1, diag2 = set(), set(), set()\n    board = [['.'] * n for _ in range(n)]\n    res = []\n\n    def dfs(r):\n        if r == n:\n            res.append([''.join(row) for row in board])\n            return\n        for c in range(n):\n            if c in cols or (r - c) in diag1 or (r + c) in diag2:\n                continue\n            cols.add(c); diag1.add(r - c); diag2.add(r + c)\n            board[r][c] = 'Q'\n            dfs(r + 1)\n            board[r][c] = '.'\n            cols.remove(c); diag1.remove(r - c); diag2.remove(r + c)\n\n    dfs(0)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<string>> solveNQueens(int n) {\n        vector<vector<string>> res;\n        vector<string> board(n, string(n, '.'));\n        vector<bool> cols(n, false), diag1(2 * n, false), diag2(2 * n, false);\n        dfs(n, 0, cols, diag1, diag2, board, res);\n        return res;\n    }\nprivate:\n    void dfs(int n, int r, vector<bool>& cols, vector<bool>& d1, vector<bool>& d2,\n             vector<string>& board, vector<vector<string>>& res) {\n        if (r == n) {\n            res.push_back(board);\n            return;\n        }\n        for (int c = 0; c < n; ++c) {\n            if (cols[c] || d1[r - c + n] || d2[r + c]) continue;\n            cols[c] = d1[r - c + n] = d2[r + c] = true;\n            board[r][c] = 'Q';\n            dfs(n, r + 1, cols, d1, d2, board, res);\n            board[r][c] = '.';\n            cols[c] = d1[r - c + n] = d2[r + c] = false;\n        }\n    }\n};",
      time_complexity: "O(N!) — heavily pruned permutation tree",
      space_complexity: "O(N^2) — board and recursion depth N"
    }
  },
  {
    id: 52,
    title: "N-Queens II",
    concept: "Recursion & Backtracking",
    subtopic: "Pruning",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/n-queens-ii/",
    description_summary: "Return the total number of distinct n-queens solutions.",
    solution: {
      intuition: "Same row-by-row placement using three integer bitmasks (cols, diag1 shifted left, diag2 shifted right) so we do not even build board strings—just count valid leaves.",
      approach: "Bitmask conflict pruning counts solutions in ultra-fast constant space.",
      code: "def totalNQueens(n):\n    full = (1 << n) - 1\n    def dfs(cols, d1, d2):\n        if cols == full:\n            return 1\n        avail = full & ~(cols | d1 | d2)\n        cnt = 0\n        while avail:\n            bit = avail & -avail\n            avail -= bit\n            cnt += dfs(cols | bit, (d1 | bit) << 1, (d2 | bit) >> 1)\n        return cnt\n    return dfs(0, 0, 0)",
      code_cpp: "class Solution {\npublic:\n    int totalNQueens(int n) {\n        int full = (1 << n) - 1;\n        return dfs(full, 0, 0, 0);\n    }\nprivate:\n    int dfs(int full, int cols, int d1, int d2) {\n        if (cols == full) return 1;\n        int avail = full & ~(cols | d1 | d2);\n        int cnt = 0;\n        while (avail) {\n            int bit = avail & -avail;\n            avail -= bit;\n            cnt += dfs(full, cols | bit, (d1 | bit) << 1, (d2 | bit) >> 1);\n        }\n        return cnt;\n    }\n};",
      time_complexity: "O(N!) — bitmask-pruned search",
      space_complexity: "O(N) — recursion depth"
    }
  },
  {
    id: 37,
    title: "Sudoku Solver",
    concept: "Recursion & Backtracking",
    subtopic: "Pruning",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/sudoku-solver/",
    description_summary: "Solve a partially filled 9x9 Sudoku puzzle in-place.",
    solution: {
      intuition: "Track used digits in rows[9], cols[9], and boxes[9] using 9-bit masks (or sets). Collect all empty cells; pick the next empty cell (or the one with fewest candidates), try valid digits 1..9, and backtrack on dead ends.",
      approach: "Empty-cell list + bitmask row/col/box pruning solves 9x9 boards rapidly.",
      code: "def solveSudoku(board):\n    rows, cols, boxes = [0] * 9, [0] * 9, [0] * 9\n    empties = []\n    for r in range(9):\n        for c in range(9):\n            if board[r][c] == '.':\n                empties.append((r, c))\n            else:\n                bit = 1 << int(board[r][c])\n                rows[r] |= bit\n                cols[c] |= bit\n                boxes[(r // 3) * 3 + c // 3] |= bit\n\n    def dfs(idx):\n        if idx == len(empties):\n            return True\n        r, c = empties[idx]\n        b = (r // 3) * 3 + c // 3\n        used = rows[r] | cols[c] | boxes[b]\n        for d in range(1, 10):\n            bit = 1 << d\n            if used & bit:\n                continue\n            board[r][c] = str(d)\n            rows[r] |= bit; cols[c] |= bit; boxes[b] |= bit\n            if dfs(idx + 1):\n                return True\n            rows[r] ^= bit; cols[c] ^= bit; boxes[b] ^= bit\n            board[r][c] = '.'\n        return False\n\n    dfs(0)",
      code_cpp: "class Solution {\npublic:\n    void solveSudoku(vector<vector<char>>& board) {\n        int rows[9] = {}, cols[9] = {}, boxes[9] = {};\n        vector<pair<int, int>> empties;\n        for (int r = 0; r < 9; ++r) {\n            for (int c = 0; c < 9; ++c) {\n                if (board[r][c] == '.') {\n                    empties.emplace_back(r, c);\n                } else {\n                    int bit = 1 << (board[r][c] - '0');\n                    rows[r] |= bit;\n                    cols[c] |= bit;\n                    boxes[(r / 3) * 3 + c / 3] |= bit;\n                }\n            }\n        }\n        dfs(board, empties, 0, rows, cols, boxes);\n    }\nprivate:\n    bool dfs(vector<vector<char>>& board, const vector<pair<int, int>>& empties, int idx,\n             int rows[9], int cols[9], int boxes[9]) {\n        if (idx == (int)empties.size()) return true;\n        auto [r, c] = empties[idx];\n        int b = (r / 3) * 3 + c / 3;\n        int used = rows[r] | cols[c] | boxes[b];\n        for (int d = 1; d <= 9; ++d) {\n            int bit = 1 << d;\n            if (used & bit) continue;\n            board[r][c] = '0' + d;\n            rows[r] |= bit; cols[c] |= bit; boxes[b] |= bit;\n            if (dfs(board, empties, idx + 1, rows, cols, boxes)) return true;\n            rows[r] ^= bit; cols[c] ^= bit; boxes[b] ^= bit;\n            board[r][c] = '.';\n        }\n        return false;\n    }\n};",
      time_complexity: "O(9^E) worst case — heavily pruned in practice",
      space_complexity: "O(E) — E empty cells on recursion stack"
    }
  },
  {
    id: 473,
    title: "Matchsticks to Square",
    concept: "Recursion & Backtracking",
    subtopic: "Pruning",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/matchsticks-to-square/",
    description_summary: "Determine if all matchsticks can be used without breaking to form one square.",
    solution: {
      intuition: "Total length must be divisible by 4, giving target side = total // 4. Sort matchsticks DESCENDING so oversized sticks fail fast, and skip symmetric empty/identical sides during DFS.",
      approach: "Descending sort + 4-bucket backtracking with identical-bucket-length deduplication.",
      code: "def makesquare(matchsticks):\n    total = sum(matchsticks)\n    if total % 4 != 0:\n        return False\n    side = total // 4\n    matchsticks.sort(reverse=True)\n    if matchsticks[0] > side:\n        return False\n    sides = [0] * 4\n\n    def dfs(i):\n        if i == len(matchsticks):\n            return True\n        stick = matchsticks[i]\n        for s in range(4):\n            if sides[s] + stick <= side and sides[s] not in sides[:s]:\n                sides[s] += stick\n                if dfs(i + 1):\n                    return True\n                sides[s] -= stick\n        return False\n\n    return dfs(0)",
      code_cpp: "class Solution {\npublic:\n    bool makesquare(vector<int>& matchsticks) {\n        long long total = accumulate(matchsticks.begin(), matchsticks.end(), 0LL);\n        if (total % 4 != 0) return false;\n        int side = total / 4;\n        sort(matchsticks.rbegin(), matchsticks.rend());\n        if (matchsticks[0] > side) return false;\n        int sides[4] = {};\n        return dfs(matchsticks, 0, side, sides);\n    }\nprivate:\n    bool dfs(const vector<int>& sticks, int i, int side, int sides[4]) {\n        if (i == (int)sticks.size()) return true;\n        int stick = sticks[i];\n        for (int s = 0; s < 4; ++s) {\n            if (sides[s] + stick > side) continue;\n            bool seen = false;\n            for (int k = 0; k < s; ++k) {\n                if (sides[k] == sides[s]) { seen = true; break; }\n            }\n            if (seen) continue;\n            sides[s] += stick;\n            if (dfs(sticks, i + 1, side, sides)) return true;\n            sides[s] -= stick;\n        }\n        return false;\n    }\n};",
      time_complexity: "O(4^N) worst case — aggressively pruned by sort & duplicate-side skip",
      space_complexity: "O(N) — recursion stack"
    }
  },
  {
    id: 698,
    title: "Partition to K Equal Sum Subsets",
    concept: "Recursion & Backtracking",
    subtopic: "Pruning",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/partition-to-k-equal-sum-subsets/",
    description_summary: "Check whether nums can be partitioned into k non-empty subsets that all share the exact same sum.",
    solution: {
      intuition: "Fill one bucket at a time up to target = total // k rather than tossing elements across k buckets. Sort descending so large items prune early, and skip duplicate adjacent values when backtracking.",
      approach: "Bucket-by-bucket DFS with descending sort and fail-fast duplicate pruning.",
      code: "def canPartitionKSubsets(nums, k):\n    total = sum(nums)\n    if total % k != 0:\n        return False\n    target = total // k\n    nums.sort(reverse=True)\n    if nums[0] > target:\n        return False\n    used = [False] * len(nums)\n\n    def dfs(buckets_left, cur_sum, start):\n        if buckets_left == 1:\n            return True\n        if cur_sum == target:\n            return dfs(buckets_left - 1, 0, 0)\n        for i in range(start, len(nums)):\n            if used[i] or cur_sum + nums[i] > target:\n                continue\n            if i > 0 and nums[i] == nums[i - 1] and not used[i - 1]:\n                continue\n            used[i] = True\n            if dfs(buckets_left, cur_sum + nums[i], i + 1):\n                return True\n            used[i] = False\n            if cur_sum == 0:\n                break\n        return False\n\n    return dfs(k, 0, 0)",
      code_cpp: "class Solution {\npublic:\n    bool canPartitionKSubsets(vector<int>& nums, int k) {\n        int total = accumulate(nums.begin(), nums.end(), 0);\n        if (total % k != 0) return false;\n        int target = total / k;\n        sort(nums.rbegin(), nums.rend());\n        if (nums[0] > target) return false;\n        vector<bool> used(nums.size(), false);\n        return dfs(nums, target, k, 0, 0, used);\n    }\nprivate:\n    bool dfs(const vector<int>& nums, int target, int bucketsLeft, int curSum, int start, vector<bool>& used) {\n        if (bucketsLeft == 1) return true;\n        if (curSum == target) return dfs(nums, target, bucketsLeft - 1, 0, 0, used);\n        for (int i = start; i < (int)nums.size(); ++i) {\n            if (used[i] || curSum + nums[i] > target) continue;\n            if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;\n            used[i] = true;\n            if (dfs(nums, target, bucketsLeft, curSum + nums[i], i + 1, used)) return true;\n            used[i] = false;\n            if (curSum == 0) break;\n        }\n        return false;\n    }\n};",
      time_complexity: "O(k * 2^N) — strongly pruned",
      space_complexity: "O(N) — used array and recursion stack"
    }
  },
  {
    id: 282,
    title: "Expression Add Operators",
    concept: "Recursion & Backtracking",
    subtopic: "Pruning",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/expression-add-operators/",
    description_summary: "Insert '+', '-', or '*' between digits of num so the expression evaluates to target.",
    solution: {
      intuition: "To handle '*' precedence without re-evaluating the expression, carry BOTH `cur_val` and `prev_term`! On '*', undo `prev_term` from `cur_val` and add `prev_term * cur_num` instead. Reject multi-digit chunks starting with '0'.",
      approach: "DFS over digit splits tracking (cur_val, prev_term) for O(1) operator precedence.",
      code: "def addOperators(num, target):\n    res = []\n    def dfs(idx, expr, val, prev):\n        if idx == len(num):\n            if val == target:\n                res.append(expr)\n            return\n        for end in range(idx, len(num)):\n            if end > idx and num[idx] == '0':\n                break\n            s_cur = num[idx:end + 1]\n            cur = int(s_cur)\n            if idx == 0:\n                dfs(end + 1, s_cur, cur, cur)\n            else:\n                dfs(end + 1, expr + '+' + s_cur, val + cur, cur)\n                dfs(end + 1, expr + '-' + s_cur, val - cur, -cur)\n                dfs(end + 1, expr + '*' + s_cur, val - prev + prev * cur, prev * cur)\n    dfs(0, '', 0, 0)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<string> addOperators(string num, int target) {\n        vector<string> res;\n        dfs(num, target, 0, \"\", 0, 0, res);\n        return res;\n    }\nprivate:\n    void dfs(const string& num, int target, int idx, const string& expr,\n             long long val, long long prev, vector<string>& res) {\n        if (idx == (int)num.size()) {\n            if (val == target) res.push_back(expr);\n            return;\n        }\n        for (int end = idx; end < (int)num.size(); ++end) {\n            if (end > idx && num[idx] == '0') break;\n            string sCur = num.substr(idx, end - idx + 1);\n            long long cur = stoll(sCur);\n            if (idx == 0) {\n                dfs(num, target, end + 1, sCur, cur, cur, res);\n            } else {\n                dfs(num, target, end + 1, expr + '+' + sCur, val + cur, cur, res);\n                dfs(num, target, end + 1, expr + '-' + sCur, val - cur, -cur, res);\n                dfs(num, target, end + 1, expr + '*' + sCur, val - prev + prev * cur, prev * cur, res);\n            }\n        }\n    }\n};",
      time_complexity: "O(N * 4^N) — up to 4 choices per gap",
      space_complexity: "O(N) — recursion depth"
    }
  },
  {
    id: 301,
    title: "Remove Invalid Parentheses",
    concept: "Recursion & Backtracking",
    subtopic: "Pruning",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/remove-invalid-parentheses/",
    description_summary: "Remove the minimum number of invalid parentheses to make the string valid and return all unique valid results.",
    solution: {
      intuition: "First count the exact minimum excess left '(' and excess right ')' parentheses that MUST be deleted. Then DFS deleting only up to those exact quotas—pruning duplicate consecutive deletions and ensuring balance never goes negative!",
      approach: "Exact-quota backtracking with balance and duplicate-skip pruning.",
      code: "def removeInvalidParentheses(s):\n    l_rem = r_rem = 0\n    for ch in s:\n        if ch == '(':\n            l_rem += 1\n        elif ch == ')':\n            if l_rem > 0:\n                l_rem -= 1\n            else:\n                r_rem += 1\n\n    res = set()\n    def dfs(i, l_left, r_left, open_bal, path):\n        if i == len(s):\n            if l_left == 0 and r_left == 0 and open_bal == 0:\n                res.add(''.join(path))\n            return\n        ch = s[i]\n        if ch == '(' and l_left > 0:\n            dfs(i + 1, l_left - 1, r_left, open_bal, path)\n        elif ch == ')' and r_left > 0:\n            dfs(i + 1, l_left, r_left - 1, open_bal, path)\n\n        path.append(ch)\n        if ch not in '()':\n            dfs(i + 1, l_left, r_left, open_bal, path)\n        elif ch == '(':\n            dfs(i + 1, l_left, r_left, open_bal + 1, path)\n        elif open_bal > 0:\n            dfs(i + 1, l_left, r_left, open_bal - 1, path)\n        path.pop()\n\n    dfs(0, l_rem, r_rem, 0, [])\n    return list(res)",
      code_cpp: "class Solution {\npublic:\n    vector<string> removeInvalidParentheses(string s) {\n        int lRem = 0, rRem = 0;\n        for (char ch : s) {\n            if (ch == '(') ++lRem;\n            else if (ch == ')') {\n                if (lRem > 0) --lRem;\n                else ++rRem;\n            }\n        }\n        unordered_set<string> res;\n        string path;\n        dfs(s, 0, lRem, rRem, 0, path, res);\n        return vector<string>(res.begin(), res.end());\n    }\nprivate:\n    void dfs(const string& s, int i, int lLeft, int rLeft, int openBal,\n             string& path, unordered_set<string>& res) {\n        if (i == (int)s.size()) {\n            if (lLeft == 0 && rLeft == 0 && openBal == 0) res.insert(path);\n            return;\n        }\n        char ch = s[i];\n        if (ch == '(' && lLeft > 0) dfs(s, i + 1, lLeft - 1, rLeft, openBal, path, res);\n        else if (ch == ')' && rLeft > 0) dfs(s, i + 1, lLeft, rLeft - 1, openBal, path, res);\n\n        path.push_back(ch);\n        if (ch != '(' && ch != ')') {\n            dfs(s, i + 1, lLeft, rLeft, openBal, path, res);\n        } else if (ch == '(') {\n            dfs(s, i + 1, lLeft, rLeft, openBal + 1, path, res);\n        } else if (openBal > 0) {\n            dfs(s, i + 1, lLeft, rLeft, openBal - 1, path, res);\n        }\n        path.pop_back();\n    }\n};",
      time_complexity: "O(N * 2^N) — pruned by exact deletion budgets",
      space_complexity: "O(N) — recursion stack"
    }
  }
);
