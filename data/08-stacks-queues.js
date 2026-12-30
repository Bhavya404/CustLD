window.DSA_PROBLEMS.push(
  {
    id: 496,
    title: "Next Greater Element I",
    concept: "Stacks & Queues",
    subtopic: "Monotonic stack",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/next-greater-element-i/",
    description_summary: "For each element in subset nums1, find the first greater element to its right in nums2, or -1 if none exists.",
    solution: {
      intuition: "Walk nums2 keeping a monotonically decreasing stack of unresolved numbers. Whenever a larger number arrives, it is the Next Greater Element for every smaller item sitting on top of the stack.",
      approach: "Precompute next-greater map for nums2 in O(N) with a monotonic stack, then answer nums1 in O(1) each.",
      code: "def nextGreaterElement(nums1, nums2):\n    nxt = {}\n    stack = []\n    for x in nums2:\n        while stack and stack[-1] < x:\n            nxt[stack.pop()] = x\n        stack.append(x)\n    return [nxt.get(x, -1) for x in nums1]",
      code_cpp: "vector<int> nextGreaterElement(vector<int>& nums1, vector<int>& nums2) {\n    unordered_map<int, int> nxt;\n    stack<int> st;\n    for (int x : nums2) {\n        while (!st.empty() && st.top() < x) {\n            nxt[st.top()] = x;\n            st.pop();\n        }\n        st.push(x);\n    }\n    vector<int> res;\n    res.reserve(nums1.size());\n    for (int x : nums1) {\n        res.push_back(nxt.count(x) ? nxt[x] : -1);\n    }\n    return res;\n}",
      time_complexity: "O(N + M) — each element pushed/popped at most once",
      space_complexity: "O(M) — stack and next-greater map"
    }
  },
  {
    id: 503,
    title: "Next Greater Element II",
    concept: "Stacks & Queues",
    subtopic: "Monotonic stack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/next-greater-element-ii/",
    description_summary: "Find the next greater number for every element in a circular integer array, or -1 if none exists.",
    solution: {
      intuition: "Simulate circular wrap-around by iterating through indices 0 to 2*N - 1 using (i % N). Only push indices onto the decreasing stack during the first lap (i < N) while letting the second lap resolve leftovers.",
      approach: "Double-pass modulo monotonic stack in O(N) time and O(N) space.",
      code: "def nextGreaterElements(nums):\n    n = len(nums)\n    res = [-1] * n\n    stack = []\n    for i in range(2 * n):\n        val = nums[i % n]\n        while stack and nums[stack[-1]] < val:\n            res[stack.pop()] = val\n        if i < n:\n            stack.append(i)\n    return res",
      code_cpp: "vector<int> nextGreaterElements(vector<int>& nums) {\n    int n = nums.size();\n    vector<int> res(n, -1);\n    stack<int> st;\n    for (int i = 0; i < 2 * n; ++i) {\n        int val = nums[i % n];\n        while (!st.empty() && nums[st.top()] < val) {\n            res[st.top()] = val;\n            st.pop();\n        }\n        if (i < n) st.push(i);\n    }\n    return res;\n}",
      time_complexity: "O(N) — 2N iterations with amortized O(1) stack ops",
      space_complexity: "O(N) — stack and output array"
    }
  },
  {
    id: 739,
    title: "Daily Temperatures",
    concept: "Stacks & Queues",
    subtopic: "Monotonic stack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/daily-temperatures/",
    description_summary: "For each day, return how many days you must wait until a warmer temperature, or 0 if never warmer.",
    solution: {
      intuition: "Keep a decreasing stack of day indices waiting for warmer weather. When a warmer day i arrives, pop all cooler days on top and record (i - prev_day).",
      approach: "Monotonic decreasing stack storing indices in O(N) time and O(N) space.",
      code: "def dailyTemperatures(temperatures):\n    ans = [0] * len(temperatures)\n    stack = []\n    for i, t in enumerate(temperatures):\n        while stack and temperatures[stack[-1]] < t:\n            prev = stack.pop()\n            ans[prev] = i - prev\n        stack.append(i)\n    return ans",
      code_cpp: "vector<int> dailyTemperatures(vector<int>& temperatures) {\n    int n = temperatures.size();\n    vector<int> ans(n, 0);\n    stack<int> st;\n    for (int i = 0; i < n; ++i) {\n        while (!st.empty() && temperatures[st.top()] < temperatures[i]) {\n            int prev = st.top();\n            st.pop();\n            ans[prev] = i - prev;\n        }\n        st.push(i);\n    }\n    return ans;\n}",
      time_complexity: "O(N) — each index pushed and popped once",
      space_complexity: "O(N) — stack"
    }
  },
  {
    id: 901,
    title: "Online Stock Span",
    concept: "Stacks & Queues",
    subtopic: "Monotonic stack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/online-stock-span/",
    description_summary: "Return the maximum number of consecutive days ending today for which the stock price was <= today's price.",
    solution: {
      intuition: "Compress history into a decreasing stack of (price, accumulated_span) pairs. When a higher or equal price arrives, swallow all smaller/equal bars behind it and sum their spans!",
      approach: "Monotonic decreasing stack compressing spans in O(1) amortized time per next() call.",
      code: "class StockSpanner:\n    def __init__(self):\n        self.stack = []  # (price, span)\n\n    def next(self, price: int) -> int:\n        span = 1\n        while self.stack and self.stack[-1][0] <= price:\n            span += self.stack.pop()[1]\n        self.stack.append((price, span))\n        return span",
      code_cpp: "class StockSpanner {\n    stack<pair<int, int>> st;\npublic:\n    StockSpanner() {}\n\n    int next(int price) {\n        int span = 1;\n        while (!st.empty() && st.top().first <= price) {\n            span += st.top().second;\n            st.pop();\n        }\n        st.emplace(price, span);\n        return span;\n    }\n};",
      time_complexity: "O(1) amortized per call",
      space_complexity: "O(N) — stack of active peaks"
    }
  },
  {
    id: 84,
    title: "Largest Rectangle in Histogram",
    concept: "Stacks & Queues",
    subtopic: "Monotonic stack",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/largest-rectangle-in-histogram/",
    description_summary: "Find the area of the largest rectangle that fits under a histogram of bar heights.",
    solution: {
      intuition: "Maintain a monotonically INCREASING stack of bar indices. The moment a shorter bar arrives, every taller bar popped from the stack has now hit BOTH its right boundary (current index) and left boundary (new stack top)!",
      approach: "Single-pass increasing monotonic stack with trailing 0 sentinel to flush all remaining bars.",
      code: "def largestRectangleArea(heights):\n    stack = []\n    best = 0\n    for i, h in enumerate(heights + [0]):\n        while stack and heights[stack[-1]] > h:\n            bar_h = heights[stack.pop()]\n            left = stack[-1] if stack else -1\n            width = i - left - 1\n            best = max(best, bar_h * width)\n        stack.append(i)\n    return best",
      code_cpp: "int largestRectangleArea(vector<int>& heights) {\n    int n = heights.size();\n    stack<int> st;\n    int best = 0;\n    for (int i = 0; i <= n; ++i) {\n        int h = (i == n) ? 0 : heights[i];\n        while (!st.empty() && heights[st.top()] > h) {\n            int barH = heights[st.top()];\n            st.pop();\n            int left = st.empty() ? -1 : st.top();\n            best = max(best, barH * (i - left - 1));\n        }\n        st.push(i);\n    }\n    return best;\n}",
      time_complexity: "O(N) — each bar pushed and popped once",
      space_complexity: "O(N) — monotonic stack"
    }
  },
  {
    id: 85,
    title: "Maximal Rectangle",
    concept: "Stacks & Queues",
    subtopic: "Monotonic stack",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/maximal-rectangle/",
    description_summary: "Given a binary matrix filled with '0' and '1', find the largest rectangle containing only '1's and return its area.",
    solution: {
      intuition: "Walk row by row building a rolling histogram of consecutive vertical '1' heights. Then every single row reduces straight to Largest Rectangle in Histogram (LC 84)!",
      approach: "Row-wise histogram height accumulation + monotonic stack per row in O(R * C) time.",
      code: "def maximalRectangle(matrix):\n    if not matrix:\n        return 0\n    cols = len(matrix[0])\n    heights = [0] * (cols + 1)\n    best = 0\n    for row in matrix:\n        for c in range(cols):\n            heights[c] = heights[c] + 1 if row[c] == '1' else 0\n        stack = []\n        for i, h in enumerate(heights):\n            while stack and heights[stack[-1]] > h:\n                bar_h = heights[stack.pop()]\n                left = stack[-1] if stack else -1\n                best = max(best, bar_h * (i - left - 1))\n            stack.append(i)\n    return best",
      code_cpp: "int maximalRectangle(vector<vector<char>>& matrix) {\n    if (matrix.empty()) return 0;\n    int cols = matrix[0].size();\n    vector<int> heights(cols + 1, 0);\n    int best = 0;\n    for (const auto& row : matrix) {\n        for (int c = 0; c < cols; ++c) {\n            heights[c] = (row[c] == '1') ? heights[c] + 1 : 0;\n        }\n        stack<int> st;\n        for (int i = 0; i <= cols; ++i) {\n            while (!st.empty() && heights[st.top()] > heights[i]) {\n                int barH = heights[st.top()];\n                st.pop();\n                int left = st.empty() ? -1 : st.top();\n                best = max(best, barH * (i - left - 1));\n            }\n            st.push(i);\n        }\n    }\n    return best;\n}",
      time_complexity: "O(R * C) — linear per matrix cell",
      space_complexity: "O(C) — heights array and stack"
    }
  },
  {
    id: 402,
    title: "Remove K Digits",
    concept: "Stacks & Queues",
    subtopic: "Monotonic stack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/remove-k-digits/",
    description_summary: "Remove k digits from numeric string num so the remaining number is the smallest possible integer.",
    solution: {
      intuition: "To shrink a number, eliminate larger digits sitting to the LEFT of smaller digits (most significant places matter most). Keep an increasing digit stack, popping larger tops while k > 0.",
      approach: "Greedy increasing monotonic stack + trim remaining k from tail and strip leading zeros.",
      code: "def removeKdigits(num, k):\n    stack = []\n    for d in num:\n        while k > 0 and stack and stack[-1] > d:\n            stack.pop()\n            k -= 1\n        stack.append(d)\n    if k > 0:\n        stack = stack[:-k]\n    res = ''.join(stack).lstrip('0')\n    return res or '0'",
      code_cpp: "string removeKdigits(string num, int k) {\n    string st;\n    for (char d : num) {\n        while (k > 0 && !st.empty() && st.back() > d) {\n            st.pop_back();\n            k--;\n        }\n        st.push_back(d);\n    }\n    while (k > 0 && !st.empty()) {\n        st.pop_back();\n        k--;\n    }\n    size_t start = st.find_first_not_of('0');\n    return start == string::npos ? \"0\" : st.substr(start);\n}",
      time_complexity: "O(N) — single linear scan",
      space_complexity: "O(N) — digit stack"
    }
  },
  {
    id: 316,
    title: "Remove Duplicate Letters",
    concept: "Stacks & Queues",
    subtopic: "Monotonic stack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/remove-duplicate-letters/",
    description_summary: "Remove duplicate letters so every letter appears once and the resulting string is lexicographically smallest among all valid subsequences.",
    solution: {
      intuition: "Maintain an increasing stack of unique characters. Before pushing a smaller character, pop any larger character on top ONLY IF we know that popped character appears again later in the string.",
      approach: "Monotonic stack + last-occurrence index + seen set in O(N) time.",
      code: "def removeDuplicateLetters(s):\n    last = {ch: i for i, ch in enumerate(s)}\n    stack = []\n    seen = set()\n    for i, ch in enumerate(s):\n        if ch in seen:\n            continue\n        while stack and stack[-1] > ch and last[stack[-1]] > i:\n            seen.remove(stack.pop())\n        stack.append(ch)\n        seen.add(ch)\n    return ''.join(stack)",
      code_cpp: "string removeDuplicateLetters(string s) {\n    int last[26] = {};\n    for (int i = 0; i < (int)s.size(); ++i) last[s[i] - 'a'] = i;\n    bool seen[26] = {};\n    string st;\n    for (int i = 0; i < (int)s.size(); ++i) {\n        char ch = s[i];\n        if (seen[ch - 'a']) continue;\n        while (!st.empty() && st.back() > ch && last[st.back() - 'a'] > i) {\n            seen[st.back() - 'a'] = false;\n            st.pop_back();\n        }\n        st.push_back(ch);\n        seen[ch - 'a'] = true;\n    }\n    return st;\n}",
      time_complexity: "O(N) — each character enters/leaves stack once",
      space_complexity: "O(1) — bounded by 26 lowercase letters"
    }
  },
  {
    id: 1475,
    title: "Final Prices With a Special Discount in a Shop",
    concept: "Stacks & Queues",
    subtopic: "Monotonic stack",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/",
    description_summary: "Subtract from prices[i] the first element prices[j] (j > i) with prices[j] <= prices[i].",
    solution: {
      intuition: "This is Next Smaller or Equal Element to the right. Use an increasing monotonic stack of indices; when a smaller/equal price arrives, apply the discount to popped items.",
      approach: "Increasing monotonic stack in O(N) time.",
      code: "def finalPrices(prices):\n    res = prices[:]\n    stack = []\n    for i, p in enumerate(prices):\n        while stack and prices[stack[-1]] >= p:\n            res[stack.pop()] -= p\n        stack.append(i)\n    return res",
      code_cpp: "vector<int> finalPrices(vector<int>& prices) {\n    vector<int> res = prices;\n    stack<int> st;\n    for (int i = 0; i < (int)prices.size(); ++i) {\n        while (!st.empty() && prices[st.top()] >= prices[i]) {\n            res[st.top()] -= prices[i];\n            st.pop();\n        }\n        st.push(i);\n    }\n    return res;\n}",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(N) — stack"
    }
  },
  {
    id: 907,
    title: "Sum of Subarray Minimums",
    concept: "Stacks & Queues",
    subtopic: "Monotonic stack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/sum-of-subarray-minimums/",
    description_summary: "Return the sum of min(b) over every contiguous subarray b of arr, modulo 10^9 + 7.",
    solution: {
      intuition: "Flip the perspective: instead of finding the min of each subarray, ask how many subarrays have arr[i] as their minimum! Find previous strictly smaller (>) and next smaller-or-equal (>=) bounds using a monotonic stack to avoid double-counting duplicates.",
      approach: "Contribution counting via monotonic increasing stack in O(N) time.",
      code: "def sumSubarrayMins(arr):\n    MOD = 10**9 + 7\n    stack = []\n    ans = 0\n    for i, x in enumerate(arr + [0]):\n        while stack and arr[stack[-1]] >= x:\n            mid = stack.pop()\n            left = stack[-1] if stack else -1\n            ans = (ans + arr[mid] * (mid - left) * (i - mid)) % MOD\n        stack.append(i)\n    return ans",
      code_cpp: "int sumSubarrayMins(vector<int>& arr) {\n    const long long MOD = 1000000007;\n    int n = arr.size();\n    stack<int> st;\n    long long ans = 0;\n    for (int i = 0; i <= n; ++i) {\n        int x = (i == n) ? 0 : arr[i];\n        while (!st.empty() && arr[st.top()] >= x) {\n            int mid = st.top();\n            st.pop();\n            int left = st.empty() ? -1 : st.top();\n            ans = (ans + 1LL * arr[mid] * (mid - left) % MOD * (i - mid)) % MOD;\n        }\n        st.push(i);\n    }\n    return ans;\n}",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(N) — stack"
    }
  },
  {
    id: 2104,
    title: "Sum of Subarray Ranges",
    concept: "Stacks & Queues",
    subtopic: "Monotonic stack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/sum-of-subarray-ranges/",
    description_summary: "Return the sum of (max - min) across all contiguous subarrays of nums.",
    solution: {
      intuition: "Sum of (max - min) = (Sum of subarray maximums) - (Sum of subarray minimums). Run the LC 907 monotonic-stack contribution trick once for minimums and once for maximums!",
      approach: "Two O(N) monotonic stack passes replace O(N^2) enumeration.",
      code: "def subArrayRanges(nums):\n    def sum_extrema(is_max):\n        stack = []\n        total = 0\n        sentinel = float('inf') if is_max else float('-inf')\n        arr = nums + [sentinel]\n        for i, x in enumerate(arr):\n            while stack and ((arr[stack[-1]] <= x) if is_max else (arr[stack[-1]] >= x)):\n                mid = stack.pop()\n                left = stack[-1] if stack else -1\n                total += arr[mid] * (mid - left) * (i - mid)\n            stack.append(i)\n        return total\n    return sum_extrema(True) - sum_extrema(False)",
      code_cpp: "long long subArrayRanges(vector<int>& nums) {\n    int n = nums.size();\n    auto sumExtrema = [&](bool isMax) {\n        stack<int> st;\n        long long total = 0;\n        for (int i = 0; i <= n; ++i) {\n            while (!st.empty() && (i == n || (isMax ? nums[st.top()] <= nums[i] : nums[st.top()] >= nums[i]))) {\n                int mid = st.top();\n                st.pop();\n                int left = st.empty() ? -1 : st.top();\n                total += 1LL * nums[mid] * (mid - left) * (i - mid);\n            }\n            st.push(i);\n        }\n        return total;\n    };\n    return sumExtrema(true) - sumExtrema(false);\n}",
      time_complexity: "O(N) — two linear monotonic stack passes",
      space_complexity: "O(N) — stack"
    }
  },
  {
    id: 735,
    title: "Asteroid Collision",
    concept: "Stacks & Queues",
    subtopic: "Monotonic stack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/asteroid-collision/",
    description_summary: "Simulate asteroids moving left (<0) or right (>0) where collisions destroy the smaller asteroid (or both if equal).",
    solution: {
      intuition: "A collision ONLY occurs when a right-moving asteroid on the stack meets a left-moving asteroid arriving now! Keep popping smaller right-movers until the incoming one explodes or survives.",
      approach: "Stack simulation checking stack[-1] > 0 and ast < 0.",
      code: "def asteroidCollision(asteroids):\n    stack = []\n    for a in asteroids:\n        alive = True\n        while alive and a < 0 and stack and stack[-1] > 0:\n            if stack[-1] < -a:\n                stack.pop()\n            elif stack[-1] == -a:\n                stack.pop()\n                alive = False\n            else:\n                alive = False\n        if alive:\n            stack.append(a)\n    return stack",
      code_cpp: "vector<int> asteroidCollision(vector<int>& asteroids) {\n    vector<int> st;\n    for (int a : asteroids) {\n        bool alive = true;\n        while (alive && a < 0 && !st.empty() && st.back() > 0) {\n            if (st.back() < -a) {\n                st.pop_back();\n            } else if (st.back() == -a) {\n                st.pop_back();\n                alive = false;\n            } else {\n                alive = false;\n            }\n        }\n        if (alive) st.push_back(a);\n    }\n    return st;\n}",
      time_complexity: "O(N) — each asteroid pushed/popped at most once",
      space_complexity: "O(N) — survivor stack"
    }
  },
  {
    id: 853,
    title: "Car Fleet",
    concept: "Stacks & Queues",
    subtopic: "Monotonic stack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/car-fleet/",
    description_summary: "Cars on a one-lane road catch up to slower cars ahead and form fleets; count how many fleets reach target.",
    solution: {
      intuition: "Sort cars from closest-to-target backward. Compute each car's solo arrival time. If a trailing car would arrive sooner or equal (t <= front_time), it merges into the front fleet; otherwise it starts a new slower fleet.",
      approach: "Sort by position descending + monotonic stack/max arrival time tracking.",
      code: "def carFleet(target, position, speed):\n    cars = sorted(zip(position, speed), reverse=True)\n    fleets = 0\n    slowest = 0.0\n    for pos, spd in cars:\n        t = (target - pos) / spd\n        if t > slowest:\n            fleets += 1\n            slowest = t\n    return fleets",
      code_cpp: "int carFleet(int target, vector<int>& position, vector<int>& speed) {\n    int n = position.size();\n    vector<pair<int, int>> cars(n);\n    for (int i = 0; i < n; ++i) cars[i] = {position[i], speed[i]};\n    sort(cars.rbegin(), cars.rend());\n    int fleets = 0;\n    double slowest = 0.0;\n    for (auto& [pos, spd] : cars) {\n        double t = (double)(target - pos) / spd;\n        if (t > slowest) {\n            fleets++;\n            slowest = t;\n        }\n    }\n    return fleets;\n}",
      time_complexity: "O(N log N) — sorting positions",
      space_complexity: "O(N) — sorted pairs"
    }
  },
  {
    id: 1776,
    title: "Car Fleet II",
    concept: "Stacks & Queues",
    subtopic: "Monotonic stack",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/car-fleet-ii/",
    description_summary: "Return the exact collision time for each car on a single-lane road (cars adopt the slower car's speed on collision), or -1 if never.",
    solution: {
      intuition: "Scan from rightmost car leftward keeping a stack of candidate ahead-cars. Pop any ahead-car that we can never catch (speed <= ours) OR that collides with an even earlier car BEFORE we would reach it!",
      approach: "Right-to-left monotonic stack filtering unreachable or already-merged leaders in O(N).",
      code: "def getCollisionTimes(cars):\n    n = len(cars)\n    ans = [-1.0] * n\n    stack = []\n    for i in range(n - 1, -1, -1):\n        p, s = cars[i]\n        while stack:\n            j = stack[-1]\n            pj, sj = cars[j]\n            if s <= sj:\n                stack.pop()\n                continue\n            t = (pj - p) / (s - sj)\n            if ans[j] > 0 and t >= ans[j]:\n                stack.pop()\n            else:\n                ans[i] = t\n                break\n        stack.append(i)\n    return ans",
      code_cpp: "vector<double> getCollisionTimes(vector<vector<int>>& cars) {\n    int n = cars.size();\n    vector<double> ans(n, -1.0);\n    stack<int> st;\n    for (int i = n - 1; i >= 0; --i) {\n        int p = cars[i][0], s = cars[i][1];\n        while (!st.empty()) {\n            int j = st.top();\n            int pj = cars[j][0], sj = cars[j][1];\n            if (s <= sj) {\n                st.pop();\n                continue;\n            }\n            double t = (double)(pj - p) / (s - sj);\n            if (ans[j] > 0 && t >= ans[j]) {\n                st.pop();\n            } else {\n                ans[i] = t;\n                break;\n            }\n        }\n        st.push(i);\n    }\n    return ans;\n}",
      time_complexity: "O(N) — each car pushed and popped at most once",
      space_complexity: "O(N) — index stack"
    }
  },
  {
    id: 456,
    title: "132 Pattern",
    concept: "Stacks & Queues",
    subtopic: "Monotonic stack",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/132-pattern/",
    description_summary: "Return true if there exist i < j < k such that nums[i] < nums[k] < nums[j].",
    solution: {
      intuition: "Walk right-to-left keeping a decreasing stack of candidate '3's and tracking the largest popped element as '2' (second). The moment nums[i] < second, we have found '1' < '2' < '3'!",
      approach: "Backward monotonic decreasing stack maximizes candidate '2' in O(N) time.",
      code: "def find132pattern(nums):\n    stack = []\n    second = float('-inf')\n    for x in reversed(nums):\n        if x < second:\n            return True\n        while stack and stack[-1] < x:\n            second = stack.pop()\n        stack.append(x)\n    return False",
      code_cpp: "bool find132pattern(vector<int>& nums) {\n    stack<int> st;\n    int second = INT_MIN;\n    for (int i = (int)nums.size() - 1; i >= 0; --i) {\n        int x = nums[i];\n        if (x < second) return true;\n        while (!st.empty() && st.top() < x) {\n            second = st.top();\n            st.pop();\n        }\n        st.push(x);\n    }\n    return false;\n}",
      time_complexity: "O(N) — single backward pass",
      space_complexity: "O(N) — stack"
    }
  },
  {
    id: 1944,
    title: "Number of Visible People in a Queue",
    concept: "Stacks & Queues",
    subtopic: "Monotonic stack",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/number-of-visible-people-in-a-queue/",
    description_summary: "For each person in a line of distinct heights, count how many people to their right they can see over shorter intermediate people.",
    solution: {
      intuition: "Walk right-to-left with a decreasing stack of visible heights. Person i sees every shorter person popped off the stack PLUS at most one taller/blocking person remaining on top of the stack.",
      approach: "Right-to-left decreasing monotonic stack in O(N) time.",
      code: "def canSeePersonsCount(heights):\n    n = len(heights)\n    ans = [0] * n\n    stack = []\n    for i in range(n - 1, -1, -1):\n        visible = 0\n        while stack and stack[-1] < heights[i]:\n            stack.pop()\n            visible += 1\n        if stack:\n            visible += 1\n        ans[i] = visible\n        stack.append(heights[i])\n    return ans",
      code_cpp: "vector<int> canSeePersonsCount(vector<int>& heights) {\n    int n = heights.size();\n    vector<int> ans(n, 0);\n    stack<int> st;\n    for (int i = n - 1; i >= 0; --i) {\n        int visible = 0;\n        while (!st.empty() && st.top() < heights[i]) {\n            st.pop();\n            visible++;\n        }\n        if (!st.empty()) visible++;\n        ans[i] = visible;\n        st.push(heights[i]);\n    }\n    return ans;\n}",
      time_complexity: "O(N) — each person pushed/popped once",
      space_complexity: "O(N) — stack"
    }
  },
  {
    id: 239,
    title: "Sliding Window Maximum",
    concept: "Stacks & Queues",
    subtopic: "Deque",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/sliding-window-maximum/",
    description_summary: "Return the maximum value inside every contiguous sliding window of size k.",
    solution: {
      intuition: "Keep a monotonically DECREASING deque of indices. Anyone older and smaller than the newcomer can never win again, so pop them from the back; pop the front index once it falls outside the k-window.",
      approach: "Monotonic deque maintains the window maximum at dq[0] in O(N) total time.",
      code: "from collections import deque\n\ndef maxSlidingWindow(nums, k):\n    dq = deque()\n    res = []\n    for i, x in enumerate(nums):\n        while dq and nums[dq[-1]] <= x:\n            dq.pop()\n        dq.append(i)\n        if dq[0] <= i - k:\n            dq.popleft()\n        if i >= k - 1:\n            res.append(nums[dq[0]])\n    return res",
      code_cpp: "vector<int> maxSlidingWindow(vector<int>& nums, int k) {\n    deque<int> dq;\n    vector<int> res;\n    for (int i = 0; i < (int)nums.size(); ++i) {\n        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();\n        dq.push_back(i);\n        if (dq.front() <= i - k) dq.pop_front();\n        if (i >= k - 1) res.push_back(nums[dq.front()]);\n    }\n    return res;\n}",
      time_complexity: "O(N) — each index enters and leaves deque once",
      space_complexity: "O(k) — deque holds at most k indices"
    }
  },
  {
    id: 862,
    title: "Shortest Subarray with Sum at Least K",
    concept: "Stacks & Queues",
    subtopic: "Deque",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/",
    description_summary: "Return the length of the shortest non-empty subarray with sum >= k (array may contain negative numbers), or -1.",
    solution: {
      intuition: "Negatives break plain sliding windows, so use prefix sums with an INCREASING deque! Pop from the front while pref[i] - pref[dq[0]] >= k (recording shorter lengths), and pop larger prefix sums from the back because an earlier, larger prefix is strictly worse.",
      approach: "Prefix sums + monotonic increasing deque in O(N) time.",
      code: "from collections import deque\n\ndef shortestSubarray(nums, k):\n    pref = [0]\n    for x in nums:\n        pref.append(pref[-1] + x)\n    dq = deque()\n    best = float('inf')\n    for i, p in enumerate(pref):\n        while dq and p - pref[dq[0]] >= k:\n            best = min(best, i - dq.popleft())\n        while dq and pref[dq[-1]] >= p:\n            dq.pop()\n        dq.append(i)\n    return -1 if best == float('inf') else best",
      code_cpp: "int shortestSubarray(vector<int>& nums, int k) {\n    int n = nums.size();\n    vector<long long> pref(n + 1, 0);\n    for (int i = 0; i < n; ++i) pref[i + 1] = pref[i] + nums[i];\n    deque<int> dq;\n    int best = n + 1;\n    for (int i = 0; i <= n; ++i) {\n        while (!dq.empty() && pref[i] - pref[dq.front()] >= k) {\n            best = min(best, i - dq.front());\n            dq.pop_front();\n        }\n        while (!dq.empty() && pref[dq.back()] >= pref[i]) dq.pop_back();\n        dq.push_back(i);\n    }\n    return best > n ? -1 : best;\n}",
      time_complexity: "O(N) — each prefix index enters/leaves deque once",
      space_complexity: "O(N) — prefix array and deque"
    }
  },
  {
    id: 1438,
    title: "Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit",
    concept: "Stacks & Queues",
    subtopic: "Deque",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/",
    description_summary: "Find the longest subarray whose (max - min) <= limit.",
    solution: {
      intuition: "Maintain TWO monotonic deques as the sliding window expands: a decreasing deque tracking the window's max at max_dq[0], and an increasing deque tracking min at min_dq[0]. Shrink left whenever max - min > limit.",
      approach: "Dual monotonic deques maintain rolling max and min in O(N) total time.",
      code: "from collections import deque\n\ndef longestSubarray(nums, limit):\n    max_dq, min_dq = deque(), deque()\n    left = 0\n    best = 0\n    for right, x in enumerate(nums):\n        while max_dq and max_dq[-1] < x:\n            max_dq.pop()\n        while min_dq and min_dq[-1] > x:\n            min_dq.pop()\n        max_dq.append(x)\n        min_dq.append(x)\n        while max_dq[0] - min_dq[0] > limit:\n            if max_dq[0] == nums[left]:\n                max_dq.popleft()\n            if min_dq[0] == nums[left]:\n                min_dq.popleft()\n            left += 1\n        best = max(best, right - left + 1)\n    return best",
      code_cpp: "int longestSubarray(vector<int>& nums, int limit) {\n    deque<int> maxDq, minDq;\n    int left = 0, best = 0;\n    for (int right = 0; right < (int)nums.size(); ++right) {\n        int x = nums[right];\n        while (!maxDq.empty() && maxDq.back() < x) maxDq.pop_back();\n        while (!minDq.empty() && minDq.back() > x) minDq.pop_back();\n        maxDq.push_back(x);\n        minDq.push_back(x);\n        while (maxDq.front() - minDq.front() > limit) {\n            if (maxDq.front() == nums[left]) maxDq.pop_front();\n            if (minDq.front() == nums[left]) minDq.pop_front();\n            left++;\n        }\n        best = max(best, right - left + 1);\n    }\n    return best;\n}",
      time_complexity: "O(N) — amortized O(1) per step",
      space_complexity: "O(N) — two deques"
    }
  },
  {
    id: 1696,
    title: "Jump Game VI",
    concept: "Stacks & Queues",
    subtopic: "Deque",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/jump-game-vi/",
    description_summary: "Jump forward by at most k steps per move from index 0 to n - 1 to maximize the sum of visited scores.",
    solution: {
      intuition: "dp[i] = nums[i] + max(dp[i-k .. i-1]). That recurrence is literally Sliding Window Maximum over the last k DP values! A decreasing monotonic deque gives the best prior score in O(1).",
      approach: "DP + decreasing monotonic deque optimizes O(N * k) to O(N).",
      code: "from collections import deque\n\ndef maxResult(nums, k):\n    n = len(nums)\n    dp = [0] * n\n    dp[0] = nums[0]\n    dq = deque([0])\n    for i in range(1, n):\n        while dq and dq[0] < i - k:\n            dq.popleft()\n        dp[i] = nums[i] + dp[dq[0]]\n        while dq and dp[dq[-1]] <= dp[i]:\n            dq.pop()\n        dq.append(i)\n    return dp[-1]",
      code_cpp: "int maxResult(vector<int>& nums, int k) {\n    int n = nums.size();\n    vector<int> dp(n);\n    dp[0] = nums[0];\n    deque<int> dq{0};\n    for (int i = 1; i < n; ++i) {\n        while (!dq.empty() && dq.front() < i - k) dq.pop_front();\n        dp[i] = nums[i] + dp[dq.front()];\n        while (!dq.empty() && dp[dq.back()] <= dp[i]) dq.pop_back();\n        dq.push_back(i);\n    }\n    return dp[n - 1];\n}",
      time_complexity: "O(N) — single pass with deque",
      space_complexity: "O(N) — DP array and deque"
    }
  },
  {
    id: 933,
    title: "Number of Recent Calls",
    concept: "Stacks & Queues",
    subtopic: "Deque",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/number-of-recent-calls/",
    description_summary: "Count requests that occurred within the inclusive time window [t - 3000, t] for strictly increasing timestamps t.",
    solution: {
      intuition: "Push each new timestamp onto a queue and discard timestamps from the front that are older than t - 3000.",
      approach: "FIFO queue sliding window of 3000ms.",
      code: "from collections import deque\n\nclass RecentCounter:\n    def __init__(self):\n        self.q = deque()\n\n    def ping(self, t: int) -> int:\n        self.q.append(t)\n        while self.q[0] < t - 3000:\n            self.q.popleft()\n        return len(self.q)",
      code_cpp: "class RecentCounter {\n    queue<int> q;\npublic:\n    RecentCounter() {}\n\n    int ping(int t) {\n        q.push(t);\n        while (q.front() < t - 3000) q.pop();\n        return q.size();\n    }\n};",
      time_complexity: "O(1) amortized per ping",
      space_complexity: "O(1) — bounded by 3000 timestamps"
    }
  },
  {
    id: 622,
    title: "Design Circular Queue",
    concept: "Stacks & Queues",
    subtopic: "Deque",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/design-circular-queue/",
    description_summary: "Implement a fixed-capacity FIFO circular queue using an array without built-in queue libraries.",
    solution: {
      intuition: "Store elements in a fixed array of size k, tracking front index and current size. Rear index is always (front + size - 1) % k, avoiding ambiguous head==tail empty/full states.",
      approach: "Ring buffer array with modular arithmetic.",
      code: "class MyCircularQueue:\n    def __init__(self, k: int):\n        self.buf = [0] * k\n        self.cap = k\n        self.head = 0\n        self.size = 0\n\n    def enQueue(self, value: int) -> bool:\n        if self.isFull():\n            return False\n        tail = (self.head + self.size) % self.cap\n        self.buf[tail] = value\n        self.size += 1\n        return True\n\n    def deQueue(self) -> bool:\n        if self.isEmpty():\n            return False\n        self.head = (self.head + 1) % self.cap\n        self.size -= 1\n        return True\n\n    def Front(self) -> int:\n        return -1 if self.isEmpty() else self.buf[self.head]\n\n    def Rear(self) -> int:\n        return -1 if self.isEmpty() else self.buf[(self.head + self.size - 1) % self.cap]\n\n    def isEmpty(self) -> bool:\n        return self.size == 0\n\n    def isFull(self) -> bool:\n        return self.size == self.cap",
      code_cpp: "class MyCircularQueue {\n    vector<int> buf;\n    int cap, head = 0, sz = 0;\npublic:\n    MyCircularQueue(int k) : buf(k), cap(k) {}\n\n    bool enQueue(int value) {\n        if (isFull()) return false;\n        buf[(head + sz) % cap] = value;\n        sz++;\n        return true;\n    }\n\n    bool deQueue() {\n        if (isEmpty()) return false;\n        head = (head + 1) % cap;\n        sz--;\n        return true;\n    }\n\n    int Front() { return isEmpty() ? -1 : buf[head]; }\n\n    int Rear() { return isEmpty() ? -1 : buf[(head + sz - 1) % cap]; }\n\n    bool isEmpty() { return sz == 0; }\n\n    bool isFull() { return sz == cap; }\n};",
      time_complexity: "O(1) for all operations",
      space_complexity: "O(k) — fixed ring buffer"
    }
  },
  {
    id: 641,
    title: "Design Circular Deque",
    concept: "Stacks & Queues",
    subtopic: "Deque",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/design-circular-deque/",
    description_summary: "Implement a fixed-capacity double-ended circular queue supporting O(1) insert/delete at both front and rear.",
    solution: {
      intuition: "Track front index and size on a k-element ring buffer. Inserting at front moves front backward modulo k: (head - 1) % k; inserting at rear writes to (head + size) % k.",
      approach: "Ring buffer with head pointer and size counter.",
      code: "class MyCircularDeque:\n    def __init__(self, k: int):\n        self.buf = [0] * k\n        self.cap = k\n        self.head = 0\n        self.size = 0\n\n    def insertFront(self, value: int) -> bool:\n        if self.isFull():\n            return False\n        self.head = (self.head - 1) % self.cap\n        self.buf[self.head] = value\n        self.size += 1\n        return True\n\n    def insertLast(self, value: int) -> bool:\n        if self.isFull():\n            return False\n        self.buf[(self.head + self.size) % self.cap] = value\n        self.size += 1\n        return True\n\n    def deleteFront(self) -> bool:\n        if self.isEmpty():\n            return False\n        self.head = (self.head + 1) % self.cap\n        self.size -= 1\n        return True\n\n    def deleteLast(self) -> bool:\n        if self.isEmpty():\n            return False\n        self.size -= 1\n        return True\n\n    def getFront(self) -> int:\n        return -1 if self.isEmpty() else self.buf[self.head]\n\n    def getRear(self) -> int:\n        return -1 if self.isEmpty() else self.buf[(self.head + self.size - 1) % self.cap]\n\n    def isEmpty(self) -> bool:\n        return self.size == 0\n\n    def isFull(self) -> bool:\n        return self.size == self.cap",
      code_cpp: "class MyCircularDeque {\n    vector<int> buf;\n    int cap, head = 0, sz = 0;\npublic:\n    MyCircularDeque(int k) : buf(k), cap(k) {}\n\n    bool insertFront(int value) {\n        if (isFull()) return false;\n        head = (head - 1 + cap) % cap;\n        buf[head] = value;\n        sz++;\n        return true;\n    }\n\n    bool insertLast(int value) {\n        if (isFull()) return false;\n        buf[(head + sz) % cap] = value;\n        sz++;\n        return true;\n    }\n\n    bool deleteFront() {\n        if (isEmpty()) return false;\n        head = (head + 1) % cap;\n        sz--;\n        return true;\n    }\n\n    bool deleteLast() {\n        if (isEmpty()) return false;\n        sz--;\n        return true;\n    }\n\n    int getFront() { return isEmpty() ? -1 : buf[head]; }\n\n    int getRear() { return isEmpty() ? -1 : buf[(head + sz - 1) % cap]; }\n\n    bool isEmpty() { return sz == 0; }\n\n    bool isFull() { return sz == cap; }\n};",
      time_complexity: "O(1) per operation",
      space_complexity: "O(k) — fixed array"
    }
  },
  {
    id: 950,
    title: "Reveal Cards In Increasing Order",
    concept: "Stacks & Queues",
    subtopic: "Deque",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/reveal-cards-in-increasing-order/",
    description_summary: "Order a deck so repeatedly revealing the top card and moving the next card to the bottom reveals cards in sorted order.",
    solution: {
      intuition: "Simulate the dealing rules using a deque of INDICES [0..n-1]! Each time an index is popped as 'revealed', place the next sorted card there, then rotate the next index to the back.",
      approach: "Sort deck + index-deque simulation in O(N log N).",
      code: "from collections import deque\n\ndef deckRevealedIncreasing(deck):\n    deck.sort()\n    idx_q = deque(range(len(deck)))\n    res = [0] * len(deck)\n    for card in deck:\n        res[idx_q.popleft()] = card\n        if idx_q:\n            idx_q.append(idx_q.popleft())\n    return res",
      code_cpp: "vector<int> deckRevealedIncreasing(vector<int>& deck) {\n    int n = deck.size();\n    sort(deck.begin(), deck.end());\n    deque<int> idxQ;\n    for (int i = 0; i < n; ++i) idxQ.push_back(i);\n    vector<int> res(n);\n    for (int card : deck) {\n        res[idxQ.front()] = card;\n        idxQ.pop_front();\n        if (!idxQ.empty()) {\n            idxQ.push_back(idxQ.front());\n            idxQ.pop_front();\n        }\n    }\n    return res;\n}",
      time_complexity: "O(N log N) — sorting dominates linear simulation",
      space_complexity: "O(N) — index deque and output"
    }
  },
  {
    id: 232,
    title: "Implement Queue using Stacks",
    concept: "Stacks & Queues",
    subtopic: "Deque",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/implement-queue-using-stacks/",
    description_summary: "Implement a FIFO queue using only two LIFO stacks with amortized O(1) operations.",
    solution: {
      intuition: "Use an input stack for pushes and an output stack for pops. Only pour input into output when output is empty—each element is transferred at most once, giving amortized O(1)!",
      approach: "Lazy two-stack transfer.",
      code: "class MyQueue:\n    def __init__(self):\n        self.inp = []\n        self.out = []\n\n    def push(self, x: int) -> None:\n        self.inp.append(x)\n\n    def _shift(self):\n        if not self.out:\n            while self.inp:\n                self.out.append(self.inp.pop())\n\n    def pop(self) -> int:\n        self._shift()\n        return self.out.pop()\n\n    def peek(self) -> int:\n        self._shift()\n        return self.out[-1]\n\n    def empty(self) -> bool:\n        return not self.inp and not self.out",
      code_cpp: "class MyQueue {\n    stack<int> inp, out;\n\n    void shift() {\n        if (out.empty()) {\n            while (!inp.empty()) {\n                out.push(inp.top());\n                inp.pop();\n            }\n        }\n    }\n\npublic:\n    MyQueue() {}\n\n    void push(int x) { inp.push(x); }\n\n    int pop() {\n        shift();\n        int val = out.top();\n        out.pop();\n        return val;\n    }\n\n    int peek() {\n        shift();\n        return out.top();\n    }\n\n    bool empty() { return inp.empty() && out.empty(); }\n};",
      time_complexity: "O(1) amortized per operation",
      space_complexity: "O(N) — two stacks"
    }
  },
  {
    id: 20,
    title: "Valid Parentheses",
    concept: "Stacks & Queues",
    subtopic: "Expression evaluation",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/valid-parentheses/",
    description_summary: "Check whether a string of '()[]{}' brackets is properly balanced and nested.",
    solution: {
      intuition: "Every closing bracket must match the MOST RECENT unmatched opening bracket—classic LIFO stack behavior. At the end, the stack must be empty.",
      approach: "Stack matching closing brackets against a lookup dictionary.",
      code: "def isValid(s):\n    pairs = {')': '(', ']': '[', '}': '{'}\n    stack = []\n    for ch in s:\n        if ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n        else:\n            stack.append(ch)\n    return not stack",
      code_cpp: "bool isValid(string s) {\n    stack<char> st;\n    for (char ch : s) {\n        if (ch == '(' || ch == '[' || ch == '{') {\n            st.push(ch);\n        } else {\n            if (st.empty()) return false;\n            char top = st.top();\n            st.pop();\n            if ((ch == ')' && top != '(') ||\n                (ch == ']' && top != '[') ||\n                (ch == '}' && top != '{')) {\n                return false;\n            }\n        }\n    }\n    return st.empty();\n}",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(N) — stack"
    }
  },
  {
    id: 155,
    title: "Min Stack",
    concept: "Stacks & Queues",
    subtopic: "Expression evaluation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/min-stack/",
    description_summary: "Design a stack supporting push, pop, top, and getMin in O(1) time.",
    solution: {
      intuition: "Store (value, current_min_so_far) on each stack frame so popping automatically restores the exact previous minimum without searching.",
      approach: "Tuple stack frames (val, min_up_to_here) guarantee O(1) for every method.",
      code: "class MinStack:\n    def __init__(self):\n        self.stack = []\n\n    def push(self, val: int) -> None:\n        cur_min = val if not self.stack else min(val, self.stack[-1][1])\n        self.stack.append((val, cur_min))\n\n    def pop(self) -> None:\n        self.stack.pop()\n\n    def top(self) -> int:\n        return self.stack[-1][0]\n\n    def getMin(self) -> int:\n        return self.stack[-1][1]",
      code_cpp: "class MinStack {\n    stack<pair<int, int>> st;\npublic:\n    MinStack() {}\n\n    void push(int val) {\n        int curMin = st.empty() ? val : min(val, st.top().second);\n        st.emplace(val, curMin);\n    }\n\n    void pop() { st.pop(); }\n\n    int top() { return st.top().first; }\n\n    int getMin() { return st.top().second; }\n};",
      time_complexity: "O(1) for all operations",
      space_complexity: "O(N) — stack of pairs"
    }
  },
  {
    id: 225,
    title: "Implement Stack using Queues",
    concept: "Stacks & Queues",
    subtopic: "Expression evaluation",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/implement-stack-using-queues/",
    description_summary: "Implement a LIFO stack using only standard FIFO queue operations.",
    solution: {
      intuition: "Using a single queue: after pushing x to the back, rotate the previous (len - 1) items from front to back so x sits right at the front ready for O(1) pop and top!",
      approach: "Single queue with push-time rotation.",
      code: "from collections import deque\n\nclass MyStack:\n    def __init__(self):\n        self.q = deque()\n\n    def push(self, x: int) -> None:\n        self.q.append(x)\n        for _ in range(len(self.q) - 1):\n            self.q.append(self.q.popleft())\n\n    def pop(self) -> int:\n        return self.q.popleft()\n\n    def top(self) -> int:\n        return self.q[0]\n\n    def empty(self) -> bool:\n        return not self.q",
      code_cpp: "class MyStack {\n    queue<int> q;\npublic:\n    MyStack() {}\n\n    void push(int x) {\n        q.push(x);\n        for (int i = 0; i < (int)q.size() - 1; ++i) {\n            q.push(q.front());\n            q.pop();\n        }\n    }\n\n    int pop() {\n        int val = q.front();\n        q.pop();\n        return val;\n    }\n\n    int top() { return q.front(); }\n\n    bool empty() { return q.empty(); }\n};",
      time_complexity: "O(N) push, O(1) pop/top",
      space_complexity: "O(N) — single queue"
    }
  },
  {
    id: 150,
    title: "Evaluate Reverse Polish Notation",
    concept: "Stacks & Queues",
    subtopic: "Expression evaluation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
    description_summary: "Evaluate an arithmetic expression in postfix (Reverse Polish) notation with integer division truncating toward zero.",
    solution: {
      intuition: "Push numbers onto a stack; whenever an operator arrives, pop the right operand then left operand, apply the operation (using int(a / b) in Python for truncation toward zero), and push the result back.",
      approach: "Linear postfix stack evaluator.",
      code: "def evalRPN(tokens):\n    stack = []\n    for t in tokens:\n        if t in ('+', '-', '*', '/'):\n            b = stack.pop()\n            a = stack.pop()\n            if t == '+': stack.append(a + b)\n            elif t == '-': stack.append(a - b)\n            elif t == '*': stack.append(a * b)\n            else: stack.append(int(a / b))\n        else:\n            stack.append(int(t))\n    return stack[0]",
      code_cpp: "int evalRPN(vector<string>& tokens) {\n    stack<long long> st;\n    for (const string& t : tokens) {\n        if (t == \"+\" || t == \"-\" || t == \"*\" || t == \"/\") {\n            long long b = st.top(); st.pop();\n            long long a = st.top(); st.pop();\n            if (t == \"+\") st.push(a + b);\n            else if (t == \"-\") st.push(a - b);\n            else if (t == \"*\") st.push(a * b);\n            else st.push(a / b);\n        } else {\n            st.push(stoll(t));\n        }\n    }\n    return st.top();\n}",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(N) — operand stack"
    }
  },
  {
    id: 224,
    title: "Basic Calculator",
    concept: "Stacks & Queues",
    subtopic: "Expression evaluation",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/basic-calculator/",
    description_summary: "Evaluate a valid mathematical expression string containing '+', '-', '(', ')', digits, and spaces.",
    solution: {
      intuition: "Every expression is just a running sum with signs. On '(', push the current (running_sum, sign) onto a stack and reset for the inner subexpression; on ')', finish the inner sum, multiply by the saved sign, and add to the saved sum!",
      approach: "Single-pass sign-and-parenthesis stack evaluator in O(N).",
      code: "def calculate(s):\n    stack = []\n    res = num = 0\n    sign = 1\n    for ch in s:\n        if ch.isdigit():\n            num = num * 10 + int(ch)\n        elif ch in ('+', '-'):\n            res += sign * num\n            num = 0\n            sign = 1 if ch == '+' else -1\n        elif ch == '(':\n            stack.append((res, sign))\n            res, sign = 0, 1\n        elif ch == ')':\n            res += sign * num\n            num = 0\n            prev_res, prev_sign = stack.pop()\n            res = prev_res + prev_sign * res\n    return res + sign * num",
      code_cpp: "int calculate(string s) {\n    stack<pair<long long, int>> st;\n    long long res = 0, num = 0;\n    int sign = 1;\n    for (char ch : s) {\n        if (isdigit(ch)) {\n            num = num * 10 + (ch - '0');\n        } else if (ch == '+' || ch == '-') {\n            res += sign * num;\n            num = 0;\n            sign = (ch == '+') ? 1 : -1;\n        } else if (ch == '(') {\n            st.emplace(res, sign);\n            res = 0;\n            sign = 1;\n        } else if (ch == ')') {\n            res += sign * num;\n            num = 0;\n            auto [prevRes, prevSign] = st.top();\n            st.pop();\n            res = prevRes + prevSign * res;\n        }\n    }\n    return res + sign * num;\n}",
      time_complexity: "O(N) — single linear scan",
      space_complexity: "O(N) — parenthesis nesting depth"
    }
  },
  {
    id: 227,
    title: "Basic Calculator II",
    concept: "Stacks & Queues",
    subtopic: "Expression evaluation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/basic-calculator-ii/",
    description_summary: "Evaluate an arithmetic expression string with '+', '-', '*', '/' (truncating toward zero) and no parentheses.",
    solution: {
      intuition: "Addition and subtraction wait on a stack as signed terms (+num, -num), while multiplication and division immediately combine the top stack term with the current number to honor precedence.",
      approach: "Operator-precedence stack (or O(1) space last_term accumulator).",
      code: "def calculate(s):\n    stack = []\n    num = 0\n    op = '+'\n    for i, ch in enumerate(s):\n        if ch.isdigit():\n            num = num * 10 + int(ch)\n        if (not ch.isdigit() and ch != ' ') or i == len(s) - 1:\n            if op == '+': stack.append(num)\n            elif op == '-': stack.append(-num)\n            elif op == '*': stack.append(stack.pop() * num)\n            elif op == '/': stack.append(int(stack.pop() / num))\n            op = ch\n            num = 0\n    return sum(stack)",
      code_cpp: "int calculate(string s) {\n    stack<long long> st;\n    long long num = 0;\n    char op = '+';\n    for (int i = 0; i < (int)s.size(); ++i) {\n        char ch = s[i];\n        if (isdigit(ch)) num = num * 10 + (ch - '0');\n        if ((!isdigit(ch) && ch != ' ') || i == (int)s.size() - 1) {\n            if (op == '+') st.push(num);\n            else if (op == '-') st.push(-num);\n            else if (op == '*') { long long top = st.top(); st.pop(); st.push(top * num); }\n            else if (op == '/') { long long top = st.top(); st.pop(); st.push(top / num); }\n            op = ch;\n            num = 0;\n        }\n    }\n    long long sum = 0;\n    while (!st.empty()) { sum += st.top(); st.pop(); }\n    return sum;\n}",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(N) — stack of additive terms"
    }
  },
  {
    id: 394,
    title: "Decode String",
    concept: "Stacks & Queues",
    subtopic: "Expression evaluation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/decode-string/",
    description_summary: "Decode a k[encoded_string] expression where encoded blocks may be arbitrarily nested.",
    solution: {
      intuition: "Whenever you hit '[', save your outer (current_string, repeat_count) onto a stack and start building the inner string fresh. When ']' closes, pop the outer frame and append inner * k to it.",
      approach: "Iterative stack of (prev_str, k) pairs handles arbitrary nesting cleanly.",
      code: "def decodeString(s):\n    stack = []\n    cur_str = \"\"\n    num = 0\n    for ch in s:\n        if ch.isdigit():\n            num = num * 10 + int(ch)\n        elif ch == '[':\n            stack.append((cur_str, num))\n            cur_str, num = \"\", 0\n        elif ch == ']':\n            prev_str, k = stack.pop()\n            cur_str = prev_str + cur_str * k\n        else:\n            cur_str += ch\n    return cur_str",
      code_cpp: "string decodeString(string s) {\n    stack<pair<string, int>> st;\n    string curStr;\n    int num = 0;\n    for (char ch : s) {\n        if (isdigit(ch)) {\n            num = num * 10 + (ch - '0');\n        } else if (ch == '[') {\n            st.emplace(move(curStr), num);\n            curStr.clear();\n            num = 0;\n        } else if (ch == ']') {\n            auto [prevStr, k] = move(st.top());\n            st.pop();\n            while (k--) prevStr += curStr;\n            curStr = move(prevStr);\n        } else {\n            curStr += ch;\n        }\n    }\n    return curStr;\n}",
      time_complexity: "O(M) — M is decoded output length",
      space_complexity: "O(M) — stack and output strings"
    }
  },
  {
    id: 71,
    title: "Simplify Path",
    concept: "Stacks & Queues",
    subtopic: "Expression evaluation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/simplify-path/",
    description_summary: "Convert a Unix-style absolute file path into its canonical simplified path.",
    solution: {
      intuition: "Split the path by '/'. Ignore empty tokens and '.'; pop from a directory stack on '..' (if non-empty); push valid directory names.",
      approach: "Stack over '/'-delimited path segments in O(N).",
      code: "def simplifyPath(path):\n    stack = []\n    for part in path.split('/'):\n        if not part or part == '.':\n            continue\n        if part == '..':\n            if stack:\n                stack.pop()\n        else:\n            stack.append(part)\n    return '/' + '/'.join(stack)",
      code_cpp: "string simplifyPath(string path) {\n    vector<string> st;\n    stringstream ss(path);\n    string part;\n    while (getline(ss, part, '/')) {\n        if (part.empty() || part == \".\") continue;\n        if (part == \"..\") {\n            if (!st.empty()) st.pop_back();\n        } else {\n            st.push_back(part);\n        }\n    }\n    string res;\n    for (const string& dir : st) res += \"/\" + dir;\n    return res.empty() ? \"/\" : res;\n}",
      time_complexity: "O(N) — linear in path length",
      space_complexity: "O(N) — directory stack"
    }
  },
  {
    id: 921,
    title: "Minimum Add to Make Parentheses Valid",
    concept: "Stacks & Queues",
    subtopic: "Expression evaluation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/",
    description_summary: "Return the minimum number of parentheses insertions needed to make string s valid.",
    solution: {
      intuition: "Count open '(' waiting to be closed. Each ')' cancels one open '('; if none are open, that ')' needs a matching '(' inserted immediately. Remaining open '(' at the end each need a ')'.",
      approach: "Constant-space balance tracking replaces an explicit stack.",
      code: "def minAddToMakeValid(s):\n    open_needed = 0\n    close_needed = 0\n    for ch in s:\n        if ch == '(':\n            close_needed += 1\n        elif close_needed > 0:\n            close_needed -= 1\n        else:\n            open_needed += 1\n    return open_needed + close_needed",
      code_cpp: "int minAddToMakeValid(string s) {\n    int openNeeded = 0, closeNeeded = 0;\n    for (char ch : s) {\n        if (ch == '(') {\n            closeNeeded++;\n        } else if (closeNeeded > 0) {\n            closeNeeded--;\n        } else {\n            openNeeded++;\n        }\n    }\n    return openNeeded + closeNeeded;\n}",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant counters"
    }
  },
  {
    id: 1249,
    title: "Minimum Remove to Make Valid Parentheses",
    concept: "Stacks & Queues",
    subtopic: "Expression evaluation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/",
    description_summary: "Remove the minimum number of '(' or ')' characters so the remaining string has valid balanced parentheses.",
    solution: {
      intuition: "Push indices of '(' onto a stack. When ')' sees an empty stack, mark it for deletion; when '(' remains unclosed on the stack at the end, mark those indices for deletion too.",
      approach: "Index stack identifies exact invalid parentheses to strip in O(N).",
      code: "def minRemoveToMakeValid(s):\n    chars = list(s)\n    stack = []\n    for i, ch in enumerate(chars):\n        if ch == '(':\n            stack.append(i)\n        elif ch == ')':\n            if stack:\n                stack.pop()\n            else:\n                chars[i] = ''\n    for i in stack:\n        chars[i] = ''\n    return ''.join(chars)",
      code_cpp: "string minRemoveToMakeValid(string s) {\n    stack<int> st;\n    for (int i = 0; i < (int)s.size(); ++i) {\n        if (s[i] == '(') {\n            st.push(i);\n        } else if (s[i] == ')') {\n            if (!st.empty()) st.pop();\n            else s[i] = '*';\n        }\n    }\n    while (!st.empty()) {\n        s[st.top()] = '*';\n        st.pop();\n    }\n    string res;\n    res.reserve(s.size());\n    for (char ch : s) {\n        if (ch != '*') res.push_back(ch);\n    }\n    return res;\n}",
      time_complexity: "O(N) — two linear passes",
      space_complexity: "O(N) — char list and index stack"
    }
  }
);
