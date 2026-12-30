window.DSA_PROBLEMS.push(
  {
    id: 55,
    title: "Jump Game",
    concept: "Greedy & Intervals",
    subtopic: "Scheduling",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/jump-game/",
    description_summary: "Starting at index 0 with max jump lengths nums[i], determine if you can reach the last index.",
    solution: {
      intuition: "Track `farthest` reachable index as you scan left to right. If you ever step onto an index i > farthest, you are stranded; otherwise expand farthest = max(farthest, i + nums[i]).",
      approach: "DP takes O(N^2) or O(N) backward; greedy reach horizon solves in O(N) time and O(1) space.",
      code: "def canJump(nums):\n    farthest = 0\n    for i, step in enumerate(nums):\n        if i > farthest:\n            return False\n        farthest = max(farthest, i + step)\n    return True",
      code_cpp: "class Solution {\npublic:\n    bool canJump(vector<int>& nums) {\n        int farthest = 0;\n        for (int i = 0; i < (int)nums.size(); ++i) {\n            if (i > farthest) return false;\n            farthest = max(farthest, i + nums[i]);\n        }\n        return true;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 45,
    title: "Jump Game II",
    concept: "Greedy & Intervals",
    subtopic: "Scheduling",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/jump-game-ii/",
    description_summary: "Return the minimum number of jumps to reach the last index (guaranteed reachable).",
    solution: {
      intuition: "Implicit BFS! Think of `cur_end` as the edge of the current BFS level and `farthest` as the next level's horizon. The moment i reaches `cur_end`, commit to one jump and set `cur_end = farthest`.",
      approach: "Greedy level-by-level horizon tracking in O(N) time and O(1) space.",
      code: "def jump(nums):\n    jumps = 0\n    cur_end = 0\n    farthest = 0\n    for i in range(len(nums) - 1):\n        farthest = max(farthest, i + nums[i])\n        if i == cur_end:\n            jumps += 1\n            cur_end = farthest\n    return jumps",
      code_cpp: "class Solution {\npublic:\n    int jump(vector<int>& nums) {\n        int jumps = 0, curEnd = 0, farthest = 0;\n        for (int i = 0; i + 1 < (int)nums.size(); ++i) {\n            farthest = max(farthest, i + nums[i]);\n            if (i == curEnd) {\n                ++jumps;\n                curEnd = farthest;\n            }\n        }\n        return jumps;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 134,
    title: "Gas Station",
    concept: "Greedy & Intervals",
    subtopic: "Scheduling",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/gas-station/",
    description_summary: "Return the unique starting circular gas station index that allows completing a full circuit, or -1.",
    solution: {
      intuition: "If total gas >= total cost, a valid start is guaranteed. Whenever running tank drops < 0 at station i, NO station from start..i can survive to i + 1—so reset start = i + 1 and tank = 0!",
      approach: "Single-pass Kadane-style tank reset in O(N) time and O(1) space.",
      code: "def canCompleteCircuit(gas, cost):\n    if sum(gas) < sum(cost):\n        return -1\n    start = tank = 0\n    for i, (g, c) in enumerate(zip(gas, cost)):\n        tank += g - c\n        if tank < 0:\n            start = i + 1\n            tank = 0\n    return start",
      code_cpp: "class Solution {\npublic:\n    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {\n        long long totalGas = accumulate(gas.begin(), gas.end(), 0LL);\n        long long totalCost = accumulate(cost.begin(), cost.end(), 0LL);\n        if (totalGas < totalCost) return -1;\n        int start = 0, tank = 0;\n        for (int i = 0; i < (int)gas.size(); ++i) {\n            tank += gas[i] - cost[i];\n            if (tank < 0) {\n                start = i + 1;\n                tank = 0;\n            }\n        }\n        return start;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 135,
    title: "Candy",
    concept: "Greedy & Intervals",
    subtopic: "Scheduling",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/candy/",
    description_summary: "Distribute minimum total candies to children in a line so each gets >= 1 and higher-rated neighbors get strictly more.",
    solution: {
      intuition: "A child has two constraints: beating their LEFT neighbor and beating their RIGHT neighbor. Satisfy left-to-right slopes in pass 1, then satisfy right-to-left slopes in pass 2 using max(cur, right + 1) so pass 1 is never broken!",
      approach: "Two-pass greedy sweep in O(N) time.",
      code: "def candy(ratings):\n    n = len(ratings)\n    candies = [1] * n\n    for i in range(1, n):\n        if ratings[i] > ratings[i - 1]:\n            candies[i] = candies[i - 1] + 1\n    for i in range(n - 2, -1, -1):\n        if ratings[i] > ratings[i + 1]:\n            candies[i] = max(candies[i], candies[i + 1] + 1)\n    return sum(candies)",
      code_cpp: "class Solution {\npublic:\n    int candy(vector<int>& ratings) {\n        int n = ratings.size();\n        vector<int> candies(n, 1);\n        for (int i = 1; i < n; ++i) {\n            if (ratings[i] > ratings[i - 1]) candies[i] = candies[i - 1] + 1;\n        }\n        for (int i = n - 2; i >= 0; --i) {\n            if (ratings[i] > ratings[i + 1]) candies[i] = max(candies[i], candies[i + 1] + 1);\n        }\n        return accumulate(candies.begin(), candies.end(), 0);\n    }\n};",
      time_complexity: "O(N) — two linear passes",
      space_complexity: "O(N) — candies array"
    }
  },
  {
    id: 860,
    title: "Lemonade Change",
    concept: "Greedy & Intervals",
    subtopic: "Scheduling",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/lemonade-change/",
    description_summary: "Determine if you can give exact change to every customer paying with $5, $10, or $20 bills for $5 lemonade.",
    solution: {
      intuition: "$5 bills are infinitely more flexible than $10 bills because two $5s can substitute for a $10, never vice versa. So for a $20 bill, greedily hand out ($10 + $5) before spending three $5s!",
      approach: "Track counts of $5 and $10 bills with greedy $10-first change for $20.",
      code: "def lemonadeChange(bills):\n    five = ten = 0\n    for b in bills:\n        if b == 5:\n            five += 1\n        elif b == 10:\n            if five == 0: return False\n            five -= 1; ten += 1\n        else:\n            if ten > 0 and five > 0:\n                ten -= 1; five -= 1\n            elif five >= 3:\n                five -= 3\n            else:\n                return False\n    return True",
      code_cpp: "class Solution {\npublic:\n    bool lemonadeChange(vector<int>& bills) {\n        int five = 0, ten = 0;\n        for (int b : bills) {\n            if (b == 5) {\n                ++five;\n            } else if (b == 10) {\n                if (five == 0) return false;\n                --five; ++ten;\n            } else {\n                if (ten > 0 && five > 0) { --ten; --five; }\n                else if (five >= 3) { five -= 3; }\n                else return false;\n            }\n        }\n        return true;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — two counters"
    }
  },
  {
    id: 455,
    title: "Assign Cookies",
    concept: "Greedy & Intervals",
    subtopic: "Scheduling",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/assign-cookies/",
    description_summary: "Maximize the number of children satisfied when each child needs a cookie of size >= g[i] and gets at most one cookie.",
    solution: {
      intuition: "Sort both children's greed and cookie sizes ascending. Always give the smallest cookie that still satisfies the least greedy remaining child—never waste big cookies on easy-to-please kids.",
      approach: "Sort + two-pointer greedy matching in O(N log N + M log M).",
      code: "def findContentChildren(g, s):\n    g.sort()\n    s.sort()\n    i = j = 0\n    while i < len(g) and j < len(s):\n        if s[j] >= g[i]:\n            i += 1\n        j += 1\n    return i",
      code_cpp: "class Solution {\npublic:\n    int findContentChildren(vector<int>& g, vector<int>& s) {\n        sort(g.begin(), g.end());\n        sort(s.begin(), s.end());\n        size_t i = 0, j = 0;\n        while (i < g.size() && j < s.size()) {\n            if (s[j] >= g[i]) ++i;\n            ++j;\n        }\n        return (int)i;\n    }\n};",
      time_complexity: "O(N log N + M log M) — sorting",
      space_complexity: "O(1) — in-place sort"
    }
  },
  {
    id: 678,
    title: "Valid Parenthesis String",
    concept: "Greedy & Intervals",
    subtopic: "Scheduling",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/valid-parenthesis-string/",
    description_summary: "Determine if a string containing '(', ')', and '*' (wildcard for '(', ')', or '') can be valid.",
    solution: {
      intuition: "Because '*' branches into -1, 0, or +1 open balance, the set of possible open counts at any index is a contiguous interval [low, high]! Clamp low >= 0; if high ever drops < 0, fail immediately. Valid iff low == 0 at the end.",
      approach: "Greedy balance-interval tracking [lo, hi] in O(N) time and O(1) space.",
      code: "def checkValidString(s):\n    lo = hi = 0\n    for ch in s:\n        if ch == '(':\n            lo += 1; hi += 1\n        elif ch == ')':\n            lo -= 1; hi -= 1\n        else:\n            lo -= 1; hi += 1\n        if hi < 0:\n            return False\n        if lo < 0:\n            lo = 0\n    return lo == 0",
      code_cpp: "class Solution {\npublic:\n    bool checkValidString(string s) {\n        int lo = 0, hi = 0;\n        for (char ch : s) {\n            if (ch == '(') { ++lo; ++hi; }\n            else if (ch == ')') { --lo; --hi; }\n            else { --lo; ++hi; }\n            if (hi < 0) return false;\n            if (lo < 0) lo = 0;\n        }\n        return lo == 0;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 122,
    title: "Best Time to Buy and Sell Stock II",
    concept: "Greedy & Intervals",
    subtopic: "Scheduling",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/",
    description_summary: "Maximize profit when allowed unlimited buy/sell stock transactions (holding at most one share at a time).",
    solution: {
      intuition: "Capturing every single uphill day-to-day step (prices[i] - prices[i-1] > 0) automatically sums up to buying every valley and selling every peak!",
      approach: "Sum all positive daily price deltas in O(N) time and O(1) space.",
      code: "def maxProfit(prices):\n    return sum(max(0, prices[i] - prices[i - 1]) for i in range(1, len(prices)))",
      code_cpp: "class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        int profit = 0;\n        for (size_t i = 1; i < prices.size(); ++i) {\n            if (prices[i] > prices[i - 1]) profit += prices[i] - prices[i - 1];\n        }\n        return profit;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 330,
    title: "Patching Array",
    concept: "Greedy & Intervals",
    subtopic: "Scheduling",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/patching-array/",
    description_summary: "Add the minimum number of numbers to sorted array nums so every integer in [1, n] is formable as a subset sum.",
    solution: {
      intuition: "Suppose you can currently form every sum in [1, miss - 1]. If the next array element x <= miss, your reachable range jumps to [1, miss + x - 1]. Otherwise, you MUST patch `miss` itself—doubling your coverage to [1, 2*miss - 1]!",
      approach: "Greedy reachable-horizon expansion in O(len(nums) + log n).",
      code: "def minPatches(nums, n):\n    miss = 1\n    patches = i = 0\n    while miss <= n:\n        if i < len(nums) and nums[i] <= miss:\n            miss += nums[i]\n            i += 1\n        else:\n            miss += miss\n            patches += 1\n    return patches",
      code_cpp: "class Solution {\npublic:\n    int minPatches(vector<int>& nums, int n) {\n        long long miss = 1;\n        int patches = 0;\n        size_t i = 0;\n        while (miss <= n) {\n            if (i < nums.size() && nums[i] <= miss) {\n                miss += nums[i++];\n            } else {\n                miss += miss;\n                ++patches;\n            }\n        }\n        return patches;\n    }\n};",
      time_complexity: "O(M + log N) — M = len(nums)",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1029,
    title: "Two City Scheduling",
    concept: "Greedy & Intervals",
    subtopic: "Scheduling",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/two-city-scheduling/",
    description_summary: "Fly 2n people equally between City A and City B given costs[i] = [costA, costB] to minimize total cost.",
    solution: {
      intuition: "Send everyone to City A first! Now switching person i from A to B changes your bill by (costB - costA). Sort by (costB - costA) ascending and switch the n people with the biggest savings (most negative delta) to City B.",
      approach: "Sort by opportunity cost (costA - costB) in O(N log N).",
      code: "def twoCitySchedCost(costs):\n    costs.sort(key=lambda c: c[0] - c[1])\n    n = len(costs) // 2\n    return sum(c[0] for c in costs[:n]) + sum(c[1] for c in costs[n:])",
      code_cpp: "class Solution {\npublic:\n    int twoCitySchedCost(vector<vector<int>>& costs) {\n        sort(costs.begin(), costs.end(), [](const vector<int>& a, const vector<int>& b) {\n            return (a[0] - a[1]) < (b[0] - b[1]);\n        });\n        int n = costs.size() / 2, total = 0;\n        for (int i = 0; i < n; ++i) total += costs[i][0] + costs[i + n][1];\n        return total;\n    }\n};",
      time_complexity: "O(N log N) — sorting",
      space_complexity: "O(1) — in-place sort"
    }
  },
  {
    id: 56,
    title: "Merge Intervals",
    concept: "Greedy & Intervals",
    subtopic: "Merging intervals",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/merge-intervals/",
    description_summary: "Merge all overlapping intervals and return an array of non-overlapping intervals covering the exact same ranges.",
    solution: {
      intuition: "Sort intervals by start time. An interval overlaps the last merged interval iff its start <= merged[-1][1]. When it overlaps, extend merged[-1][1] = max(merged[-1][1], end).",
      approach: "Sort by start + single linear merge sweep.",
      code: "def merge(intervals):\n    intervals.sort(key=lambda x: x[0])\n    merged = []\n    for s, e in intervals:\n        if not merged or s > merged[-1][1]:\n            merged.append([s, e])\n        else:\n            merged[-1][1] = max(merged[-1][1], e)\n    return merged",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> merge(vector<vector<int>>& intervals) {\n        sort(intervals.begin(), intervals.end(), [](const vector<int>& a, const vector<int>& b) {\n            return a[0] < b[0];\n        });\n        vector<vector<int>> merged;\n        for (const auto& iv : intervals) {\n            if (merged.empty() || iv[0] > merged.back()[1]) {\n                merged.push_back(iv);\n            } else {\n                merged.back()[1] = max(merged.back()[1], iv[1]);\n            }\n        }\n        return merged;\n    }\n};",
      time_complexity: "O(N log N) — sorting",
      space_complexity: "O(N) — output intervals"
    }
  },
  {
    id: 57,
    title: "Insert Interval",
    concept: "Greedy & Intervals",
    subtopic: "Merging intervals",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/insert-interval/",
    description_summary: "Insert a newInterval into a sorted non-overlapping list of intervals and merge if necessary.",
    solution: {
      intuition: "Three clean phases in one linear scan: (1) emit all intervals ending strictly before newInterval starts, (2) swallow and expand newInterval across all overlapping intervals, (3) emit all remaining intervals.",
      approach: "Single O(N) linear sweep without re-sorting.",
      code: "def insert(intervals, newInterval):\n    res = []\n    i, n = 0, len(intervals)\n    while i < n and intervals[i][1] < newInterval[0]:\n        res.append(intervals[i])\n        i += 1\n    while i < n and intervals[i][0] <= newInterval[1]:\n        newInterval[0] = min(newInterval[0], intervals[i][0])\n        newInterval[1] = max(newInterval[1], intervals[i][1])\n        i += 1\n    res.append(newInterval)\n    res.extend(intervals[i:])\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& newInterval) {\n        vector<vector<int>> res;\n        int i = 0, n = intervals.size();\n        while (i < n && intervals[i][1] < newInterval[0]) {\n            res.push_back(intervals[i++]);\n        }\n        while (i < n && intervals[i][0] <= newInterval[1]) {\n            newInterval[0] = min(newInterval[0], intervals[i][0]);\n            newInterval[1] = max(newInterval[1], intervals[i][1]);\n            ++i;\n        }\n        res.push_back(newInterval);\n        while (i < n) res.push_back(intervals[i++]);\n        return res;\n    }\n};",
      time_complexity: "O(N) — single linear pass",
      space_complexity: "O(N) — output list"
    }
  },
  {
    id: 986,
    title: "Interval List Intersections",
    concept: "Greedy & Intervals",
    subtopic: "Merging intervals",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/interval-list-intersections/",
    description_summary: "Return the intersection of two sorted lists of disjoint closed intervals.",
    solution: {
      intuition: "Two intervals [s1, e1] and [s2, e2] intersect at [max(s1, s2), min(e1, e2)] whenever lo <= hi. Afterward, discard whichever interval ends earlier because it can never overlap anything further in the other list!",
      approach: "Two-pointer sweep advancing the interval with the smaller endpoint.",
      code: "def intervalIntersection(firstList, secondList):\n    i = j = 0\n    res = []\n    while i < len(firstList) and j < len(secondList):\n        lo = max(firstList[i][0], secondList[j][0])\n        hi = min(firstList[i][1], secondList[j][1])\n        if lo <= hi:\n            res.append([lo, hi])\n        if firstList[i][1] < secondList[j][1]:\n            i += 1\n        else:\n            j += 1\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> intervalIntersection(vector<vector<int>>& firstList, vector<vector<int>>& secondList) {\n        size_t i = 0, j = 0;\n        vector<vector<int>> res;\n        while (i < firstList.size() && j < secondList.size()) {\n            int lo = max(firstList[i][0], secondList[j][0]);\n            int hi = min(firstList[i][1], secondList[j][1]);\n            if (lo <= hi) res.push_back({lo, hi});\n            if (firstList[i][1] < secondList[j][1]) ++i;\n            else ++j;\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N + M) — linear two-pointer scan",
      space_complexity: "O(N + M) — output intersections"
    }
  },
  {
    id: 1288,
    title: "Remove Covered Intervals",
    concept: "Greedy & Intervals",
    subtopic: "Merging intervals",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/remove-covered-intervals/",
    description_summary: "Remove all intervals that are completely covered by another interval and return the count of remaining intervals.",
    solution: {
      intuition: "Sort by start ASCENDING and end DESCENDING! Sorting longer intervals first on identical starts means an interval is covered iff its end <= max_end seen so far.",
      approach: "Custom sort (start, -end) + single max_end sweep in O(N log N).",
      code: "def removeCoveredIntervals(intervals):\n    intervals.sort(key=lambda iv: (iv[0], -iv[1]))\n    kept = max_end = 0\n    for _, end in intervals:\n        if end > max_end:\n            kept += 1\n            max_end = end\n    return kept",
      code_cpp: "class Solution {\npublic:\n    int removeCoveredIntervals(vector<vector<int>>& intervals) {\n        sort(intervals.begin(), intervals.end(), [](const vector<int>& a, const vector<int>& b) {\n            return a[0] != b[0] ? a[0] < b[0] : a[1] > b[1];\n        });\n        int kept = 0, maxEnd = 0;\n        for (const auto& iv : intervals) {\n            if (iv[1] > maxEnd) {\n                ++kept;\n                maxEnd = iv[1];\n            }\n        }\n        return kept;\n    }\n};",
      time_complexity: "O(N log N) — sorting",
      space_complexity: "O(1) — auxiliary space"
    }
  },
  {
    id: 763,
    title: "Partition Labels",
    concept: "Greedy & Intervals",
    subtopic: "Merging intervals",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/partition-labels/",
    description_summary: "Partition string s into as many contiguous parts as possible so each letter appears in at most one part.",
    solution: {
      intuition: "Every letter defines an interval [first_pos, last_pos]. Record each letter's last index; as you walk left-to-right, keep extending the current partition's right boundary `end = max(end, last[ch])`. The instant i == end, slice a partition!",
      approach: "Last-occurrence map + greedy interval closure in O(N) time and O(1) space.",
      code: "def partitionLabels(s):\n    last = {ch: i for i, ch in enumerate(s)}\n    res = []\n    start = end = 0\n    for i, ch in enumerate(s):\n        end = max(end, last[ch])\n        if i == end:\n            res.append(i - start + 1)\n            start = i + 1\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> partitionLabels(string s) {\n        int last[26] = {};\n        for (int i = 0; i < (int)s.size(); ++i) last[s[i] - 'a'] = i;\n        vector<int> res;\n        int start = 0, end = 0;\n        for (int i = 0; i < (int)s.size(); ++i) {\n            end = max(end, last[s[i] - 'a']);\n            if (i == end) {\n                res.push_back(i - start + 1);\n                start = i + 1;\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — two linear passes",
      space_complexity: "O(1) — at most 26 character positions"
    }
  },
  {
    id: 1094,
    title: "Car Pooling",
    concept: "Greedy & Intervals",
    subtopic: "Merging intervals",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/car-pooling/",
    description_summary: "Determine if a car with given capacity can pick up and drop off all passenger groups [numPassengers, from, to] traveling east.",
    solution: {
      intuition: "Difference array / line sweep! Add +passengers at pickup location and -passengers at drop-off location. Walk locations 0..1000 summing changes—if passenger load ever exceeds capacity, return False.",
      approach: "Sweep-line difference array over [0, 1000] runs in O(N + M) without sorting.",
      code: "def carPooling(trips, capacity):\n    diff = [0] * 1001\n    for cap, frm, to in trips:\n        diff[frm] += cap\n        diff[to] -= cap\n    load = 0\n    for delta in diff:\n        load += delta\n        if load > capacity:\n            return False\n    return True",
      code_cpp: "class Solution {\npublic:\n    bool carPooling(vector<vector<int>>& trips, int capacity) {\n        int diff[1001] = {};\n        for (const auto& t : trips) {\n            diff[t[1]] += t[0];\n            diff[t[2]] -= t[0];\n        }\n        int load = 0;\n        for (int delta : diff) {\n            load += delta;\n            if (load > capacity) return false;\n        }\n        return true;\n    }\n};",
      time_complexity: "O(N + K) — K = 1001 locations",
      space_complexity: "O(K) — fixed difference array"
    }
  },
  {
    id: 1109,
    title: "Corporate Flight Bookings",
    concept: "Greedy & Intervals",
    subtopic: "Merging intervals",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/corporate-flight-bookings/",
    description_summary: "Apply range additions [first, last, seats] across flights 1..n and return total seats booked per flight.",
    solution: {
      intuition: "Difference array! Instead of looping from first to last for every booking, add +seats at index (first - 1) and subtract -seats at index (last), then take a single prefix sum.",
      approach: "Range difference array + prefix sum runs in O(B + N) instead of O(B * N).",
      code: "def corpFlightBookings(bookings, n):\n    ans = [0] * n\n    for first, last, seats in bookings:\n        ans[first - 1] += seats\n        if last < n:\n            ans[last] -= seats\n    for i in range(1, n):\n        ans[i] += ans[i - 1]\n    return ans",
      code_cpp: "class Solution {\npublic:\n    vector<int> corpFlightBookings(vector<vector<int>>& bookings, int n) {\n        vector<int> ans(n, 0);\n        for (const auto& b : bookings) {\n            ans[b[0] - 1] += b[2];\n            if (b[1] < n) ans[b[1]] -= b[2];\n        }\n        for (int i = 1; i < n; ++i) ans[i] += ans[i - 1];\n        return ans;\n    }\n};",
      time_complexity: "O(B + N) — B bookings plus N prefix sweep",
      space_complexity: "O(1) — excluding output array"
    }
  },
  {
    id: 731,
    title: "My Calendar II",
    concept: "Greedy & Intervals",
    subtopic: "Merging intervals",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/my-calendar-ii/",
    description_summary: "Implement book(start, end) allowing double bookings while rejecting any event that causes a triple booking.",
    solution: {
      intuition: "Maintain two lists: `events` (all booked intervals) and `overlaps` (regions already double-booked). A new interval causes a triple booking iff it intersects ANY region in `overlaps`! Otherwise record its overlaps with existing `events`.",
      approach: "Dual interval lists (single + double-booked) verify triple-booking in O(N) per call.",
      code: "class MyCalendarTwo:\n    def __init__(self):\n        self.events = []\n        self.overlaps = []\n\n    def book(self, start: int, end: int) -> bool:\n        for os, oe in self.overlaps:\n            if start < oe and end > os:\n                return False\n        for es, ee in self.events:\n            if start < ee and end > es:\n                self.overlaps.append((max(start, es), min(end, ee)))\n        self.events.append((start, end))\n        return True",
      code_cpp: "class MyCalendarTwo {\n    vector<pair<int, int>> events;\n    vector<pair<int, int>> overlaps;\npublic:\n    MyCalendarTwo() {}\n\n    bool book(int start, int end) {\n        for (const auto& [os, oe] : overlaps) {\n            if (start < oe && end > os) return false;\n        }\n        for (const auto& [es, ee] : events) {\n            if (start < ee && end > es) {\n                overlaps.emplace_back(max(start, es), min(end, ee));\n            }\n        }\n        events.emplace_back(start, end);\n        return true;\n    }\n};",
      time_complexity: "O(N) per book call",
      space_complexity: "O(N) — stored events and overlaps"
    }
  },
  {
    id: 732,
    title: "My Calendar III",
    concept: "Greedy & Intervals",
    subtopic: "Merging intervals",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/my-calendar-iii/",
    description_summary: "After each book(startTime, endTime), return the maximum number of simultaneous overlapping events (k-booking).",
    solution: {
      intuition: "Sweep-line boundary counting: record +1 at startTime and -1 at endTime in a delta map. Sorting the active timestamps and sweeping cumulative active count finds the peak overlap.",
      approach: "Sweep-line event dictionary sorted on book().",
      code: "from collections import defaultdict\n\nclass MyCalendarThree:\n    def __init__(self):\n        self.diff = defaultdict(int)\n\n    def book(self, startTime: int, endTime: int) -> int:\n        self.diff[startTime] += 1\n        self.diff[endTime] -= 1\n        active = best = 0\n        for t in sorted(self.diff):\n            active += self.diff[t]\n            if active > best:\n                best = active\n        return best",
      code_cpp: "class MyCalendarThree {\n    map<int, int> diff;\npublic:\n    MyCalendarThree() {}\n\n    int book(int startTime, int endTime) {\n        ++diff[startTime];\n        --diff[endTime];\n        int active = 0, best = 0;\n        for (const auto& [t, delta] : diff) {\n            active += delta;\n            best = max(best, active);\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N log N) per book call (O(N) with sorted container)",
      space_complexity: "O(N) — boundary deltas"
    }
  },
  {
    id: 218,
    title: "The Skyline Problem",
    concept: "Greedy & Intervals",
    subtopic: "Merging intervals",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/the-skyline-problem/",
    description_summary: "Given buildings [left, right, height], return the key contour points of the combined skyline.",
    solution: {
      intuition: "Sweep critical x-coordinates left to right! Create start events (x, -height, right) and end events (x, 0, 0) sorted by (x, -height). Keep active buildings (-height, right) in a max-heap, lazily discarding expired buildings whose right <= x; emit a point whenever max height changes.",
      approach: "Event sweep + lazy-deletion max-heap in O(N log N).",
      code: "import heapq\n\ndef getSkyline(buildings):\n    events = []\n    for l, r, h in buildings:\n        events.append((l, -h, r))\n        events.append((r, 0, 0))\n    events.sort()\n    res = [[0, 0]]\n    heap = [(0, float('inf'))]  # (-height, right)\n    for x, neg_h, r in events:\n        while heap[0][1] <= x:\n            heapq.heappop(heap)\n        if neg_h:\n            heapq.heappush(heap, (neg_h, r))\n        cur_h = -heap[0][0]\n        if res[-1][1] != cur_h:\n            res.append([x, cur_h])\n    return res[1:]",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> getSkyline(vector<vector<int>>& buildings) {\n        vector<tuple<int, int, int>> events;\n        events.reserve(buildings.size() * 2);\n        for (const auto& b : buildings) {\n            events.emplace_back(b[0], -b[2], b[1]);\n            events.emplace_back(b[1], 0, 0);\n        }\n        sort(events.begin(), events.end());\n        vector<vector<int>> res;\n        priority_queue<pair<int, long long>> pq;\n        pq.emplace(0, LLONG_MAX);\n        int prevH = 0;\n        for (auto [x, negH, r] : events) {\n            while (pq.top().second <= x) pq.pop();\n            if (negH < 0) pq.emplace(-negH, r);\n            int curH = pq.top().first;\n            if (curH != prevH) {\n                res.push_back({x, curH});\n                prevH = curH;\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N log N) — sorting events and heap operations",
      space_complexity: "O(N) — events and max-heap"
    }
  },
  {
    id: 435,
    title: "Non-overlapping Intervals",
    concept: "Greedy & Intervals",
    subtopic: "Activity selection",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/non-overlapping-intervals/",
    description_summary: "Return the minimum number of intervals to remove so the remaining intervals are non-overlapping.",
    solution: {
      intuition: "Classic Activity Selection! Maximizing kept intervals minimizes removals. Always keep whichever interval FINISHES EARLIEST (smallest end) so you leave maximum room for future intervals—sort by end time ascending!",
      approach: "Sort by end ascending and greedily count/drop overlapping starts.",
      code: "def eraseOverlapIntervals(intervals):\n    intervals.sort(key=lambda x: x[1])\n    removals = 0\n    prev_end = float('-inf')\n    for s, e in intervals:\n        if s >= prev_end:\n            prev_end = e\n        else:\n            removals += 1\n    return removals",
      code_cpp: "class Solution {\npublic:\n    int eraseOverlapIntervals(vector<vector<int>>& intervals) {\n        sort(intervals.begin(), intervals.end(), [](const vector<int>& a, const vector<int>& b) {\n            return a[1] < b[1];\n        });\n        int removals = 0, prevEnd = INT_MIN;\n        for (const auto& iv : intervals) {\n            if (iv[0] >= prevEnd) prevEnd = iv[1];\n            else ++removals;\n        }\n        return removals;\n    }\n};",
      time_complexity: "O(N log N) — sorting by end time",
      space_complexity: "O(1) — auxiliary space"
    }
  },
  {
    id: 452,
    title: "Minimum Number of Arrows to Burst Balloons",
    concept: "Greedy & Intervals",
    subtopic: "Activity selection",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/",
    description_summary: "Find the minimum number of vertical arrows needed to pierce all horizontal balloon intervals [xstart, xend].",
    solution: {
      intuition: "Sort balloons by right edge xend. Shoot an arrow right at the first balloon's xend—that pierces every overlapping balloon whose xstart <= arrow_pos! Whenever a balloon starts past arrow_pos, fire a new arrow at its xend.",
      approach: "Sort by xend ascending and greedily place arrows at earliest unburst right edge.",
      code: "def findMinArrowShots(points):\n    points.sort(key=lambda p: p[1])\n    arrows = 1\n    arrow_x = points[0][1]\n    for s, e in points[1:]:\n        if s > arrow_x:\n            arrows += 1\n            arrow_x = e\n    return arrows",
      code_cpp: "class Solution {\npublic:\n    int findMinArrowShots(vector<vector<int>>& points) {\n        sort(points.begin(), points.end(), [](const vector<int>& a, const vector<int>& b) {\n            return a[1] < b[1];\n        });\n        int arrows = 1, arrowX = points[0][1];\n        for (size_t i = 1; i < points.size(); ++i) {\n            if (points[i][0] > arrowX) {\n                ++arrows;\n                arrowX = points[i][1];\n            }\n        }\n        return arrows;\n    }\n};",
      time_complexity: "O(N log N) — sorting",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 646,
    title: "Maximum Length of Pair Chain",
    concept: "Greedy & Intervals",
    subtopic: "Activity selection",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximum-length-of-pair-chain/",
    description_summary: "Form the longest chain of pairs where pair [c, d] can follow [a, b] iff b < c.",
    solution: {
      intuition: "Pairs can be picked in any order, making this pure Activity Selection! Sort by second coordinate (end) ascending and greedily pick every pair whose start > cur_end.",
      approach: "Greedy end-time sort solves in O(N log N) instead of O(N^2) LIS DP.",
      code: "def findLongestChain(pairs):\n    pairs.sort(key=lambda p: p[1])\n    cur_end = float('-inf')\n    chain = 0\n    for s, e in pairs:\n        if s > cur_end:\n            chain += 1\n            cur_end = e\n    return chain",
      code_cpp: "class Solution {\npublic:\n    int findLongestChain(vector<vector<int>>& pairs) {\n        sort(pairs.begin(), pairs.end(), [](const vector<int>& a, const vector<int>& b) {\n            return a[1] < b[1];\n        });\n        int curEnd = INT_MIN, chain = 0;\n        for (const auto& p : pairs) {\n            if (p[0] > curEnd) {\n                ++chain;\n                curEnd = p[1];\n            }\n        }\n        return chain;\n    }\n};",
      time_complexity: "O(N log N) — sorting",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1235,
    title: "Maximum Profit in Job Scheduling",
    concept: "Greedy & Intervals",
    subtopic: "Activity selection",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/maximum-profit-in-job-scheduling/",
    description_summary: "Choose a subset of non-overlapping weighted jobs [startTime, endTime, profit] to maximize total profit.",
    solution: {
      intuition: "Because jobs have arbitrary profits, greedy alone fails—combine sorting by endTime with DP! For job i, you either skip it (dp[i-1]) or take it plus the best DP result ending at or before startTime[i] (found via binary search on sorted endTimes).",
      approach: "Sort by endTime + binary-search DP (Weighted Interval Scheduling) in O(N log N).",
      code: "import bisect\n\ndef jobScheduling(startTime, endTime, profit):\n    jobs = sorted(zip(endTime, startTime, profit))\n    ends = [0]\n    dp = [0]\n    for e, s, p in jobs:\n        idx = bisect.bisect_right(ends, s) - 1\n        best_take = dp[idx] + p\n        if best_take > dp[-1]:\n            ends.append(e)\n            dp.append(best_take)\n    return dp[-1]",
      code_cpp: "class Solution {\npublic:\n    int jobScheduling(vector<int>& startTime, vector<int>& endTime, vector<int>& profit) {\n        int n = startTime.size();\n        vector<array<int, 3>> jobs(n);\n        for (int i = 0; i < n; ++i) jobs[i] = {endTime[i], startTime[i], profit[i]};\n        sort(jobs.begin(), jobs.end());\n        vector<int> ends = {0}, dp = {0};\n        for (const auto& job : jobs) {\n            int idx = upper_bound(ends.begin(), ends.end(), job[1]) - ends.begin() - 1;\n            int bestTake = dp[idx] + job[2];\n            if (bestTake > dp.back()) {\n                ends.push_back(job[0]);\n                dp.push_back(bestTake);\n            }\n        }\n        return dp.back();\n    }\n};",
      time_complexity: "O(N log N) — sorting plus binary search per job",
      space_complexity: "O(N) — sorted jobs and DP table"
    }
  },
  {
    id: 1353,
    title: "Maximum Number of Events That Can Be Attended",
    concept: "Greedy & Intervals",
    subtopic: "Activity selection",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended/",
    description_summary: "Each event spans [startDay, endDay] and you can attend at most 1 event per day; maximize total events attended.",
    solution: {
      intuition: "On any given day d, among all currently active events, always attend the one that EXPIRES SOONEST (smallest endDay) so you do not lose it! Use a min-heap of endDays, expiring stale events < d each morning.",
      approach: "Sort by startDay + min-heap of available endDays.",
      code: "import heapq\n\ndef maxEvents(events):\n    events.sort()\n    heap = []\n    i = attended = day = 0\n    n = len(events)\n    while i < n or heap:\n        if not heap:\n            day = events[i][0]\n        while i < n and events[i][0] <= day:\n            heapq.heappush(heap, events[i][1])\n            i += 1\n        while heap and heap[0] < day:\n            heapq.heappop(heap)\n        if heap:\n            heapq.heappop(heap)\n            attended += 1\n            day += 1\n    return attended",
      code_cpp: "class Solution {\npublic:\n    int maxEvents(vector<vector<int>>& events) {\n        sort(events.begin(), events.end());\n        priority_queue<int, vector<int>, greater<>> pq;\n        int i = 0, attended = 0, day = 0, n = events.size();\n        while (i < n || !pq.empty()) {\n            if (pq.empty()) day = events[i][0];\n            while (i < n && events[i][0] <= day) pq.push(events[i++][1]);\n            while (!pq.empty() && pq.top() < day) pq.pop();\n            if (!pq.empty()) {\n                pq.pop();\n                ++attended;\n                ++day;\n            }\n        }\n        return attended;\n    }\n};",
      time_complexity: "O(N log N) — sort plus heap ops",
      space_complexity: "O(N) — min-heap"
    }
  },
  {
    id: 1024,
    title: "Video Stitching",
    concept: "Greedy & Intervals",
    subtopic: "Activity selection",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/video-stitching/",
    description_summary: "Select the minimum number of video clips [start, end] to cover the entire interval [0, time], or -1.",
    solution: {
      intuition: "Identical to Jump Game II! For every start point s, record the furthest end point reachable from clips starting at s. Then greedily extend your current horizon using the furthest-reaching clip overlapping it.",
      approach: "Jump-Game reduction in O(N + time) time.",
      code: "def videoStitching(clips, time):\n    max_reach = [0] * (time + 1)\n    for s, e in clips:\n        if s <= time:\n            max_reach[s] = max(max_reach[s], min(e, time))\n    jumps = cur_end = farthest = 0\n    for i in range(time):\n        farthest = max(farthest, max_reach[i])\n        if i == cur_end:\n            if farthest <= i:\n                return -1\n            jumps += 1\n            cur_end = farthest\n    return jumps",
      code_cpp: "class Solution {\npublic:\n    int videoStitching(vector<vector<int>>& clips, int time) {\n        vector<int> maxReach(time + 1, 0);\n        for (const auto& c : clips) {\n            if (c[0] <= time) maxReach[c[0]] = max(maxReach[c[0]], min(c[1], time));\n        }\n        int jumps = 0, curEnd = 0, farthest = 0;\n        for (int i = 0; i < time; ++i) {\n            farthest = max(farthest, maxReach[i]);\n            if (i == curEnd) {\n                if (farthest <= i) return -1;\n                ++jumps;\n                curEnd = farthest;\n            }\n        }\n        return jumps;\n    }\n};",
      time_complexity: "O(N + T) — N clips, target T",
      space_complexity: "O(T) — max_reach array"
    }
  },
  {
    id: 1326,
    title: "Minimum Number of Taps to Open to Water a Garden",
    concept: "Greedy & Intervals",
    subtopic: "Activity selection",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/",
    description_summary: "Open the minimum number of taps (tap i waters [i - ranges[i], i + ranges[i]]) to cover [0, n], or -1.",
    solution: {
      intuition: "Convert each tap into interval [max(0, i - r), min(n, i + r)], store the furthest right reach from each left endpoint, and solve identically to Jump Game II!",
      approach: "Interval-to-Jump-Game reduction runs in O(N) time and O(N) space.",
      code: "def minTaps(n, ranges):\n    max_reach = [0] * (n + 1)\n    for i, r in enumerate(ranges):\n        left = max(0, i - r)\n        right = min(n, i + r)\n        max_reach[left] = max(max_reach[left], right)\n    taps = cur_end = farthest = 0\n    for i in range(n):\n        farthest = max(farthest, max_reach[i])\n        if i == cur_end:\n            if farthest <= i:\n                return -1\n            taps += 1\n            cur_end = farthest\n    return taps",
      code_cpp: "class Solution {\npublic:\n    int minTaps(int n, vector<int>& ranges) {\n        vector<int> maxReach(n + 1, 0);\n        for (int i = 0; i <= n; ++i) {\n            int left = max(0, i - ranges[i]);\n            int right = min(n, i + ranges[i]);\n            maxReach[left] = max(maxReach[left], right);\n        }\n        int taps = 0, curEnd = 0, farthest = 0;\n        for (int i = 0; i < n; ++i) {\n            farthest = max(farthest, maxReach[i]);\n            if (i == curEnd) {\n                if (farthest <= i) return -1;\n                ++taps;\n                curEnd = farthest;\n            }\n        }\n        return taps;\n    }\n};",
      time_complexity: "O(N) — two linear passes",
      space_complexity: "O(N) — max_reach array"
    }
  },
  {
    id: 757,
    title: "Set Intersection Size At Least Two",
    concept: "Greedy & Intervals",
    subtopic: "Activity selection",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/set-intersection-size-at-least-two/",
    description_summary: "Find the minimum size of a set S of integers such that every interval [start, end] contains at least 2 integers from S.",
    solution: {
      intuition: "Sort intervals by end ASCENDING, start DESCENDING. Track only the TWO largest points (p1 < p2) placed so far. If the current interval holds both (s <= p1), add 0; if it holds only p2 (s <= p2), greedily add `e` at its rightmost end; if neither, add `(e - 1, e)`!",
      approach: "Sort (end, -start) + greedy rightmost 2-point tracking in O(N log N).",
      code: "def intersectionSizeTwo(intervals):\n    intervals.sort(key=lambda iv: (iv[1], -iv[0]))\n    p1 = p2 = -1\n    ans = 0\n    for s, e in intervals:\n        if s <= p1:\n            continue\n        if s <= p2:\n            p1, p2 = p2, e\n            ans += 1\n        else:\n            p1, p2 = e - 1, e\n            ans += 2\n    return ans",
      code_cpp: "class Solution {\npublic:\n    int intersectionSizeTwo(vector<vector<int>>& intervals) {\n        sort(intervals.begin(), intervals.end(), [](const vector<int>& a, const vector<int>& b) {\n            return a[1] != b[1] ? a[1] < b[1] : a[0] > b[0];\n        });\n        int p1 = -1, p2 = -1, ans = 0;\n        for (const auto& iv : intervals) {\n            int s = iv[0], e = iv[1];\n            if (s <= p1) continue;\n            if (s <= p2) {\n                p1 = p2;\n                p2 = e;\n                ++ans;\n            } else {\n                p1 = e - 1;\n                p2 = e;\n                ans += 2;\n            }\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(N log N) — sorting",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 630,
    title: "Course Schedule III",
    concept: "Greedy & Intervals",
    subtopic: "Activity selection",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/course-schedule-iii/",
    description_summary: "Given courses [duration, lastDay], maximize the number of courses you can complete sequentially without missing any deadline.",
    solution: {
      intuition: "Sort courses by deadline `lastDay` ascending. Take every course, pushing its duration into a max-heap. Whenever total_time exceeds the current deadline, regret-swap by dropping the LONGEST duration course taken so far!",
      approach: "Deadline sort + regret-greedy max-heap in O(N log N).",
      code: "import heapq\n\ndef scheduleCourse(courses):\n    courses.sort(key=lambda c: c[1])\n    heap = []\n    time = 0\n    for dur, end in courses:\n        heapq.heappush(heap, -dur)\n        time += dur\n        if time > end:\n            time += heapq.heappop(heap)\n    return len(heap)",
      code_cpp: "class Solution {\npublic:\n    int scheduleCourse(vector<vector<int>>& courses) {\n        sort(courses.begin(), courses.end(), [](const vector<int>& a, const vector<int>& b) {\n            return a[1] < b[1];\n        });\n        priority_queue<int> pq;\n        int time = 0;\n        for (const auto& c : courses) {\n            pq.push(c[0]);\n            time += c[0];\n            if (time > c[1]) {\n                time -= pq.top();\n                pq.pop();\n            }\n        }\n        return (int)pq.size();\n    }\n};",
      time_complexity: "O(N log N) — sorting plus heap ops",
      space_complexity: "O(N) — max-heap"
    }
  },
  {
    id: 846,
    title: "Hand of Straights",
    concept: "Greedy & Intervals",
    subtopic: "Activity selection",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/hand-of-straights/",
    description_summary: "Determine if cards in hand can be rearranged into groups of groupSize consecutive integers.",
    solution: {
      intuition: "The smallest remaining card MUST start a consecutive straight of length groupSize! Sort unique card values and greedily subtract its count across the next groupSize consecutive numbers.",
      approach: "Counter + sorted keys greedy straight formation in O(N log N).",
      code: "from collections import Counter\n\ndef isNStraightHand(hand, groupSize):\n    if len(hand) % groupSize != 0:\n        return False\n    counts = Counter(hand)\n    for start in sorted(counts):\n        need = counts[start]\n        if need > 0:\n            for x in range(start, start + groupSize):\n                if counts[x] < need:\n                    return False\n                counts[x] -= need\n    return True",
      code_cpp: "class Solution {\npublic:\n    bool isNStraightHand(vector<int>& hand, int groupSize) {\n        if ((int)hand.size() % groupSize != 0) return false;\n        map<int, int> counts;\n        for (int card : hand) ++counts[card];\n        for (const auto& [start, need] : counts) {\n            if (need > 0) {\n                for (int x = start; x < start + groupSize; ++x) {\n                    if (counts[x] < need) return false;\n                    counts[x] -= need;\n                }\n            }\n        }\n        return true;\n    }\n};",
      time_complexity: "O(N log N) — sorting unique keys plus O(N) decrements",
      space_complexity: "O(N) — Counter"
    }
  }
);
