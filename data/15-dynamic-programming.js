window.DSA_PROBLEMS.push(
  {
    id: 70,
    title: "Climbing Stairs",
    concept: "Dynamic Programming",
    subtopic: "1D",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/climbing-stairs/",
    description_summary: "Count the number of distinct ways to climb n stairs taking 1 or 2 steps at a time.",
    solution: {
      intuition: "To land on step i, your last move had to come from step i - 1 or step i - 2. So ways(i) = ways(i - 1) + ways(i - 2)—just Fibonacci!",
      approach: "Bottom-up O(1)-space two-variable DP.",
      code: "def climbStairs(n):\n    a, b = 1, 1\n    for _ in range(n - 1):\n        a, b = b, a + b\n    return b",
      code_cpp: "class Solution {\npublic:\n    int climbStairs(int n) {\n        int a = 1, b = 1;\n        for (int i = 1; i < n; ++i) {\n            int nxt = a + b;\n            a = b;\n            b = nxt;\n        }\n        return b;\n    }\n};",
      time_complexity: "O(N) — single loop",
      space_complexity: "O(1) — two rolling integers"
    }
  },
  {
    id: 746,
    title: "Min Cost Climbing Stairs",
    concept: "Dynamic Programming",
    subtopic: "1D",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/min-cost-climbing-stairs/",
    description_summary: "Starting at step 0 or 1, reach past the last step minimizing total step cost (jumping 1 or 2 steps).",
    solution: {
      intuition: "The minimum cost to reach step i is cost[i] + min(dp[i-1], dp[i-2]). Reach the top floor by taking min of the final two steps.",
      approach: "O(1)-space rolling 1D DP.",
      code: "def minCostClimbingStairs(cost):\n    p2, p1 = cost[0], cost[1]\n    for c in cost[2:]:\n        p2, p1 = p1, c + min(p1, p2)\n    return min(p1, p2)",
      code_cpp: "class Solution {\npublic:\n    int minCostClimbingStairs(vector<int>& cost) {\n        int p2 = cost[0], p1 = cost[1];\n        for (int i = 2; i < (int)cost.size(); ++i) {\n            int cur = cost[i] + min(p1, p2);\n            p2 = p1;\n            p1 = cur;\n        }\n        return min(p1, p2);\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 198,
    title: "House Robber",
    concept: "Dynamic Programming",
    subtopic: "1D",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/house-robber/",
    description_summary: "Maximize money robbed from a row of houses without robbing two adjacent houses.",
    solution: {
      intuition: "At house i, either skip it (keep prev1) or rob it (nums[i] + prev2). Keep only those two rolling states!",
      approach: "O(1)-space 1D DP recurrence rob = max(prev1, prev2 + x).",
      code: "def rob(nums):\n    prev2 = prev1 = 0\n    for x in nums:\n        prev2, prev1 = prev1, max(prev1, prev2 + x)\n    return prev1",
      code_cpp: "class Solution {\npublic:\n    int rob(vector<int>& nums) {\n        int prev2 = 0, prev1 = 0;\n        for (int x : nums) {\n            int cur = max(prev1, prev2 + x);\n            prev2 = prev1;\n            prev1 = cur;\n        }\n        return prev1;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — two variables"
    }
  },
  {
    id: 213,
    title: "House Robber II",
    concept: "Dynamic Programming",
    subtopic: "1D",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/house-robber-ii/",
    description_summary: "Maximize money robbed from houses arranged in a circle (first and last houses are adjacent).",
    solution: {
      intuition: "Since house 0 and house n - 1 cannot BOTH be robbed, split the circle into two linear House Robber problems: rob(nums[:-1]) and rob(nums[1:]), and take the maximum!",
      approach: "Two linear House Robber passes in O(N) time and O(1) space.",
      code: "def rob(nums):\n    if len(nums) == 1:\n        return nums[0]\n    def rob_line(arr):\n        p2 = p1 = 0\n        for x in arr:\n            p2, p1 = p1, max(p1, p2 + x)\n        return p1\n    return max(rob_line(nums[:-1]), rob_line(nums[1:]))",
      code_cpp: "class Solution {\npublic:\n    int rob(vector<int>& nums) {\n        int n = nums.size();\n        if (n == 1) return nums[0];\n        auto robLine = [&](int l, int r) {\n            int p2 = 0, p1 = 0;\n            for (int i = l; i <= r; ++i) {\n                int cur = max(p1, p2 + nums[i]);\n                p2 = p1;\n                p1 = cur;\n            }\n            return p1;\n        };\n        return max(robLine(0, n - 2), robLine(1, n - 1));\n    }\n};",
      time_complexity: "O(N) — two linear passes",
      space_complexity: "O(1) — constant space (or slice-free index bounds)"
    }
  },
  {
    id: 91,
    title: "Decode Ways",
    concept: "Dynamic Programming",
    subtopic: "1D",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/decode-ways/",
    description_summary: "Count how many ways a digit string can be decoded into letters A..Z (1..26).",
    solution: {
      intuition: "At index i, a non-zero single digit extends dp[i-1], and a valid two-digit pair in [10, 26] extends dp[i-2]. Add whichever paths are valid!",
      approach: "O(1)-space rolling 1D DP.",
      code: "def numDecodings(s):\n    if not s or s[0] == '0':\n        return 0\n    p2, p1 = 1, 1\n    for i in range(1, len(s)):\n        cur = 0\n        if s[i] != '0':\n            cur += p1\n        if 10 <= int(s[i - 1:i + 1]) <= 26:\n            cur += p2\n        p2, p1 = p1, cur\n    return p1",
      code_cpp: "class Solution {\npublic:\n    int numDecodings(string s) {\n        if (s.empty() || s[0] == '0') return 0;\n        int p2 = 1, p1 = 1;\n        for (int i = 1; i < (int)s.size(); ++i) {\n            int cur = 0;\n            if (s[i] != '0') cur += p1;\n            int two = (s[i - 1] - '0') * 10 + (s[i] - '0');\n            if (two >= 10 && two <= 26) cur += p2;\n            p2 = p1;\n            p1 = cur;\n        }\n        return p1;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 343,
    title: "Integer Break",
    concept: "Dynamic Programming",
    subtopic: "1D",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/integer-break/",
    description_summary: "Break integer n >= 2 into at least two positive integers to maximize their product.",
    solution: {
      intuition: "For each split j < i, you can either keep (i - j) whole OR split (i - j) further using dp[i - j]. Take max(j * (i - j), j * dp[i - j]) across all j.",
      approach: "1D DP in O(N^2) (with O(1) math using powers of 3 also possible).",
      code: "def integerBreak(n):\n    dp = [0] * (n + 1)\n    dp[1] = 1\n    for i in range(2, n + 1):\n        for j in range(1, i):\n            dp[i] = max(dp[i], j * max(i - j, dp[i - j]))\n    return dp[n]",
      code_cpp: "class Solution {\npublic:\n    int integerBreak(int n) {\n        vector<int> dp(n + 1, 0);\n        dp[1] = 1;\n        for (int i = 2; i <= n; ++i) {\n            for (int j = 1; j < i; ++j) {\n                dp[i] = max(dp[i], j * max(i - j, dp[i - j]));\n            }\n        }\n        return dp[n];\n    }\n};",
      time_complexity: "O(N^2) — nested loops up to 58",
      space_complexity: "O(N) — DP table"
    }
  },
  {
    id: 279,
    title: "Perfect Squares",
    concept: "Dynamic Programming",
    subtopic: "1D",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/perfect-squares/",
    description_summary: "Return the minimum number of perfect square numbers (1, 4, 9, ...) that sum to n.",
    solution: {
      intuition: "Think of perfect squares <= n as coin denominations and solve minimum Coin Change for amount n!",
      approach: "1D DP over amounts 1..n trying squares s*s <= i in O(N * sqrt(N)).",
      code: "def numSquares(n):\n    dp = [float('inf')] * (n + 1)\n    dp[0] = 0\n    for i in range(1, n + 1):\n        s = 1\n        while s * s <= i:\n            dp[i] = min(dp[i], 1 + dp[i - s * s])\n            s += 1\n    return dp[n]",
      code_cpp: "class Solution {\npublic:\n    int numSquares(int n) {\n        vector<int> dp(n + 1, INT_MAX);\n        dp[0] = 0;\n        for (int i = 1; i <= n; ++i) {\n            for (int s = 1; s * s <= i; ++s) {\n                dp[i] = min(dp[i], 1 + dp[i - s * s]);\n            }\n        }\n        return dp[n];\n    }\n};",
      time_complexity: "O(N * sqrt(N)) — sqrt(N) transitions per amount",
      space_complexity: "O(N) — DP array"
    }
  },
  {
    id: 139,
    title: "Word Break",
    concept: "Dynamic Programming",
    subtopic: "1D",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/word-break/",
    description_summary: "Return true if string s can be segmented into a sequence of dictionary words.",
    solution: {
      intuition: "dp[i] is True iff prefix s[:i] can be segmented. That holds whenever some earlier dp[j] is True AND s[j:i] is a valid word in wordDict.",
      approach: "1D DP checking dictionary word lengths/slices up to index i.",
      code: "def wordBreak(s, wordDict):\n    words = set(wordDict)\n    n = len(s)\n    dp = [False] * (n + 1)\n    dp[0] = True\n    max_len = max((len(w) for w in words), default=0)\n    for i in range(1, n + 1):\n        for j in range(max(0, i - max_len), i):\n            if dp[j] and s[j:i] in words:\n                dp[i] = True\n                break\n    return dp[n]",
      code_cpp: "class Solution {\npublic:\n    bool wordBreak(string s, vector<string>& wordDict) {\n        unordered_set<string> words(wordDict.begin(), wordDict.end());\n        int n = s.size(), maxLen = 0;\n        for (const string& w : words) {\n            maxLen = max(maxLen, (int)w.size());\n        }\n        vector<bool> dp(n + 1, false);\n        dp[0] = true;\n        for (int i = 1; i <= n; ++i) {\n            int start = max(0, i - maxLen);\n            for (int j = start; j < i; ++j) {\n                if (dp[j] && words.count(s.substr(j, i - j))) {\n                    dp[i] = true;\n                    break;\n                }\n            }\n        }\n        return dp[n];\n    }\n};",
      time_complexity: "O(N * L^2) — L is max word length",
      space_complexity: "O(N + D) — DP array and word set"
    }
  },
  {
    id: 740,
    title: "Delete and Earn",
    concept: "Dynamic Programming",
    subtopic: "1D",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/delete-and-earn/",
    description_summary: "Pick any value x to earn x points while deleting all x - 1 and x + 1 from the array; maximize points.",
    solution: {
      intuition: "Group identical values together into `points[v] = v * count(v)`. Choosing value v forbids choosing v - 1 and v + 1—making this LITERALLY House Robber along the value axis!",
      approach: "Aggregate bucket sums + House Robber 1D DP.",
      code: "def deleteAndEarn(nums):\n    mx = max(nums)\n    pts = [0] * (mx + 1)\n    for x in nums:\n        pts[x] += x\n    p2 = p1 = 0\n    for p in pts:\n        p2, p1 = p1, max(p1, p2 + p)\n    return p1",
      code_cpp: "class Solution {\npublic:\n    int deleteAndEarn(vector<int>& nums) {\n        int mx = *max_element(nums.begin(), nums.end());\n        vector<int> pts(mx + 1, 0);\n        for (int x : nums) pts[x] += x;\n        int p2 = 0, p1 = 0;\n        for (int p : pts) {\n            int cur = max(p1, p2 + p);\n            p2 = p1;\n            p1 = cur;\n        }\n        return p1;\n    }\n};",
      time_complexity: "O(N + M) — M = max(nums)",
      space_complexity: "O(M) — points array"
    }
  },
  {
    id: 983,
    title: "Minimum Cost For Tickets",
    concept: "Dynamic Programming",
    subtopic: "1D",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-cost-for-tickets/",
    description_summary: "Find minimum dollars to cover all travel days using 1-day, 7-day, and 30-day passes.",
    solution: {
      intuition: "For every calendar day d from 1 to last_day: if you do not travel today, cost[d] = cost[d-1]. If you DO travel today, try buying a 1-day, 7-day, or 30-day pass ending today and take the cheapest!",
      approach: "Calendar-day 1D DP over [1, max(days)].",
      code: "def mincostTickets(days, costs):\n    travel = set(days)\n    last = days[-1]\n    dp = [0] * (last + 1)\n    for d in range(1, last + 1):\n        if d not in travel:\n            dp[d] = dp[d - 1]\n        else:\n            dp[d] = min(\n                dp[d - 1] + costs[0],\n                dp[max(0, d - 7)] + costs[1],\n                dp[max(0, d - 30)] + costs[2]\n            )\n    return dp[last]",
      code_cpp: "class Solution {\npublic:\n    int mincostTickets(vector<int>& days, vector<int>& costs) {\n        unordered_set<int> travel(days.begin(), days.end());\n        int last = days.back();\n        vector<int> dp(last + 1, 0);\n        for (int d = 1; d <= last; ++d) {\n            if (!travel.count(d)) {\n                dp[d] = dp[d - 1];\n            } else {\n                dp[d] = min({\n                    dp[d - 1] + costs[0],\n                    dp[max(0, d - 7)] + costs[1],\n                    dp[max(0, d - 30)] + costs[2]\n                });\n            }\n        }\n        return dp[last];\n    }\n};",
      time_complexity: "O(D) — D = max(days) <= 365",
      space_complexity: "O(D) — DP array"
    }
  },
  {
    id: 337,
    title: "House Robber III",
    concept: "Dynamic Programming",
    subtopic: "Memoization",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/house-robber-iii/",
    description_summary: "Maximize money robbed from a binary tree of houses without robbing two directly linked parent-child nodes.",
    solution: {
      intuition: "Ask each subtree to return a pair `(rob_this_node, skip_this_node)`. If you rob node, you MUST take `skip` from both children; if you skip node, you freely take `max(rob, skip)` from each child!",
      approach: "Tree DP post-order DFS returning (rob, skip) tuple in O(N).",
      code: "def rob(root):\n    def dfs(node):\n        if not node:\n            return (0, 0)\n        lr, ls = dfs(node.left)\n        rr, rs = dfs(node.right)\n        rob_cur = node.val + ls + rs\n        skip_cur = max(lr, ls) + max(rr, rs)\n        return (rob_cur, skip_cur)\n    return max(dfs(root))",
      code_cpp: "class Solution {\npublic:\n    int rob(TreeNode* root) {\n        function<pair<int, int>(TreeNode*)> dfs = [&](TreeNode* node) -> pair<int, int> {\n            if (!node) return {0, 0};\n            auto [lr, ls] = dfs(node->left);\n            auto [rr, rs] = dfs(node->right);\n            int robCur = node->val + ls + rs;\n            int skipCur = max(lr, ls) + max(rr, rs);\n            return {robCur, skipCur};\n        };\n        auto [r, s] = dfs(root);\n        return max(r, s);\n    }\n};",
      time_complexity: "O(N) — single tree traversal",
      space_complexity: "O(H) — recursion stack"
    }
  },
  {
    id: 140,
    title: "Word Break II",
    concept: "Dynamic Programming",
    subtopic: "Memoization",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/word-break-ii/",
    description_summary: "Return all possible space-separated sentences formed by segmenting s into dictionary words.",
    solution: {
      intuition: "Use top-down memoized DFS from start index `i`: for every prefix `s[i:j]` in `wordDict`, prepend it to every valid sentence returned by `dfs(j)` and cache `memo[i]`.",
      approach: "Top-down memoized suffix-sentences recursion.",
      code: "def wordBreak(s, wordDict):\n    words = set(wordDict)\n    memo = {}\n    def dfs(i):\n        if i in memo:\n            return memo[i]\n        if i == len(s):\n            return [\"\"]\n        res = []\n        for j in range(i + 1, len(s) + 1):\n            w = s[i:j]\n            if w in words:\n                for tail in dfs(j):\n                    res.append(w if not tail else w + \" \" + tail)\n        memo[i] = res\n        return res\n    return dfs(0)",
      code_cpp: "class Solution {\npublic:\n    vector<string> wordBreak(string s, vector<string>& wordDict) {\n        unordered_set<string> words(wordDict.begin(), wordDict.end());\n        unordered_map<int, vector<string>> memo;\n        int n = s.size();\n        function<vector<string>(int)> dfs = [&](int i) -> vector<string> {\n            if (memo.count(i)) return memo[i];\n            if (i == n) return {\"\"};\n            vector<string> res;\n            for (int j = i + 1; j <= n; ++j) {\n                string w = s.substr(i, j - i);\n                if (words.count(w)) {\n                    for (const string& tail : dfs(j)) {\n                        res.push_back(tail.empty() ? w : w + \" \" + tail);\n                    }\n                }\n            }\n            return memo[i] = move(res);\n        };\n        return dfs(0);\n    }\n};",
      time_complexity: "O(N * 2^N) worst case — bounded by number of valid sentences",
      space_complexity: "O(N * 2^N) — memoized sentence lists"
    }
  },
  {
    id: 312,
    title: "Burst Balloons",
    concept: "Dynamic Programming",
    subtopic: "Memoization",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/burst-balloons/",
    description_summary: "Burst all balloons to maximize total coins, where bursting i earns nums[left] * nums[i] * nums[right].",
    solution: {
      intuition: "Thinking about which balloon bursts FIRST creates messy shifting neighbors. Flip it: decide which balloon `k` bursts LAST inside open range `(l, r)`! Because `k` bursts last, its neighbors are guaranteed to be the fixed boundaries `l` and `r`, leaving two independent subproblems `(l, k)` and `(k, r)`!",
      approach: "Interval DP (last-balloon-to-burst) with memoization in O(N^3).",
      code: "from functools import lru_cache\n\ndef maxCoins(nums):\n    arr = [1] + nums + [1]\n    @lru_cache(None)\n    def dp(l, r):\n        if l + 1 >= r:\n            return 0\n        best = 0\n        for k in range(l + 1, r):\n            best = max(best, arr[l] * arr[k] * arr[r] + dp(l, k) + dp(k, r))\n        return best\n    return dp(0, len(arr) - 1)",
      code_cpp: "class Solution {\npublic:\n    int maxCoins(vector<int>& nums) {\n        int m = nums.size() + 2;\n        vector<int> arr(m, 1);\n        for (int i = 0; i < (int)nums.size(); ++i) arr[i + 1] = nums[i];\n        vector<vector<int>> memo(m, vector<int>(m, -1));\n        function<int(int, int)> dp = [&](int l, int r) -> int {\n            if (l + 1 >= r) return 0;\n            if (memo[l][r] != -1) return memo[l][r];\n            int best = 0;\n            for (int k = l + 1; k < r; ++k) {\n                best = max(best, arr[l] * arr[k] * arr[r] + dp(l, k) + dp(k, r));\n            }\n            return memo[l][r] = best;\n        };\n        return dp(0, m - 1);\n    }\n};",
      time_complexity: "O(N^3) — O(N^2) intervals times O(N) split points",
      space_complexity: "O(N^2) — memo table"
    }
  },
  {
    id: 1547,
    title: "Minimum Cost to Cut a Stick",
    concept: "Dynamic Programming",
    subtopic: "Memoization",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/minimum-cost-to-cut-a-stick/",
    description_summary: "Make all specified cuts on a stick of length n (each cut costs the current segment's length) to minimize total cost.",
    solution: {
      intuition: "Sort cuts and pad with 0 and n! Now `dp(l, r)` is the minimum cost to perform all cuts strictly between cut-indices `l` and `r`: pick the first cut `k` inside `(l, r)`, pay `cuts[r] - cuts[l]`, and add `dp(l, k) + dp(k, r)`.",
      approach: "Interval DP over padded sorted cut indices in O(M^3).",
      code: "from functools import lru_cache\n\ndef minCost(n, cuts):\n    c = [0] + sorted(cuts) + [n]\n    @lru_cache(None)\n    def dp(l, r):\n        if r - l <= 1:\n            return 0\n        return c[r] - c[l] + min(dp(l, k) + dp(k, r) for k in range(l + 1, r))\n    return dp(0, len(c) - 1)",
      code_cpp: "class Solution {\npublic:\n    int minCost(int n, vector<int>& cuts) {\n        vector<int> c = cuts;\n        c.push_back(0);\n        c.push_back(n);\n        sort(c.begin(), c.end());\n        int m = c.size();\n        vector<vector<int>> memo(m, vector<int>(m, -1));\n        function<int(int, int)> dp = [&](int l, int r) -> int {\n            if (r - l <= 1) return 0;\n            if (memo[l][r] != -1) return memo[l][r];\n            int best = INT_MAX;\n            for (int k = l + 1; k < r; ++k) {\n                best = min(best, c[r] - c[l] + dp(l, k) + dp(k, r));\n            }\n            return memo[l][r] = best;\n        };\n        return dp(0, m - 1);\n    }\n};",
      time_complexity: "O(M^3) — M = len(cuts)",
      space_complexity: "O(M^2) — memoization table"
    }
  },
  {
    id: 1039,
    title: "Minimum Score Triangulation of Polygon",
    concept: "Dynamic Programming",
    subtopic: "Memoization",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-score-triangulation-of-polygon/",
    description_summary: "Triangulate a convex polygon with vertex weights values[i] to minimize the sum of triangle vertex products.",
    solution: {
      intuition: "Fix the base edge `(i, j)` of the sub-polygon `values[i..j]`. Choosing any middle apex `k` between `i` and `j` forms triangle `(i, k, j)` and splits the polygon cleanly into `(i, k)` and `(k, j)`!",
      approach: "Interval DP over vertex spans (i, j) in O(N^3).",
      code: "from functools import lru_cache\n\ndef minScoreTriangulation(values):\n    @lru_cache(None)\n    def dp(i, j):\n        if j - i < 2:\n            return 0\n        return min(values[i] * values[k] * values[j] + dp(i, k) + dp(k, j) for k in range(i + 1, j))\n    return dp(0, len(values) - 1)",
      code_cpp: "class Solution {\npublic:\n    int minScoreTriangulation(vector<int>& values) {\n        int n = values.size();\n        vector<vector<int>> memo(n, vector<int>(n, -1));\n        function<int(int, int)> dp = [&](int i, int j) -> int {\n            if (j - i < 2) return 0;\n            if (memo[i][j] != -1) return memo[i][j];\n            int best = INT_MAX;\n            for (int k = i + 1; k < j; ++k) {\n                best = min(best, values[i] * values[k] * values[j] + dp(i, k) + dp(k, j));\n            }\n            return memo[i][j] = best;\n        };\n        return dp(0, n - 1);\n    }\n};",
      time_complexity: "O(N^3) — interval DP",
      space_complexity: "O(N^2) — memo table"
    }
  },
  {
    id: 375,
    title: "Guess Number Higher or Lower II",
    concept: "Dynamic Programming",
    subtopic: "Memoization",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/guess-number-higher-or-lower-ii/",
    description_summary: "Guess a secret number in [1, n] paying $x per wrong guess x; return the minimum guaranteed money needed to win.",
    solution: {
      intuition: "Minimax interval DP! Guessing `k` inside `[lo, hi]` costs `k` plus the WORST case of left `[lo, k-1]` or right `[k+1, hi]`. Pick `k` to minimize that worst-case cost.",
      approach: "Minimax memoized interval DP in O(N^3).",
      code: "from functools import lru_cache\n\ndef getMoneyAmount(n):\n    @lru_cache(None)\n    def dp(lo, hi):\n        if lo >= hi:\n            return 0\n        return min(k + max(dp(lo, k - 1), dp(k + 1, hi)) for k in range((lo + hi) // 2, hi + 1))\n    return dp(1, n)",
      code_cpp: "class Solution {\npublic:\n    int getMoneyAmount(int n) {\n        vector<vector<int>> memo(n + 2, vector<int>(n + 2, -1));\n        function<int(int, int)> dp = [&](int lo, int hi) -> int {\n            if (lo >= hi) return 0;\n            if (memo[lo][hi] != -1) return memo[lo][hi];\n            int best = INT_MAX;\n            for (int k = (lo + hi) / 2; k <= hi; ++k) {\n                best = min(best, k + max(dp(lo, k - 1), dp(k + 1, hi)));\n            }\n            return memo[lo][hi] = best;\n        };\n        return dp(1, n);\n    }\n};",
      time_complexity: "O(N^3) — O(N^2) states times O(N) guesses",
      space_complexity: "O(N^2) — memo table"
    }
  },
  {
    id: 877,
    title: "Stone Game",
    concept: "Dynamic Programming",
    subtopic: "Memoization",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/stone-game/",
    description_summary: "Two players pick from either end of an even-length array of piles (odd total); return true if Alice wins with optimal play.",
    solution: {
      intuition: "Track score advantage `dp(l, r) = max(piles[l] - dp(l+1, r), piles[r] - dp(l, r-1))` via minimax DP—or observe mathematically that Alice can force taking ALL even-indexed or ALL odd-indexed piles, and one set strictly beats the other!",
      approach: "Minimax interval DP (plus O(1) mathematical invariant).",
      code: "from functools import lru_cache\n\ndef stoneGame(piles):\n    @lru_cache(None)\n    def diff(l, r):\n        if l == r:\n            return piles[l]\n        return max(piles[l] - diff(l + 1, r), piles[r] - diff(l, r - 1))\n    return diff(0, len(piles) - 1) > 0",
      code_cpp: "class Solution {\npublic:\n    bool stoneGame(vector<int>& piles) {\n        int n = piles.size();\n        vector<vector<int>> memo(n, vector<int>(n, INT_MIN));\n        function<int(int, int)> diff = [&](int l, int r) -> int {\n            if (l == r) return piles[l];\n            if (memo[l][r] != INT_MIN) return memo[l][r];\n            return memo[l][r] = max(piles[l] - diff(l + 1, r), piles[r] - diff(l, r - 1));\n        };\n        return diff(0, n - 1) > 0;\n    }\n};",
      time_complexity: "O(N^2) — interval DP (O(1) mathematically)",
      space_complexity: "O(N^2) — memo table"
    }
  },
  {
    id: 486,
    title: "Predict the Winner",
    concept: "Dynamic Programming",
    subtopic: "Memoization",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/predict-the-winner/",
    description_summary: "Two players alternately pick from either end of nums; return true if Player 1 can achieve >= Player 2's score.",
    solution: {
      intuition: "Represent the game as net score advantage `dp(l, r)` for whoever moves next on `nums[l..r]`. Taking `nums[l]` gains `nums[l]` minus the opponent's best future advantage `dp(l + 1, r)`.",
      approach: "Zero-sum minimax interval DP in O(N^2).",
      code: "from functools import lru_cache\n\ndef predictTheWinner(nums):\n    @lru_cache(None)\n    def diff(l, r):\n        if l == r:\n            return nums[l]\n        return max(nums[l] - diff(l + 1, r), nums[r] - diff(l, r - 1))\n    return diff(0, len(nums) - 1) >= 0",
      code_cpp: "class Solution {\npublic:\n    bool predictTheWinner(vector<int>& nums) {\n        int n = nums.size();\n        vector<vector<int>> memo(n, vector<int>(n, INT_MIN));\n        function<int(int, int)> diff = [&](int l, int r) -> int {\n            if (l == r) return nums[l];\n            if (memo[l][r] != INT_MIN) return memo[l][r];\n            return memo[l][r] = max(nums[l] - diff(l + 1, r), nums[r] - diff(l, r - 1));\n        };\n        return diff(0, n - 1) >= 0;\n    }\n};",
      time_complexity: "O(N^2) — O(N^2) subproblems",
      space_complexity: "O(N^2) — memo table"
    }
  },
  {
    id: 1406,
    title: "Stone Game III",
    concept: "Dynamic Programming",
    subtopic: "Memoization",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/stone-game-iii/",
    description_summary: "Players take 1, 2, or 3 stones from the front of stoneValue; return 'Alice', 'Bob', or 'Tie' under optimal play.",
    solution: {
      intuition: "Define `dp[i]` as the maximum net score difference (current_player - opponent) starting at index `i`. Try taking k = 1, 2, or 3 stones: `take_sum - dp[i + k]`.",
      approach: "Suffix minimax DP in O(N) time and O(1) space (rolling 3 states).",
      code: "def stoneGameIII(stoneValue):\n    n = len(stoneValue)\n    dp = [0] * 4\n    for i in range(n - 1, -1, -1):\n        best = float('-inf')\n        take = 0\n        for k in range(3):\n            if i + k < n:\n                take += stoneValue[i + k]\n                best = max(best, take - dp[(i + k + 1) % 4])\n        dp[i % 4] = best\n    if dp[0] > 0: return 'Alice'\n    if dp[0] < 0: return 'Bob'\n    return 'Tie'",
      code_cpp: "class Solution {\npublic:\n    string stoneGameIII(vector<int>& stoneValue) {\n        int n = stoneValue.size();\n        int dp[4] = {0, 0, 0, 0};\n        for (int i = n - 1; i >= 0; --i) {\n            int best = INT_MIN, take = 0;\n            for (int k = 0; k < 3 && i + k < n; ++k) {\n                take += stoneValue[i + k];\n                best = max(best, take - dp[(i + k + 1) % 4]);\n            }\n            dp[i % 4] = best;\n        }\n        if (dp[0] > 0) return \"Alice\";\n        if (dp[0] < 0) return \"Bob\";\n        return \"Tie\";\n    }\n};",
      time_complexity: "O(N) — backward pass with 3 choices",
      space_complexity: "O(1) — rolling 4-slot buffer"
    }
  },
  {
    id: 509,
    title: "Fibonacci Number",
    concept: "Dynamic Programming",
    subtopic: "Tabulation",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/fibonacci-number/",
    description_summary: "Compute the nth Fibonacci number F(n) where F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2).",
    solution: {
      intuition: "Naive recursion recomputes overlapping subproblems exponentially. Tabulating upward with two variables computes F(n) in linear time and constant memory.",
      approach: "Iterative bottom-up tabulation in O(N) time and O(1) space.",
      code: "def fib(n):\n    if n <= 1:\n        return n\n    a, b = 0, 1\n    for _ in range(2, n + 1):\n        a, b = b, a + b\n    return b",
      code_cpp: "class Solution {\npublic:\n    int fib(int n) {\n        if (n <= 1) return n;\n        int a = 0, b = 1;\n        for (int i = 2; i <= n; ++i) {\n            int nxt = a + b;\n            a = b;\n            b = nxt;\n        }\n        return b;\n    }\n};",
      time_complexity: "O(N) — linear loop",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1137,
    title: "N-th Tribonacci Number",
    concept: "Dynamic Programming",
    subtopic: "Tabulation",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/n-th-tribonacci-number/",
    description_summary: "Compute T(n) where T(0)=0, T(1)=1, T(2)=1, and T(n)=T(n-1)+T(n-2)+T(n-3).",
    solution: {
      intuition: "Slide a 3-variable window forward from 3 to n summing the previous three terms.",
      approach: "Bottom-up rolling tabulation in O(N) time and O(1) space.",
      code: "def tribonacci(n):\n    if n == 0: return 0\n    if n <= 2: return 1\n    a, b, c = 0, 1, 1\n    for _ in range(3, n + 1):\n        a, b, c = b, c, a + b + c\n    return c",
      code_cpp: "class Solution {\npublic:\n    int tribonacci(int n) {\n        if (n == 0) return 0;\n        if (n <= 2) return 1;\n        int a = 0, b = 1, c = 1;\n        for (int i = 3; i <= n; ++i) {\n            int nxt = a + b + c;\n            a = b;\n            b = c;\n            c = nxt;\n        }\n        return c;\n    }\n};",
      time_complexity: "O(N) — single loop",
      space_complexity: "O(1) — three integers"
    }
  },
  {
    id: 118,
    title: "Pascal's Triangle",
    concept: "Dynamic Programming",
    subtopic: "Tabulation",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/pascals-triangle/",
    description_summary: "Generate the first numRows of Pascal's triangle.",
    solution: {
      intuition: "Every row starts and ends with 1, and each interior cell equals the sum of the two cells directly above it in the previous row.",
      approach: "Row-by-row bottom-up tabulation.",
      code: "def generate(numRows):\n    tri = [[1]]\n    for _ in range(1, numRows):\n        prev = tri[-1]\n        row = [1] + [prev[i] + prev[i + 1] for i in range(len(prev) - 1)] + [1]\n        tri.append(row)\n    return tri",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> generate(int numRows) {\n        vector<vector<int>> tri;\n        tri.reserve(numRows);\n        tri.push_back({1});\n        for (int r = 1; r < numRows; ++r) {\n            const vector<int>& prev = tri.back();\n            vector<int> row(r + 1, 1);\n            for (int i = 1; i < r; ++i) {\n                row[i] = prev[i - 1] + prev[i];\n            }\n            tri.push_back(move(row));\n        }\n        return tri;\n    }\n};",
      time_complexity: "O(N^2) — total entries in triangle",
      space_complexity: "O(N^2) — output triangle"
    }
  },
  {
    id: 119,
    title: "Pascal's Triangle II",
    concept: "Dynamic Programming",
    subtopic: "Tabulation",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/pascals-triangle-ii/",
    description_summary: "Return the 0-indexed rowIndex-th row of Pascal's triangle using O(rowIndex) space.",
    solution: {
      intuition: "Update a single 1D row array IN-PLACE from RIGHT TO LEFT (just like 0/1 Knapsack!) so `row[j - 1]` still holds the previous row's value when computing `row[j] += row[j - 1]`.",
      approach: "In-place backward 1D tabulation in O(K^2) time and O(K) space.",
      code: "def getRow(rowIndex):\n    row = [1] * (rowIndex + 1)\n    for i in range(2, rowIndex + 1):\n        for j in range(i - 1, 0, -1):\n            row[j] += row[j - 1]\n    return row",
      code_cpp: "class Solution {\npublic:\n    vector<int> getRow(int rowIndex) {\n        vector<int> row(rowIndex + 1, 1);\n        for (int i = 2; i <= rowIndex; ++i) {\n            for (int j = i - 1; j >= 1; --j) {\n                row[j] += row[j - 1];\n            }\n        }\n        return row;\n    }\n};",
      time_complexity: "O(K^2) — K = rowIndex",
      space_complexity: "O(K) — single row array"
    }
  },
  {
    id: 309,
    title: "Best Time to Buy and Sell Stock with Cooldown",
    concept: "Dynamic Programming",
    subtopic: "Tabulation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/",
    description_summary: "Maximize stock profit with unlimited transactions subject to a mandatory 1-day cooldown after selling.",
    solution: {
      intuition: "Model 3 daily states: `hold` (currently owning stock), `sold` (just sold today, entering cooldown), and `rest` (not holding, cooled down and ready to buy). Transitions update cleanly in O(1) space!",
      approach: "3-state finite-state-machine DP in O(N) time and O(1) space.",
      code: "def maxProfit(prices):\n    hold = float('-inf')\n    sold = 0\n    rest = 0\n    for p in prices:\n        prev_sold = sold\n        sold = hold + p\n        hold = max(hold, rest - p)\n        rest = max(rest, prev_sold)\n    return max(sold, rest)",
      code_cpp: "class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        int hold = INT_MIN, sold = 0, rest = 0;\n        for (int p : prices) {\n            int prevSold = sold;\n            sold = hold + p;\n            hold = max(hold, rest - p);\n            rest = max(rest, prevSold);\n        }\n        return max(sold, rest);\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — three state variables"
    }
  },
  {
    id: 714,
    title: "Best Time to Buy and Sell Stock with Transaction Fee",
    concept: "Dynamic Programming",
    subtopic: "Tabulation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/",
    description_summary: "Maximize stock profit with unlimited transactions where each completed buy+sell pays a fixed transaction fee.",
    solution: {
      intuition: "Track two states at each day: `cash` (max profit with 0 shares) and `hold` (max profit holding 1 share). Selling deducts `fee`: `cash = max(cash, hold + price - fee)`.",
      approach: "2-state bottom-up DP in O(N) time and O(1) space.",
      code: "def maxProfit(prices, fee):\n    cash = 0\n    hold = -prices[0]\n    for p in prices[1:]:\n        cash = max(cash, hold + p - fee)\n        hold = max(hold, cash - p)\n    return cash",
      code_cpp: "class Solution {\npublic:\n    int maxProfit(vector<int>& prices, int fee) {\n        int cash = 0, hold = -prices[0];\n        for (int i = 1; i < (int)prices.size(); ++i) {\n            cash = max(cash, hold + prices[i] - fee);\n            hold = max(hold, cash - prices[i]);\n        }\n        return cash;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — two state variables"
    }
  },
  {
    id: 123,
    title: "Best Time to Buy and Sell Stock III",
    concept: "Dynamic Programming",
    subtopic: "Tabulation",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/",
    description_summary: "Maximize total profit completing at most 2 stock transactions.",
    solution: {
      intuition: "Track 4 sequential state variables: `buy1` (min cost of 1st buy), `sell1` (max profit after 1st sell), `buy2` (effective cost of 2nd buy using profit from sell1), and `sell2` (max profit after 2nd sell)!",
      approach: "4-variable sequential state DP in O(N) time and O(1) space.",
      code: "def maxProfit(prices):\n    buy1 = buy2 = float('-inf')\n    sell1 = sell2 = 0\n    for p in prices:\n        buy1 = max(buy1, -p)\n        sell1 = max(sell1, buy1 + p)\n        buy2 = max(buy2, sell1 - p)\n        sell2 = max(sell2, buy2 + p)\n    return sell2",
      code_cpp: "class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        int buy1 = INT_MIN, buy2 = INT_MIN;\n        int sell1 = 0, sell2 = 0;\n        for (int p : prices) {\n            buy1 = max(buy1, -p);\n            sell1 = max(sell1, buy1 + p);\n            buy2 = max(buy2, sell1 - p);\n            sell2 = max(sell2, buy2 + p);\n        }\n        return sell2;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — four state variables"
    }
  },
  {
    id: 188,
    title: "Best Time to Buy and Sell Stock IV",
    concept: "Dynamic Programming",
    subtopic: "Tabulation",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/",
    description_summary: "Maximize total profit completing at most k stock transactions.",
    solution: {
      intuition: "Generalize Stock III to arrays `buy[1..k]` and `sell[1..k]`! If k >= N // 2, you can capture every uphill day-to-day gain greedily in O(N) without DP.",
      approach: "K-transaction state DP with greedy shortcut when k >= N // 2.",
      code: "def maxProfit(k, prices):\n    n = len(prices)\n    if k >= n // 2:\n        return sum(max(0, prices[i] - prices[i - 1]) for i in range(1, n))\n    buy = [float('-inf')] * (k + 1)\n    sell = [0] * (k + 1)\n    for p in prices:\n        for t in range(1, k + 1):\n            buy[t] = max(buy[t], sell[t - 1] - p)\n            sell[t] = max(sell[t], buy[t] + p)\n    return sell[k]",
      code_cpp: "class Solution {\npublic:\n    int maxProfit(int k, vector<int>& prices) {\n        int n = prices.size();\n        if (k >= n / 2) {\n            int profit = 0;\n            for (int i = 1; i < n; ++i) {\n                profit += max(0, prices[i] - prices[i - 1]);\n            }\n            return profit;\n        }\n        vector<int> buy(k + 1, INT_MIN), sell(k + 1, 0);\n        for (int p : prices) {\n            for (int t = 1; t <= k; ++t) {\n                buy[t] = max(buy[t], sell[t - 1] - p);\n                sell[t] = max(sell[t], buy[t] + p);\n            }\n        }\n        return sell[k];\n    }\n};",
      time_complexity: "O(N * min(k, N)) — single pass across k states",
      space_complexity: "O(k) — buy and sell arrays"
    }
  },
  {
    id: 1277,
    title: "Count Square Submatrices with All Ones",
    concept: "Dynamic Programming",
    subtopic: "Tabulation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/count-square-submatrices-with-all-ones/",
    description_summary: "Count how many square submatrices inside a binary matrix consist entirely of 1s.",
    solution: {
      intuition: "Let `dp[r][c]` be the side length of the largest all-1s square ending at bottom-right corner `(r, c)`. Crucially, a cell with max side `s` contributes `s` valid squares (sizes 1x1, 2x2, ..., sxs) ending there! Sum all `dp[r][c]`.",
      approach: "Grid tabulation `dp[r][c] = 1 + min(top, left, top_left)`.",
      code: "def countSquares(matrix):\n    m, n = len(matrix), len(matrix[0])\n    total = 0\n    for r in range(m):\n        for c in range(n):\n            if matrix[r][c] == 1 and r > 0 and c > 0:\n                matrix[r][c] = 1 + min(matrix[r - 1][c], matrix[r][c - 1], matrix[r - 1][c - 1])\n            total += matrix[r][c]\n    return total",
      code_cpp: "class Solution {\npublic:\n    int countSquares(vector<vector<int>>& matrix) {\n        int m = matrix.size(), n = matrix[0].size();\n        int total = 0;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (matrix[r][c] == 1 && r > 0 && c > 0) {\n                    matrix[r][c] = 1 + min({matrix[r - 1][c], matrix[r][c - 1], matrix[r - 1][c - 1]});\n                }\n                total += matrix[r][c];\n            }\n        }\n        return total;\n    }\n};",
      time_complexity: "O(R * C) — single grid pass",
      space_complexity: "O(1) — in-place matrix update"
    }
  },
  {
    id: 62,
    title: "Unique Paths",
    concept: "Dynamic Programming",
    subtopic: "2D",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/unique-paths/",
    description_summary: "Count unique paths from top-left to bottom-right of an m x n grid moving only right or down.",
    solution: {
      intuition: "Every cell is reached only from the cell directly above or directly left: `dp[c] += dp[c - 1]`. Rolling a single 1D row computes all paths in O(n) space.",
      approach: "Space-optimized 1D rolling row DP over m x n grid.",
      code: "def uniquePaths(m, n):\n    row = [1] * n\n    for _ in range(1, m):\n        for c in range(1, n):\n            row[c] += row[c - 1]\n    return row[-1]",
      code_cpp: "class Solution {\npublic:\n    int uniquePaths(int m, int n) {\n        vector<int> row(n, 1);\n        for (int r = 1; r < m; ++r) {\n            for (int c = 1; c < n; ++c) {\n                row[c] += row[c - 1];\n            }\n        }\n        return row.back();\n    }\n};",
      time_complexity: "O(M * N) — grid traversal",
      space_complexity: "O(N) — single row"
    }
  },
  {
    id: 63,
    title: "Unique Paths II",
    concept: "Dynamic Programming",
    subtopic: "2D",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/unique-paths-ii/",
    description_summary: "Count unique right/down paths in an m x n grid containing obstacles (1).",
    solution: {
      intuition: "Same rolling row as Unique Paths, except any obstacle cell resets `dp[c] = 0` because zero paths can pass through it!",
      approach: "Space-optimized 1D rolling DP zeroing out obstacle cells.",
      code: "def uniquePathsWithObstacles(obstacleGrid):\n    m, n = len(obstacleGrid), len(obstacleGrid[0])\n    dp = [0] * n\n    dp[0] = 1 if obstacleGrid[0][0] == 0 else 0\n    for r in range(m):\n        for c in range(n):\n            if obstacleGrid[r][c] == 1:\n                dp[c] = 0\n            elif c > 0:\n                dp[c] += dp[c - 1]\n    return dp[-1]",
      code_cpp: "class Solution {\npublic:\n    int uniquePathsWithObstacles(vector<vector<int>>& obstacleGrid) {\n        int m = obstacleGrid.size(), n = obstacleGrid[0].size();\n        vector<int> dp(n, 0);\n        dp[0] = obstacleGrid[0][0] == 0 ? 1 : 0;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (obstacleGrid[r][c] == 1) {\n                    dp[c] = 0;\n                } else if (c > 0) {\n                    dp[c] += dp[c - 1];\n                }\n            }\n        }\n        return dp.back();\n    }\n};",
      time_complexity: "O(M * N) — grid scan",
      space_complexity: "O(N) — single row"
    }
  },
  {
    id: 64,
    title: "Minimum Path Sum",
    concept: "Dynamic Programming",
    subtopic: "2D",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-path-sum/",
    description_summary: "Find a right/down path from top-left to bottom-right of a non-negative grid minimizing the sum of visited numbers.",
    solution: {
      intuition: "Each cell's cheapest arrival cost is its own value plus the minimum of coming from top vs coming from left.",
      approach: "Rolling row 2D DP in O(N) space.",
      code: "def minPathSum(grid):\n    m, n = len(grid), len(grid[0])\n    dp = [float('inf')] * n\n    dp[0] = 0\n    for r in range(m):\n        dp[0] += grid[r][0]\n        for c in range(1, n):\n            dp[c] = grid[r][c] + min(dp[c], dp[c - 1])\n    return dp[-1]",
      code_cpp: "class Solution {\npublic:\n    int minPathSum(vector<vector<int>>& grid) {\n        int m = grid.size(), n = grid[0].size();\n        vector<int> dp(n, INT_MAX);\n        dp[0] = 0;\n        for (int r = 0; r < m; ++r) {\n            dp[0] += grid[r][0];\n            for (int c = 1; c < n; ++c) {\n                dp[c] = grid[r][c] + min(dp[c], dp[c - 1]);\n            }\n        }\n        return dp.back();\n    }\n};",
      time_complexity: "O(M * N) — single grid pass",
      space_complexity: "O(N) — rolling row"
    }
  },
  {
    id: 120,
    title: "Triangle",
    concept: "Dynamic Programming",
    subtopic: "2D",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/triangle/",
    description_summary: "Find the minimum path sum from top to bottom of a number triangle stepping to adjacent indices below.",
    solution: {
      intuition: "Work BOTTOM-UP from the last row to the peak! Starting from `dp = triangle[-1][:]`, every cell `dp[c]` simply becomes `triangle[r][c] + min(dp[c], dp[c + 1])`, ending cleanly at `dp[0]`.",
      approach: "Bottom-up 1D rolling DP in O(N^2) time and O(N) space.",
      code: "def minimumTotal(triangle):\n    dp = triangle[-1][:]\n    for r in range(len(triangle) - 2, -1, -1):\n        for c in range(r + 1):\n            dp[c] = triangle[r][c] + min(dp[c], dp[c + 1])\n    return dp[0]",
      code_cpp: "class Solution {\npublic:\n    int minimumTotal(vector<vector<int>>& triangle) {\n        vector<int> dp = triangle.back();\n        for (int r = (int)triangle.size() - 2; r >= 0; --r) {\n            for (int c = 0; c <= r; ++c) {\n                dp[c] = triangle[r][c] + min(dp[c], dp[c + 1]);\n            }\n        }\n        return dp[0];\n    }\n};",
      time_complexity: "O(N^2) — N rows",
      space_complexity: "O(N) — single bottom row copy"
    }
  },
  {
    id: 931,
    title: "Minimum Falling Path Sum",
    concept: "Dynamic Programming",
    subtopic: "2D",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-falling-path-sum/",
    description_summary: "Find the minimum sum of a falling path through an n x n matrix moving down-left, down, or down-right.",
    solution: {
      intuition: "Each cell in row r picks the smallest of up to 3 parents in row r - 1: (c - 1, c, c + 1). Roll row by row and return min(dp).",
      approach: "Row-by-row 1D DP in O(N^2) time and O(N) space.",
      code: "def minFallingPathSum(matrix):\n    n = len(matrix)\n    dp = matrix[0][:]\n    for r in range(1, n):\n        nxt = [0] * n\n        for c in range(n):\n            best_prev = dp[c]\n            if c > 0: best_prev = min(best_prev, dp[c - 1])\n            if c + 1 < n: best_prev = min(best_prev, dp[c + 1])\n            nxt[c] = matrix[r][c] + best_prev\n        dp = nxt\n    return min(dp)",
      code_cpp: "class Solution {\npublic:\n    int minFallingPathSum(vector<vector<int>>& matrix) {\n        int n = matrix.size();\n        vector<int> dp = matrix[0];\n        for (int r = 1; r < n; ++r) {\n            vector<int> nxt(n);\n            for (int c = 0; c < n; ++c) {\n                int bestPrev = dp[c];\n                if (c > 0) bestPrev = min(bestPrev, dp[c - 1]);\n                if (c + 1 < n) bestPrev = min(bestPrev, dp[c + 1]);\n                nxt[c] = matrix[r][c] + bestPrev;\n            }\n            dp = move(nxt);\n        }\n        return *min_element(dp.begin(), dp.end());\n    }\n};",
      time_complexity: "O(N^2) — matrix traversal",
      space_complexity: "O(N) — two rows"
    }
  },
  {
    id: 221,
    title: "Maximal Square",
    concept: "Dynamic Programming",
    subtopic: "2D",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximal-square/",
    description_summary: "Find the area of the largest square containing only '1's inside a binary matrix.",
    solution: {
      intuition: "A square of size s ending at (r, c) can only exist if top, left, and top-left ALL end squares of at least size s - 1! So `dp[r][c] = 1 + min(top, left, top_left)`.",
      approach: "2D grid DP (compressed to 1D row + prev_diag) tracking max side length.",
      code: "def maximalSquare(matrix):\n    m, n = len(matrix), len(matrix[0])\n    dp = [0] * (n + 1)\n    best = 0\n    for r in range(m):\n        prev_diag = 0\n        for c in range(1, n + 1):\n            tmp = dp[c]\n            if matrix[r][c - 1] == '1':\n                dp[c] = 1 + min(dp[c], dp[c - 1], prev_diag)\n                best = max(best, dp[c])\n            else:\n                dp[c] = 0\n            prev_diag = tmp\n    return best * best",
      code_cpp: "class Solution {\npublic:\n    int maximalSquare(vector<vector<char>>& matrix) {\n        int m = matrix.size(), n = matrix[0].size();\n        vector<int> dp(n + 1, 0);\n        int best = 0;\n        for (int r = 0; r < m; ++r) {\n            int prevDiag = 0;\n            for (int c = 1; c <= n; ++c) {\n                int tmp = dp[c];\n                if (matrix[r][c - 1] == '1') {\n                    dp[c] = 1 + min({dp[c], dp[c - 1], prevDiag});\n                    best = max(best, dp[c]);\n                } else {\n                    dp[c] = 0;\n                }\n                prevDiag = tmp;\n            }\n        }\n        return best * best;\n    }\n};",
      time_complexity: "O(M * N) — single grid scan",
      space_complexity: "O(N) — 1D rolling row"
    }
  },
  {
    id: 174,
    title: "Dungeon Game",
    concept: "Dynamic Programming",
    subtopic: "2D",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/dungeon-game/",
    description_summary: "Find the minimum initial health >= 1 required for a knight to travel from top-left to bottom-right without ever dropping <= 0.",
    solution: {
      intuition: "Forward DP fails because you need to track BOTH current HP and min initial HP. Go BACKWARDS from the princess cell `(m-1, n-1)` to `(0, 0)`! `need[r][c] = max(1, min(right, down) - dungeon[r][c])` gives the exact minimum HP required upon entering `(r, c)`.",
      approach: "Backward bottom-right-to-top-left 2D DP in O(M * N) time.",
      code: "def calculateMinimumHP(dungeon):\n    m, n = len(dungeon), len(dungeon[0])\n    dp = [float('inf')] * (n + 1)\n    dp[n - 1] = 1\n    for r in range(m - 1, -1, -1):\n        for c in range(n - 1, -1, -1):\n            need = min(dp[c], dp[c + 1]) - dungeon[r][c]\n            dp[c] = max(1, need)\n    return dp[0]",
      code_cpp: "class Solution {\npublic:\n    int calculateMinimumHP(vector<vector<int>>& dungeon) {\n        int m = dungeon.size(), n = dungeon[0].size();\n        vector<int> dp(n + 1, INT_MAX);\n        dp[n - 1] = 1;\n        for (int r = m - 1; r >= 0; --r) {\n            for (int c = n - 1; c >= 0; --c) {\n                int need = min(dp[c], dp[c + 1]) - dungeon[r][c];\n                dp[c] = max(1, need);\n            }\n        }\n        return dp[0];\n    }\n};",
      time_complexity: "O(M * N) — backward grid sweep",
      space_complexity: "O(N) — rolling row"
    }
  },
  {
    id: 5,
    title: "Longest Palindromic Substring",
    concept: "Dynamic Programming",
    subtopic: "2D",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/longest-palindromic-substring/",
    description_summary: "Return the longest palindromic substring in s.",
    solution: {
      intuition: "Every palindrome expands symmetrically around a center (either a single character or a gap between two characters). Expand outward from all 2N - 1 centers in O(1) extra space!",
      approach: "Expand-around-center (O(N^2) time, O(1) space) beats 2D DP table memory.",
      code: "def longestPalindrome(s):\n    n = len(s)\n    best_l = best_r = 0\n    def expand(l, r):\n        nonlocal best_l, best_r\n        while l >= 0 and r < n and s[l] == s[r]:\n            if r - l > best_r - best_l:\n                best_l, best_r = l, r\n            l -= 1\n            r += 1\n    for i in range(n):\n        expand(i, i)\n        expand(i, i + 1)\n    return s[best_l:best_r + 1]",
      code_cpp: "class Solution {\npublic:\n    string longestPalindrome(string s) {\n        int n = s.size();\n        int bestL = 0, bestR = 0;\n        auto expand = [&](int l, int r) {\n            while (l >= 0 && r < n && s[l] == s[r]) {\n                if (r - l > bestR - bestL) {\n                    bestL = l;\n                    bestR = r;\n                }\n                --l;\n                ++r;\n            }\n        };\n        for (int i = 0; i < n; ++i) {\n            expand(i, i);\n            expand(i, i + 1);\n        }\n        return s.substr(bestL, bestR - bestL + 1);\n    }\n};",
      time_complexity: "O(N^2) — 2N - 1 center expansions",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 647,
    title: "Palindromic Substrings",
    concept: "Dynamic Programming",
    subtopic: "2D",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/palindromic-substrings/",
    description_summary: "Count how many substrings in s are palindromes.",
    solution: {
      intuition: "Expand outward from every odd and even center; each successful expansion step `s[l] == s[r]` discovers one new palindromic substring!",
      approach: "Center expansion counting in O(N^2) time and O(1) space.",
      code: "def countSubstrings(s):\n    n = len(s)\n    def count_center(l, r):\n        cnt = 0\n        while l >= 0 and r < n and s[l] == s[r]:\n            cnt += 1\n            l -= 1\n            r += 1\n        return cnt\n    return sum(count_center(i, i) + count_center(i, i + 1) for i in range(n))",
      code_cpp: "class Solution {\npublic:\n    int countSubstrings(string s) {\n        int n = s.size();\n        auto countCenter = [&](int l, int r) {\n            int cnt = 0;\n            while (l >= 0 && r < n && s[l] == s[r]) {\n                ++cnt;\n                --l;\n                ++r;\n            }\n            return cnt;\n        };\n        int ans = 0;\n        for (int i = 0; i < n; ++i) {\n            ans += countCenter(i, i) + countCenter(i, i + 1);\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(N^2) — center expansions",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 132,
    title: "Palindrome Partitioning II",
    concept: "Dynamic Programming",
    subtopic: "2D",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/palindrome-partitioning-ii/",
    description_summary: "Return the minimum cuts needed to partition s so every substring is a palindrome.",
    solution: {
      intuition: "Initialize `cuts[i] = i` (worst case cutting every char). Expand around every palindrome center `(l, r)`: whenever `s[l..r]` is a palindrome, update `cuts[r] = min(cuts[r], 0 if l == 0 else cuts[l - 1] + 1)`!",
      approach: "Center-expansion DP avoids O(N^2) space palindrome table.",
      code: "def minCut(s):\n    n = len(s)\n    cuts = list(range(n))\n    for mid in range(n):\n        for l, r in ((mid, mid), (mid, mid + 1)):\n            while l >= 0 and r < n and s[l] == s[r]:\n                new_cut = 0 if l == 0 else cuts[l - 1] + 1\n                if new_cut < cuts[r]:\n                    cuts[r] = new_cut\n                l -= 1\n                r += 1\n    return cuts[-1]",
      code_cpp: "class Solution {\npublic:\n    int minCut(string s) {\n        int n = s.size();\n        vector<int> cuts(n);\n        iota(cuts.begin(), cuts.end(), 0);\n        for (int mid = 0; mid < n; ++mid) {\n            for (int odd = 0; odd <= 1; ++odd) {\n                int l = mid, r = mid + odd;\n                while (l >= 0 && r < n && s[l] == s[r]) {\n                    int newCut = (l == 0) ? 0 : cuts[l - 1] + 1;\n                    cuts[r] = min(cuts[r], newCut);\n                    --l;\n                    ++r;\n                }\n            }\n        }\n        return cuts.back();\n    }\n};",
      time_complexity: "O(N^2) — center expansions",
      space_complexity: "O(N) — 1D cuts array"
    }
  },
  {
    id: 300,
    title: "Longest Increasing Subsequence",
    concept: "Dynamic Programming",
    subtopic: "Subsequences",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/longest-increasing-subsequence/",
    description_summary: "Find the length of the longest strictly increasing subsequence in nums.",
    solution: {
      intuition: "Patience Sorting! Maintain `tails[k]` = the smallest possible ending value of any increasing subsequence of length `k + 1`. For each number `x`, binary search (`bisect_left`) to replace the first `tail >= x` (or append if `x` beats all tails).",
      approach: "Greedy `tails` array + binary search achieves O(N log N) over O(N^2) DP.",
      code: "import bisect\n\ndef lengthOfLIS(nums):\n    tails = []\n    for x in nums:\n        i = bisect.bisect_left(tails, x)\n        if i == len(tails):\n            tails.append(x)\n        else:\n            tails[i] = x\n    return len(tails)",
      code_cpp: "class Solution {\npublic:\n    int lengthOfLIS(vector<int>& nums) {\n        vector<int> tails;\n        for (int x : nums) {\n            auto it = lower_bound(tails.begin(), tails.end(), x);\n            if (it == tails.end()) tails.push_back(x);\n            else *it = x;\n        }\n        return tails.size();\n    }\n};",
      time_complexity: "O(N log N) — binary search per element",
      space_complexity: "O(N) — tails array"
    }
  },
  {
    id: 673,
    title: "Number of Longest Increasing Subsequence",
    concept: "Dynamic Programming",
    subtopic: "Subsequences",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/number-of-longest-increasing-subsequence/",
    description_summary: "Return the count of distinct longest strictly increasing subsequences in nums.",
    solution: {
      intuition: "Maintain BOTH `length[i]` and `count[i]` ending at index i. When `nums[j] < nums[i]`: if `length[j] + 1 > length[i]`, adopt `length[j] + 1` and `count[i] = count[j]`; if equal, add `count[i] += count[j]`!",
      approach: "Dual-array (length + ways) LIS DP in O(N^2).",
      code: "def findNumberOfLIS(nums):\n    n = len(nums)\n    lengths = [1] * n\n    counts = [1] * n\n    for i in range(n):\n        for j in range(i):\n            if nums[j] < nums[i]:\n                if lengths[j] + 1 > lengths[i]:\n                    lengths[i] = lengths[j] + 1\n                    counts[i] = counts[j]\n                elif lengths[j] + 1 == lengths[i]:\n                    counts[i] += counts[j]\n    mx = max(lengths)\n    return sum(c for l, c in zip(lengths, counts) if l == mx)",
      code_cpp: "class Solution {\npublic:\n    int findNumberOfLIS(vector<int>& nums) {\n        int n = nums.size();\n        vector<int> lengths(n, 1), counts(n, 1);\n        int mx = 1;\n        for (int i = 0; i < n; ++i) {\n            for (int j = 0; j < i; ++j) {\n                if (nums[j] < nums[i]) {\n                    if (lengths[j] + 1 > lengths[i]) {\n                        lengths[i] = lengths[j] + 1;\n                        counts[i] = counts[j];\n                    } else if (lengths[j] + 1 == lengths[i]) {\n                        counts[i] += counts[j];\n                    }\n                }\n            }\n            mx = max(mx, lengths[i]);\n        }\n        int total = 0;\n        for (int i = 0; i < n; ++i) {\n            if (lengths[i] == mx) total += counts[i];\n        }\n        return total;\n    }\n};",
      time_complexity: "O(N^2) — nested LIS DP",
      space_complexity: "O(N) — length and count arrays"
    }
  },
  {
    id: 368,
    title: "Largest Divisible Subset",
    concept: "Dynamic Programming",
    subtopic: "Subsequences",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/largest-divisible-subset/",
    description_summary: "Find the largest subset of distinct positive integers where every pair (a, b) satisfies a % b == 0 or b % a == 0.",
    solution: {
      intuition: "Sort nums ascending! By transitivity, a new number only needs to be divisible by the LARGEST number in a valid chain (`nums[i] % nums[j] == 0`) to be divisible by the entire chain—turning this into LIS with parent backpointers!",
      approach: "Sort + LIS DP with parent reconstruction in O(N^2).",
      code: "def largestDivisibleSubset(nums):\n    nums.sort()\n    n = len(nums)\n    dp = [1] * n\n    prev = [-1] * n\n    best_i = 0\n    for i in range(n):\n        for j in range(i):\n            if nums[i] % nums[j] == 0 and dp[j] + 1 > dp[i]:\n                dp[i] = dp[j] + 1\n                prev[i] = j\n        if dp[i] > dp[best_i]:\n            best_i = i\n    res = []\n    while best_i != -1:\n        res.append(nums[best_i])\n        best_i = prev[best_i]\n    return res[::-1]",
      code_cpp: "class Solution {\npublic:\n    vector<int> largestDivisibleSubset(vector<int>& nums) {\n        sort(nums.begin(), nums.end());\n        int n = nums.size();\n        vector<int> dp(n, 1), prev(n, -1);\n        int bestI = 0;\n        for (int i = 0; i < n; ++i) {\n            for (int j = 0; j < i; ++j) {\n                if (nums[i] % nums[j] == 0 && dp[j] + 1 > dp[i]) {\n                    dp[i] = dp[j] + 1;\n                    prev[i] = j;\n                }\n            }\n            if (dp[i] > dp[bestI]) bestI = i;\n        }\n        vector<int> res;\n        while (bestI != -1) {\n            res.push_back(nums[bestI]);\n            bestI = prev[bestI];\n        }\n        reverse(res.begin(), res.end());\n        return res;\n    }\n};",
      time_complexity: "O(N^2) — nested divisibility DP",
      space_complexity: "O(N) — dp and prev arrays"
    }
  },
  {
    id: 354,
    title: "Russian Doll Envelopes",
    concept: "Dynamic Programming",
    subtopic: "Subsequences",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/russian-doll-envelopes/",
    description_summary: "Maximize the number of nested 2D envelopes [w, h] where outer envelope has strictly larger width and height.",
    solution: {
      intuition: "Sort by width ASCENDING and height DESCENDING! Sorting equal widths descending ensures two envelopes with the same width can NEVER appear together in a strictly increasing subsequence of heights—reducing 2D nesting directly to 1D LIS on heights!",
      approach: "Sort `(w, -h)` + O(N log N) Patience-Sorting LIS on heights.",
      code: "import bisect\n\ndef maxEnvelopes(envelopes):\n    envelopes.sort(key=lambda e: (e[0], -e[1]))\n    tails = []\n    for _, h in envelopes:\n        i = bisect.bisect_left(tails, h)\n        if i == len(tails):\n            tails.append(h)\n        else:\n            tails[i] = h\n    return len(tails)",
      code_cpp: "class Solution {\npublic:\n    int maxEnvelopes(vector<vector<int>>& envelopes) {\n        sort(envelopes.begin(), envelopes.end(), [](const auto& a, const auto& b) {\n            return a[0] == b[0] ? a[1] > b[1] : a[0] < b[0];\n        });\n        vector<int> tails;\n        for (const auto& e : envelopes) {\n            auto it = lower_bound(tails.begin(), tails.end(), e[1]);\n            if (it == tails.end()) tails.push_back(e[1]);\n            else *it = e[1];\n        }\n        return tails.size();\n    }\n};",
      time_complexity: "O(N log N) — sort plus binary-search LIS",
      space_complexity: "O(N) — tails array"
    }
  },
  {
    id: 1143,
    title: "Longest Common Subsequence",
    concept: "Dynamic Programming",
    subtopic: "Subsequences",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/longest-common-subsequence/",
    description_summary: "Return the length of the longest common subsequence between text1 and text2.",
    solution: {
      intuition: "Compare characters `text1[i]` and `text2[j]`: if they match, extend `1 + dp[i-1][j-1]`; if not, take `max(dp[i-1][j], dp[i][j-1])`. Compress to a single 1D row over the shorter string.",
      approach: "Space-optimized 2D subsequence DP in O(min(M, N)) space.",
      code: "def longestCommonSubsequence(text1, text2):\n    if len(text1) < len(text2):\n        text1, text2 = text2, text1\n    dp = [0] * (len(text2) + 1)\n    for a in text1:\n        prev_diag = 0\n        for j, b in enumerate(text2, 1):\n            tmp = dp[j]\n            if a == b:\n                dp[j] = 1 + prev_diag\n            else:\n                dp[j] = max(dp[j], dp[j - 1])\n            prev_diag = tmp\n    return dp[-1]",
      code_cpp: "class Solution {\npublic:\n    int longestCommonSubsequence(string text1, string text2) {\n        if (text1.size() < text2.size()) swap(text1, text2);\n        int n = text2.size();\n        vector<int> dp(n + 1, 0);\n        for (char a : text1) {\n            int prevDiag = 0;\n            for (int j = 1; j <= n; ++j) {\n                int tmp = dp[j];\n                if (a == text2[j - 1]) dp[j] = 1 + prevDiag;\n                else dp[j] = max(dp[j], dp[j - 1]);\n                prevDiag = tmp;\n            }\n        }\n        return dp[n];\n    }\n};",
      time_complexity: "O(M * N) — grid DP",
      space_complexity: "O(min(M, N)) — single rolling row"
    }
  },
  {
    id: 516,
    title: "Longest Palindromic Subsequence",
    concept: "Dynamic Programming",
    subtopic: "Subsequences",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/longest-palindromic-subsequence/",
    description_summary: "Find the length of the longest palindromic subsequence in string s.",
    solution: {
      intuition: "If outer characters `s[l] == s[r]`, they wrap the inner palindrome (`2 + dp[l+1][r-1]`); otherwise drop either the left or right character (`max(dp[l+1][r], dp[l][r-1])`). Equivalent to LCS(s, reverse(s))!",
      approach: "Bottom-up interval DP compressed to 1D row in O(N^2) time and O(N) space.",
      code: "def longestPalindromeSubseq(s):\n    n = len(s)\n    dp = [0] * n\n    for l in range(n - 1, -1, -1):\n        dp[l] = 1\n        prev_diag = 0\n        for r in range(l + 1, n):\n            tmp = dp[r]\n            if s[l] == s[r]:\n                dp[r] = 2 + prev_diag\n            else:\n                dp[r] = max(dp[r], dp[r - 1])\n            prev_diag = tmp\n    return dp[-1]",
      code_cpp: "class Solution {\npublic:\n    int longestPalindromeSubseq(string s) {\n        int n = s.size();\n        vector<int> dp(n, 0);\n        for (int l = n - 1; l >= 0; --l) {\n            dp[l] = 1;\n            int prevDiag = 0;\n            for (int r = l + 1; r < n; ++r) {\n                int tmp = dp[r];\n                if (s[l] == s[r]) dp[r] = 2 + prevDiag;\n                else dp[r] = max(dp[r], dp[r - 1]);\n                prevDiag = tmp;\n            }\n        }\n        return dp[n - 1];\n    }\n};",
      time_complexity: "O(N^2) — triangular DP",
      space_complexity: "O(N) — rolling row"
    }
  },
  {
    id: 1312,
    title: "Minimum Insertion Steps to Make a String Palindrome",
    concept: "Dynamic Programming",
    subtopic: "Subsequences",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/",
    description_summary: "Return the minimum number of character insertions needed anywhere in s to make it a palindrome.",
    solution: {
      intuition: "Keep the Longest Palindromic Subsequence untouched—every remaining character NOT in the LPS just needs one matching twin inserted! So answer = `len(s) - LPS(s)`.",
      approach: "Reduce directly to Longest Palindromic Subsequence in O(N^2) time and O(N) space.",
      code: "def minInsertions(s):\n    n = len(s)\n    dp = [0] * n\n    for l in range(n - 1, -1, -1):\n        dp[l] = 1\n        prev_diag = 0\n        for r in range(l + 1, n):\n            tmp = dp[r]\n            if s[l] == s[r]:\n                dp[r] = 2 + prev_diag\n            else:\n                dp[r] = max(dp[r], dp[r - 1])\n            prev_diag = tmp\n    return n - dp[-1]",
      code_cpp: "class Solution {\npublic:\n    int minInsertions(string s) {\n        int n = s.size();\n        vector<int> dp(n, 0);\n        for (int l = n - 1; l >= 0; --l) {\n            dp[l] = 1;\n            int prevDiag = 0;\n            for (int r = l + 1; r < n; ++r) {\n                int tmp = dp[r];\n                if (s[l] == s[r]) dp[r] = 2 + prevDiag;\n                else dp[r] = max(dp[r], dp[r - 1]);\n                prevDiag = tmp;\n            }\n        }\n        return n - dp[n - 1];\n    }\n};",
      time_complexity: "O(N^2) — LPS DP",
      space_complexity: "O(N) — rolling row"
    }
  },
  {
    id: 72,
    title: "Edit Distance",
    concept: "Dynamic Programming",
    subtopic: "Subsequences",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/edit-distance/",
    description_summary: "Find the minimum operations (insert, delete, replace) required to convert word1 into word2.",
    solution: {
      intuition: "Align prefixes `word1[:i]` and `word2[:j]`. If `word1[i-1] == word2[j-1]`, zero cost (`dp[i-1][j-1]`). Otherwise pay 1 + best of: insert (`dp[i][j-1]`), delete (`dp[i-1][j]`), or replace (`dp[i-1][j-1]`).",
      approach: "Levenshtein 2D DP compressed to 1D row in O(M * N) time and O(N) space.",
      code: "def minDistance(word1, word2):\n    m, n = len(word1), len(word2)\n    dp = list(range(n + 1))\n    for i in range(1, m + 1):\n        prev_diag = dp[0]\n        dp[0] = i\n        for j in range(1, n + 1):\n            tmp = dp[j]\n            if word1[i - 1] == word2[j - 1]:\n                dp[j] = prev_diag\n            else:\n                dp[j] = 1 + min(dp[j], dp[j - 1], prev_diag)\n            prev_diag = tmp\n    return dp[n]",
      code_cpp: "class Solution {\npublic:\n    int minDistance(string word1, string word2) {\n        int m = word1.size(), n = word2.size();\n        vector<int> dp(n + 1);\n        iota(dp.begin(), dp.end(), 0);\n        for (int i = 1; i <= m; ++i) {\n            int prevDiag = dp[0];\n            dp[0] = i;\n            for (int j = 1; j <= n; ++j) {\n                int tmp = dp[j];\n                if (word1[i - 1] == word2[j - 1]) {\n                    dp[j] = prevDiag;\n                } else {\n                    dp[j] = 1 + min({dp[j], dp[j - 1], prevDiag});\n                }\n                prevDiag = tmp;\n            }\n        }\n        return dp[n];\n    }\n};",
      time_complexity: "O(M * N) — grid DP",
      space_complexity: "O(N) — rolling row"
    }
  },
  {
    id: 115,
    title: "Distinct Subsequences",
    concept: "Dynamic Programming",
    subtopic: "Subsequences",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/distinct-subsequences/",
    description_summary: "Count the number of distinct subsequences of s that equal t.",
    solution: {
      intuition: "When `s[i - 1] == t[j - 1]`, you can EITHER match `s[i - 1]` with `t[j - 1]` (`dp[j - 1]` ways) OR skip `s[i - 1]` (`dp[j]` ways). Iterate `j` backwards so a single 1D array suffices!",
      approach: "Backward-updating 1D subsequence counting DP in O(M * N) time and O(N) space.",
      code: "def numDistinct(s, t):\n    m, n = len(s), len(t)\n    dp = [0] * (n + 1)\n    dp[0] = 1\n    for ch in s:\n        for j in range(n, 0, -1):\n            if ch == t[j - 1]:\n                dp[j] += dp[j - 1]\n    return dp[n]",
      code_cpp: "class Solution {\npublic:\n    int numDistinct(string s, string t) {\n        int n = t.size();\n        vector<unsigned long long> dp(n + 1, 0);\n        dp[0] = 1;\n        for (char ch : s) {\n            for (int j = n; j >= 1; --j) {\n                if (ch == t[j - 1]) {\n                    dp[j] += dp[j - 1];\n                }\n            }\n        }\n        return (int)dp[n];\n    }\n};",
      time_complexity: "O(M * N) — nested character loops",
      space_complexity: "O(N) — 1D DP array"
    }
  },
  {
    id: 97,
    title: "Interleaving String",
    concept: "Dynamic Programming",
    subtopic: "Subsequences",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/interleaving-string/",
    description_summary: "Determine if s3 is formed by interleaving characters of s1 and s2 while preserving relative order in each.",
    solution: {
      intuition: "If `i` characters came from s1 and `j` from s2, the next character in s3 MUST sit at index `i + j`. `dp[i][j]` is True iff `s1[i-1] == s3[i+j-1]` with `dp[i-1][j]` OR `s2[j-1] == s3[i+j-1]` with `dp[i][j-1]`.",
      approach: "Space-optimized 1D boolean DP over s1 and s2 lengths.",
      code: "def isInterleave(s1, s2, s3):\n    m, n = len(s1), len(s2)\n    if m + n != len(s3):\n        return False\n    dp = [False] * (n + 1)\n    dp[0] = True\n    for j in range(1, n + 1):\n        dp[j] = dp[j - 1] and s2[j - 1] == s3[j - 1]\n    for i in range(1, m + 1):\n        dp[0] = dp[0] and s1[i - 1] == s3[i - 1]\n        for j in range(1, n + 1):\n            dp[j] = (dp[j] and s1[i - 1] == s3[i + j - 1]) or (dp[j - 1] and s2[j - 1] == s3[i + j - 1])\n    return dp[n]",
      code_cpp: "class Solution {\npublic:\n    bool isInterleave(string s1, string s2, string s3) {\n        int m = s1.size(), n = s2.size();\n        if (m + n != (int)s3.size()) return false;\n        vector<bool> dp(n + 1, false);\n        dp[0] = true;\n        for (int j = 1; j <= n; ++j) {\n            dp[j] = dp[j - 1] && s2[j - 1] == s3[j - 1];\n        }\n        for (int i = 1; i <= m; ++i) {\n            dp[0] = dp[0] && s1[i - 1] == s3[i - 1];\n            for (int j = 1; j <= n; ++j) {\n                dp[j] = (dp[j] && s1[i - 1] == s3[i + j - 1]) ||\n                        (dp[j - 1] && s2[j - 1] == s3[i + j - 1]);\n            }\n        }\n        return dp[n];\n    }\n};",
      time_complexity: "O(M * N) — grid DP",
      space_complexity: "O(N) — rolling row"
    }
  },
  {
    id: 416,
    title: "Partition Equal Subset Sum",
    concept: "Dynamic Programming",
    subtopic: "Knapsack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/partition-equal-subset-sum/",
    description_summary: "Determine if nums can be partitioned into two subsets with equal sum.",
    solution: {
      intuition: "If total sum is odd, impossible. Otherwise this is 0/1 Knapsack Subset Sum asking whether any subset reaches `total // 2`! Iterate capacity backwards (or use a bitset `bits |= bits << x`) so each element is used at most once.",
      approach: "0/1 Subset-Sum DP with backward loop (or bitmask shift) in O(N * Sum).",
      code: "def canPartition(nums):\n    total = sum(nums)\n    if total % 2 != 0:\n        return False\n    target = total // 2\n    dp = [False] * (target + 1)\n    dp[0] = True\n    for x in nums:\n        for s in range(target, x - 1, -1):\n            if dp[s - x]:\n                dp[s] = True\n    return dp[target]",
      code_cpp: "class Solution {\npublic:\n    bool canPartition(vector<int>& nums) {\n        int total = accumulate(nums.begin(), nums.end(), 0);\n        if (total % 2 != 0) return false;\n        int target = total / 2;\n        vector<bool> dp(target + 1, false);\n        dp[0] = true;\n        for (int x : nums) {\n            for (int s = target; s >= x; --s) {\n                if (dp[s - x]) dp[s] = true;\n            }\n        }\n        return dp[target];\n    }\n};",
      time_complexity: "O(N * Target) — 0/1 knapsack",
      space_complexity: "O(Target) — 1D boolean array"
    }
  },
  {
    id: 494,
    title: "Target Sum",
    concept: "Dynamic Programming",
    subtopic: "Knapsack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/target-sum/",
    description_summary: "Assign '+' or '-' signs before every integer in nums and count how many expressions evaluate to target.",
    solution: {
      intuition: "Let P be the sum of '+' items and N be the sum of '-' items. Then `P - N = target` and `P + N = total`, which gives `P = (target + total) // 2`! So counting sign assignments is literally counting subsets summing to `P`!",
      approach: "Algebraic reduction to 0/1 Subset-Sum Count DP in O(N * P).",
      code: "def findTargetSumWays(nums, target):\n    total = sum(nums)\n    if abs(target) > total or (total + target) % 2 != 0:\n        return 0\n    p = (total + target) // 2\n    dp = [0] * (p + 1)\n    dp[0] = 1\n    for x in nums:\n        for s in range(p, x - 1, -1):\n            dp[s] += dp[s - x]\n    return dp[p]",
      code_cpp: "class Solution {\npublic:\n    int findTargetSumWays(vector<int>& nums, int target) {\n        int total = accumulate(nums.begin(), nums.end(), 0);\n        if (abs(target) > total || (total + target) % 2 != 0) return 0;\n        int p = (total + target) / 2;\n        vector<int> dp(p + 1, 0);\n        dp[0] = 1;\n        for (int x : nums) {\n            for (int s = p; s >= x; --s) {\n                dp[s] += dp[s - x];\n            }\n        }\n        return dp[p];\n    }\n};",
      time_complexity: "O(N * P) — 0/1 knapsack count",
      space_complexity: "O(P) — 1D DP array"
    }
  },
  {
    id: 322,
    title: "Coin Change",
    concept: "Dynamic Programming",
    subtopic: "Knapsack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/coin-change/",
    description_summary: "Return the fewest number of coins needed to make up amount, or -1 if impossible.",
    solution: {
      intuition: "Unbounded Knapsack! For every amount `a` from 1..amount, try using each coin `c <= a` as the final coin: `dp[a] = min(dp[a], 1 + dp[a - c])`.",
      approach: "Bottom-up unbounded knapsack DP in O(N * amount).",
      code: "def coinChange(coins, amount):\n    INF = amount + 1\n    dp = [INF] * (amount + 1)\n    dp[0] = 0\n    for c in coins:\n        for a in range(c, amount + 1):\n            if dp[a - c] + 1 < dp[a]:\n                dp[a] = dp[a - c] + 1\n    return -1 if dp[amount] == INF else dp[amount]",
      code_cpp: "class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        const int INF = amount + 1;\n        vector<int> dp(amount + 1, INF);\n        dp[0] = 0;\n        for (int c : coins) {\n            for (int a = c; a <= amount; ++a) {\n                dp[a] = min(dp[a], dp[a - c] + 1);\n            }\n        }\n        return dp[amount] == INF ? -1 : dp[amount];\n    }\n};",
      time_complexity: "O(C * A) — C coins, amount A",
      space_complexity: "O(A) — 1D DP array"
    }
  },
  {
    id: 518,
    title: "Coin Change II",
    concept: "Dynamic Programming",
    subtopic: "Knapsack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/coin-change-ii/",
    description_summary: "Count the number of unique combinations of coins that sum up to amount.",
    solution: {
      intuition: "Loop ORDER matters! Putting `for coin in coins:` on the OUTSIDE and `for a in range(coin, amount + 1):` on the INSIDE enforces choosing coins in fixed order, counting combinations (1+2 == 2+1) instead of permutations!",
      approach: "Unbounded knapsack combination DP (coins outer loop, forward amount loop).",
      code: "def change(amount, coins):\n    dp = [0] * (amount + 1)\n    dp[0] = 1\n    for c in coins:\n        for a in range(c, amount + 1):\n            dp[a] += dp[a - c]\n    return dp[amount]",
      code_cpp: "class Solution {\npublic:\n    int change(int amount, vector<int>& coins) {\n        vector<unsigned long long> dp(amount + 1, 0);\n        dp[0] = 1;\n        for (int c : coins) {\n            for (int a = c; a <= amount; ++a) {\n                dp[a] += dp[a - c];\n            }\n        }\n        return (int)dp[amount];\n    }\n};",
      time_complexity: "O(C * A) — C coins, amount A",
      space_complexity: "O(A) — 1D DP array"
    }
  },
  {
    id: 377,
    title: "Combination Sum IV",
    concept: "Dynamic Programming",
    subtopic: "Knapsack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/combination-sum-iv/",
    description_summary: "Count the number of ordered sequences (permutations) of distinct integers from nums that sum to target.",
    solution: {
      intuition: "Contrast with Coin Change II! Putting `for s in range(1, target + 1):` on the OUTSIDE and `for x in nums:` on the INSIDE allows any number to be appended last at any step—counting ordered sequences!",
      approach: "Unbounded knapsack permutation DP (target outer loop, nums inner loop).",
      code: "def combinationSum4(nums, target):\n    dp = [0] * (target + 1)\n    dp[0] = 1\n    for s in range(1, target + 1):\n        for x in nums:\n            if x <= s:\n                dp[s] += dp[s - x]\n    return dp[target]",
      code_cpp: "class Solution {\npublic:\n    int combinationSum4(vector<int>& nums, int target) {\n        vector<unsigned long long> dp(target + 1, 0);\n        dp[0] = 1;\n        for (int s = 1; s <= target; ++s) {\n            for (int x : nums) {\n                if (x <= s) {\n                    dp[s] += dp[s - x];\n                }\n            }\n        }\n        return (int)dp[target];\n    }\n};",
      time_complexity: "O(T * N) — target T, N numbers",
      space_complexity: "O(T) — 1D DP array"
    }
  },
  {
    id: 474,
    title: "Ones and Zeroes",
    concept: "Dynamic Programming",
    subtopic: "Knapsack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/ones-and-zeroes/",
    description_summary: "Find the largest subset of binary strings containing at most m '0's and n '1's total.",
    solution: {
      intuition: "2D-capacity 0/1 Knapsack! Each string has two weights `(zeros, ones)` and value `1`. Loop both capacities `(i, j)` BACKWARDS down to `(zeros, ones)` so each string is used at most once.",
      approach: "2D 0/1 Knapsack DP in O(L * m * n).",
      code: "def findMaxForm(strs, m, n):\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n    for s in strs:\n        z = s.count('0')\n        o = len(s) - z\n        for i in range(m, z - 1, -1):\n            for j in range(n, o - 1, -1):\n                if dp[i - z][j - o] + 1 > dp[i][j]:\n                    dp[i][j] = dp[i - z][j - o] + 1\n    return dp[m][n]",
      code_cpp: "class Solution {\npublic:\n    int findMaxForm(vector<string>& strs, int m, int n) {\n        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));\n        for (const string& s : strs) {\n            int z = count(s.begin(), s.end(), '0');\n            int o = (int)s.size() - z;\n            for (int i = m; i >= z; --i) {\n                for (int j = n; j >= o; --j) {\n                    dp[i][j] = max(dp[i][j], dp[i - z][j - o] + 1);\n                }\n            }\n        }\n        return dp[m][n];\n    }\n};",
      time_complexity: "O(L * m * n) — L strings",
      space_complexity: "O(m * n) — 2D capacity table"
    }
  },
  {
    id: 1049,
    title: "Last Stone Weight II",
    concept: "Dynamic Programming",
    subtopic: "Knapsack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/last-stone-weight-ii/",
    description_summary: "Smash stones in any order leaving |y - x|; return the smallest possible final stone weight.",
    solution: {
      intuition: "Smashing stones assigns '+' or '-' signs to every stone! Minimizing the final weight equals partitioning stones into two groups whose sums are as close to `total // 2` as possible—0/1 Knapsack up to `total // 2`!",
      approach: "0/1 Subset-Sum DP finding max reachable weight <= total // 2.",
      code: "def lastStoneWeightII(stones):\n    total = sum(stones)\n    half = total // 2\n    dp = [False] * (half + 1)\n    dp[0] = True\n    best = 0\n    for w in stones:\n        for s in range(half, w - 1, -1):\n            if dp[s - w]:\n                dp[s] = True\n                if s > best:\n                    best = s\n    return total - 2 * best",
      code_cpp: "class Solution {\npublic:\n    int lastStoneWeightII(vector<int>& stones) {\n        int total = accumulate(stones.begin(), stones.end(), 0);\n        int half = total / 2;\n        vector<bool> dp(half + 1, false);\n        dp[0] = true;\n        int best = 0;\n        for (int w : stones) {\n            for (int s = half; s >= w; --s) {\n                if (dp[s - w]) {\n                    dp[s] = true;\n                    best = max(best, s);\n                }\n            }\n        }\n        return total - 2 * best;\n    }\n};",
      time_complexity: "O(N * Sum) — 0/1 knapsack",
      space_complexity: "O(Sum) — 1D boolean DP"
    }
  }
);
