window.DSA_PROBLEMS.push(
  {
    id: 643,
    title: "Maximum Average Subarray I",
    concept: "Sliding Window",
    subtopic: "Fixed windows",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/maximum-average-subarray-i/",
    description_summary: "Find a contiguous subarray of length k that has the maximum average value and return that average.",
    solution: {
      intuition: "Since k is fixed, maximizing the average equals maximizing the sum. Slide a k-sized frame one step at a time by adding the incoming right element and subtracting the outgoing left element.",
      approach: "Re-summing k elements per position takes O(N*k). A fixed sliding window maintains the rolling sum in O(N) time and O(1) space.",
      code: "def findMaxAverage(nums, k):\n    win = sum(nums[:k])\n    best = win\n    for i in range(k, len(nums)):\n        win += nums[i] - nums[i - k]\n        if win > best:\n            best = win\n    return best / k",
      code_cpp: "class Solution {\npublic:\n    double findMaxAverage(vector<int>& nums, int k) {\n        long long win = 0;\n        for (int i = 0; i < k; ++i) {\n            win += nums[i];\n        }\n        long long best = win;\n        for (int i = k; i < (int)nums.size(); ++i) {\n            win += nums[i] - nums[i - k];\n            best = max(best, win);\n        }\n        return (double)best / k;\n    }\n};",
      time_complexity: "O(N) — single linear scan",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1343,
    title: "Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold",
    concept: "Sliding Window",
    subtopic: "Fixed windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/",
    description_summary: "Count contiguous subarrays of size k whose average is at least threshold.",
    solution: {
      intuition: "Avoid floating-point division: average >= threshold is algebraically identical to window_sum >= k * threshold. Slide a fixed window of size k and count hits.",
      approach: "Fixed-size sliding window sum compared against integer target (k * threshold).",
      code: "def numOfSubarrays(arr, k, threshold):\n    target = k * threshold\n    win = sum(arr[:k])\n    count = 1 if win >= target else 0\n    for i in range(k, len(arr)):\n        win += arr[i] - arr[i - k]\n        if win >= target:\n            count += 1\n    return count",
      code_cpp: "class Solution {\npublic:\n    int numOfSubarrays(vector<int>& arr, int k, int threshold) {\n        long long target = (long long)k * threshold;\n        long long win = 0;\n        for (int i = 0; i < k; ++i) {\n            win += arr[i];\n        }\n        int count = (win >= target) ? 1 : 0;\n        for (int i = k; i < (int)arr.size(); ++i) {\n            win += arr[i] - arr[i - k];\n            if (win >= target) {\n                ++count;\n            }\n        }\n        return count;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1456,
    title: "Maximum Number of Vowels in a Substring of Given Length",
    concept: "Sliding Window",
    subtopic: "Fixed windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/",
    description_summary: "Return the maximum number of vowel letters in any substring of s with length k.",
    solution: {
      intuition: "Maintain a rolling count of vowels inside a k-character frame; add 1 when a vowel enters on the right and subtract 1 when a vowel leaves on the left.",
      approach: "Fixed sliding window with O(1) vowel set membership checks.",
      code: "def maxVowels(s, k):\n    vowels = set('aeiou')\n    cur = sum(1 for ch in s[:k] if ch in vowels)\n    best = cur\n    for i in range(k, len(s)):\n        cur += (s[i] in vowels) - (s[i - k] in vowels)\n        if cur > best:\n            best = cur\n    return best",
      code_cpp: "class Solution {\npublic:\n    int maxVowels(string s, int k) {\n        auto isVowel = [](char ch) {\n            return ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u';\n        };\n        int cur = 0;\n        for (int i = 0; i < k; ++i) {\n            cur += isVowel(s[i]);\n        }\n        int best = cur;\n        for (int i = k; i < (int)s.size(); ++i) {\n            cur += isVowel(s[i]) - isVowel(s[i - k]);\n            best = max(best, cur);\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — fixed 5-vowel set"
    }
  },
  {
    id: 1423,
    title: "Maximum Points You Can Obtain from Cards",
    concept: "Sliding Window",
    subtopic: "Fixed windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/",
    description_summary: "Pick exactly k cards from either the beginning or end of cardPoints to maximize total score.",
    solution: {
      intuition: "Picking k cards from the two ends always leaves a contiguous block of (n - k) unpicked cards in the middle! Minimizing that middle window sum maximizes your score.",
      approach: "Invert the problem to finding the minimum-sum fixed window of size (n - k).",
      code: "def maxScore(cardPoints, k):\n    n = len(cardPoints)\n    m = n - k\n    total = sum(cardPoints)\n    if m == 0:\n        return total\n    win = sum(cardPoints[:m])\n    min_win = win\n    for i in range(m, n):\n        win += cardPoints[i] - cardPoints[i - m]\n        if win < min_win:\n            min_win = win\n    return total - min_win",
      code_cpp: "class Solution {\npublic:\n    int maxScore(vector<int>& cardPoints, int k) {\n        int n = (int)cardPoints.size();\n        int m = n - k;\n        int total = accumulate(cardPoints.begin(), cardPoints.end(), 0);\n        if (m == 0) {\n            return total;\n        }\n        int win = 0;\n        for (int i = 0; i < m; ++i) {\n            win += cardPoints[i];\n        }\n        int minWin = win;\n        for (int i = m; i < n; ++i) {\n            win += cardPoints[i] - cardPoints[i - m];\n            minWin = min(minWin, win);\n        }\n        return total - minWin;\n    }\n};",
      time_complexity: "O(N) — single linear sweep",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 2090,
    title: "K Radius Subarray Averages",
    concept: "Sliding Window",
    subtopic: "Fixed windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/k-radius-subarray-averages/",
    description_summary: "For each index i, compute the integer average of the subarray [i - k, i + k], or -1 if fewer than k elements exist on either side.",
    solution: {
      intuition: "Every valid center i has the exact same fixed window width of (2k + 1). Slide that fixed window across the array and place win_sum // (2k + 1) at the center index.",
      approach: "Fixed window of size 2k + 1 fills valid center indices in O(N) time.",
      code: "def getAverages(nums, k):\n    n = len(nums)\n    res = [-1] * n\n    w = 2 * k + 1\n    if n < w:\n        return res\n    win = sum(nums[:w])\n    res[k] = win // w\n    for i in range(w, n):\n        win += nums[i] - nums[i - w]\n        res[i - k] = win // w\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> getAverages(vector<int>& nums, int k) {\n        int n = (int)nums.size();\n        vector<int> res(n, -1);\n        int w = 2 * k + 1;\n        if (n < w) {\n            return res;\n        }\n        long long win = 0;\n        for (int i = 0; i < w; ++i) {\n            win += nums[i];\n        }\n        res[k] = (int)(win / w);\n        for (int i = w; i < n; ++i) {\n            win += nums[i] - nums[i - w];\n            res[i - k] = (int)(win / w);\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — excluding output array"
    }
  },
  {
    id: 2461,
    title: "Maximum Sum of Distinct Subarrays With Length K",
    concept: "Sliding Window",
    subtopic: "Fixed windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/",
    description_summary: "Find the maximum subarray sum among all subarrays of length k whose elements are all distinct.",
    solution: {
      intuition: "Slide a fixed k-element frame while tracking element frequencies in a hash map. Whenever len(freq) == k, all k items inside the window are guaranteed unique.",
      approach: "Fixed sliding window paired with a frequency dictionary deleting zero-count keys.",
      code: "from collections import defaultdict\n\ndef maximumSubarraySum(nums, k):\n    freq = defaultdict(int)\n    win_sum = 0\n    best = 0\n    for i, x in enumerate(nums):\n        freq[x] += 1\n        win_sum += x\n        if i >= k:\n            out = nums[i - k]\n            win_sum -= out\n            freq[out] -= 1\n            if freq[out] == 0:\n                del freq[out]\n        if i >= k - 1 and len(freq) == k:\n            best = max(best, win_sum)\n    return best",
      code_cpp: "class Solution {\npublic:\n    long long maximumSubarraySum(vector<int>& nums, int k) {\n        unordered_map<int, int> freq;\n        long long winSum = 0, best = 0;\n        for (int i = 0; i < (int)nums.size(); ++i) {\n            int x = nums[i];\n            freq[x]++;\n            winSum += x;\n            if (i >= k) {\n                int out = nums[i - k];\n                winSum -= out;\n                if (--freq[out] == 0) {\n                    freq.erase(out);\n                }\n            }\n            if (i >= k - 1 && (int)freq.size() == k) {\n                best = max(best, winSum);\n            }\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(k) — frequency map holds at most k distinct values"
    }
  },
  {
    id: 1052,
    title: "Grumpy Bookstore Owner",
    concept: "Sliding Window",
    subtopic: "Fixed windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/grumpy-bookstore-owner/",
    description_summary: "Maximize satisfied customers when the bookstore owner can suppress their grumpiness for one contiguous window of length minutes.",
    solution: {
      intuition: "All customers arriving during non-grumpy minutes are ALREADY satisfied regardless of where you place the technique. So just maximize the EXTRA customers rescued inside a fixed window of size minutes.",
      approach: "Sum baseline satisfied customers, then slide a fixed window over grumpy-minute customers.",
      code: "def maxSatisfied(customers, grumpy, minutes):\n    base = sum(c for c, g in zip(customers, grumpy) if g == 0)\n    extra = 0\n    best_extra = 0\n    for i, c in enumerate(customers):\n        if grumpy[i] == 1:\n            extra += c\n        if i >= minutes and grumpy[i - minutes] == 1:\n            extra -= customers[i - minutes]\n        if extra > best_extra:\n            best_extra = extra\n    return base + best_extra",
      code_cpp: "class Solution {\npublic:\n    int maxSatisfied(vector<int>& customers, vector<int>& grumpy, int minutes) {\n        int base = 0, extra = 0, bestExtra = 0;\n        for (int i = 0; i < (int)customers.size(); ++i) {\n            if (grumpy[i] == 0) {\n                base += customers[i];\n            } else {\n                extra += customers[i];\n            }\n            if (i >= minutes && grumpy[i - minutes] == 1) {\n                extra -= customers[i - minutes];\n            }\n            bestExtra = max(bestExtra, extra);\n        }\n        return base + bestExtra;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 2379,
    title: "Minimum Recolors to Get K Consecutive Black Blocks",
    concept: "Sliding Window",
    subtopic: "Fixed windows",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/minimum-recolors-to-get-k-consecutive-black-blocks/",
    description_summary: "Return the minimum number of 'W' blocks to recolor to 'B' so there is at least one substring of k consecutive 'B' blocks.",
    solution: {
      intuition: "Every window of length k needs as many recolors as the number of 'W' blocks inside it. Slide a k-wide window and minimize the count of 'W'.",
      approach: "Fixed-length sliding window counting 'W' characters in O(N).",
      code: "def minimumRecolors(blocks, k):\n    whites = blocks[:k].count('W')\n    best = whites\n    for i in range(k, len(blocks)):\n        whites += (blocks[i] == 'W') - (blocks[i - k] == 'W')\n        if whites < best:\n            best = whites\n    return best",
      code_cpp: "class Solution {\npublic:\n    int minimumRecolors(string blocks, int k) {\n        int whites = 0;\n        for (int i = 0; i < k; ++i) {\n            if (blocks[i] == 'W') {\n                ++whites;\n            }\n        }\n        int best = whites;\n        for (int i = k; i < (int)blocks.size(); ++i) {\n            whites += (blocks[i] == 'W') - (blocks[i - k] == 'W');\n            best = min(best, whites);\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — single linear scan",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 2134,
    title: "Minimum Swaps to Group All 1's Together II",
    concept: "Sliding Window",
    subtopic: "Fixed windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together-ii/",
    description_summary: "Given a circular binary array, return the minimum number of swaps required to group all 1s together at any location.",
    solution: {
      intuition: "Let total_ones be k. Any final grouping of all 1s forms a contiguous window of size k (wrapping around). The fewest swaps needed equals k minus the maximum 1s already inside any circular k-window.",
      approach: "Slide a fixed window of size k across two virtual copies using modulo indexing.",
      code: "def minSwaps(nums):\n    k = sum(nums)\n    n = len(nums)\n    if k <= 1:\n        return 0\n    ones = sum(nums[:k])\n    max_ones = ones\n    for i in range(k, n + k):\n        ones += nums[i % n] - nums[(i - k) % n]\n        if ones > max_ones:\n            max_ones = ones\n    return k - max_ones",
      code_cpp: "class Solution {\npublic:\n    int minSwaps(vector<int>& nums) {\n        int k = accumulate(nums.begin(), nums.end(), 0);\n        int n = (int)nums.size();\n        if (k <= 1) {\n            return 0;\n        }\n        int ones = 0;\n        for (int i = 0; i < k; ++i) {\n            ones += nums[i];\n        }\n        int maxOnes = ones;\n        for (int i = k; i < n + k; ++i) {\n            ones += nums[i % n] - nums[(i - k) % n];\n            maxOnes = max(maxOnes, ones);\n        }\n        return k - maxOnes;\n    }\n};",
      time_complexity: "O(N) — linear circular sweep",
      space_complexity: "O(1) — modulo indexing avoids array duplication"
    }
  },
  {
    id: 1652,
    title: "Defuse the Bomb",
    concept: "Sliding Window",
    subtopic: "Fixed windows",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/defuse-the-bomb/",
    description_summary: "Replace every element of a circular array with the sum of the next k (if k > 0) or previous |k| (if k < 0) elements.",
    solution: {
      intuition: "Each output element is just the sum of a fixed-size circular window of length |k| shifted forward or backward. Compute the initial window once and slide it around.",
      approach: "Circular fixed sliding window avoids O(N*|k|) re-summation.",
      code: "def decrypt(code, k):\n    n = len(code)\n    res = [0] * n\n    if k == 0:\n        return res\n    start, end = (1, k) if k > 0 else (n + k, n - 1)\n    win = sum(code[i % n] for i in range(start, end + 1))\n    for i in range(n):\n        res[i] = win\n        win -= code[start % n]\n        start += 1\n        end += 1\n        win += code[end % n]\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> decrypt(vector<int>& code, int k) {\n        int n = (int)code.size();\n        vector<int> res(n, 0);\n        if (k == 0) {\n            return res;\n        }\n        int start = (k > 0) ? 1 : n + k;\n        int end = (k > 0) ? k : n - 1;\n        int win = 0;\n        for (int i = start; i <= end; ++i) {\n            win += code[i % n];\n        }\n        for (int i = 0; i < n; ++i) {\n            res[i] = win;\n            win -= code[start % n];\n            ++start;\n            ++end;\n            win += code[end % n];\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — single circular pass",
      space_complexity: "O(1) — excluding output list"
    }
  },
  {
    id: 3,
    title: "Longest Substring Without Repeating Characters",
    concept: "Sliding Window",
    subtopic: "Variable windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    description_summary: "Find the length of the longest substring without any repeating characters.",
    solution: {
      intuition: "Expand the right edge one character at a time. Whenever a character repeats inside the current window, jump the left edge straight past its previous occurrence so uniqueness is restored immediately.",
      approach: "Brute force checks O(N^2) substrings. Tracking char->last_index in a map lets left jump in O(1), yielding strict single-pass O(N).",
      code: "def lengthOfLongestSubstring(s):\n    last_pos = {}\n    left = 0\n    best = 0\n    for right, ch in enumerate(s):\n        if ch in last_pos and last_pos[ch] >= left:\n            left = last_pos[ch] + 1\n        last_pos[ch] = right\n        best = max(best, right - left + 1)\n    return best",
      code_cpp: "class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        unordered_map<char, int> lastPos;\n        int left = 0, best = 0;\n        for (int right = 0; right < (int)s.size(); ++right) {\n            char ch = s[right];\n            auto it = lastPos.find(ch);\n            if (it != lastPos.end() && it->second >= left) {\n                left = it->second + 1;\n            }\n            lastPos[ch] = right;\n            best = max(best, right - left + 1);\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — single linear pass",
      space_complexity: "O(min(N, A)) — A is alphabet size"
    }
  },
  {
    id: 209,
    title: "Minimum Size Subarray Sum",
    concept: "Sliding Window",
    subtopic: "Variable windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-size-subarray-sum/",
    description_summary: "Find the minimal length of a contiguous subarray of positive integers whose sum is greater than or equal to target, or 0 if none.",
    solution: {
      intuition: "Because all numbers are positive, adding elements grows the sum and removing from the left shrinks it. Expand right until sum >= target, then shrink left as tightly as possible.",
      approach: "Prefix sum + binary search takes O(N log N). Variable sliding window solves it in O(N) time and O(1) space.",
      code: "def minSubArrayLen(target, nums):\n    left = 0\n    cur = 0\n    best = float('inf')\n    for right, x in enumerate(nums):\n        cur += x\n        while cur >= target:\n            best = min(best, right - left + 1)\n            cur -= nums[left]\n            left += 1\n    return 0 if best == float('inf') else best",
      code_cpp: "class Solution {\npublic:\n    int minSubArrayLen(int target, vector<int>& nums) {\n        int left = 0, cur = 0, best = INT_MAX;\n        for (int right = 0; right < (int)nums.size(); ++right) {\n            cur += nums[right];\n            while (cur >= target) {\n                best = min(best, right - left + 1);\n                cur -= nums[left++];\n            }\n        }\n        return best == INT_MAX ? 0 : best;\n    }\n};",
      time_complexity: "O(N) — each element enters and leaves window at most once",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 713,
    title: "Subarray Product Less Than K",
    concept: "Sliding Window",
    subtopic: "Variable windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/subarray-product-less-than-k/",
    description_summary: "Count the number of contiguous subarrays of positive integers where the product of all elements is strictly less than k.",
    solution: {
      intuition: "When [left, right] has product < k, EVERY suffix ending at right (starting at left, left+1, ..., right) also has product < k because elements are >= 1. That adds (right - left + 1) valid subarrays at each step!",
      approach: "Variable sliding window shrinking left whenever prod >= k.",
      code: "def numSubarrayProductLessThanK(nums, k):\n    if k <= 1:\n        return 0\n    prod = 1\n    left = 0\n    ans = 0\n    for right, x in enumerate(nums):\n        prod *= x\n        while prod >= k:\n            prod //= nums[left]\n            left += 1\n        ans += right - left + 1\n    return ans",
      code_cpp: "class Solution {\npublic:\n    int numSubarrayProductLessThanK(vector<int>& nums, int k) {\n        if (k <= 1) {\n            return 0;\n        }\n        long long prod = 1;\n        int left = 0, ans = 0;\n        for (int right = 0; right < (int)nums.size(); ++right) {\n            prod *= nums[right];\n            while (prod >= k) {\n                prod /= nums[left++];\n            }\n            ans += right - left + 1;\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(N) — amortized linear pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 904,
    title: "Fruit Into Baskets",
    concept: "Sliding Window",
    subtopic: "Variable windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/fruit-into-baskets/",
    description_summary: "Find the length of the longest contiguous subarray containing at most 2 distinct fruit types.",
    solution: {
      intuition: "This is simply 'Longest Substring with At Most 2 Distinct Characters'. Grow the window rightward, and whenever a 3rd distinct type enters, drop from the left until only 2 types remain.",
      approach: "Variable sliding window with a frequency map of current basket types.",
      code: "from collections import defaultdict\n\ndef totalFruit(fruits):\n    counts = defaultdict(int)\n    left = 0\n    best = 0\n    for right, f in enumerate(fruits):\n        counts[f] += 1\n        while len(counts) > 2:\n            out = fruits[left]\n            counts[out] -= 1\n            if counts[out] == 0:\n                del counts[out]\n            left += 1\n        best = max(best, right - left + 1)\n    return best",
      code_cpp: "class Solution {\npublic:\n    int totalFruit(vector<int>& fruits) {\n        unordered_map<int, int> counts;\n        int left = 0, best = 0;\n        for (int right = 0; right < (int)fruits.size(); ++right) {\n            counts[fruits[right]]++;\n            while (counts.size() > 2) {\n                int out = fruits[left++];\n                if (--counts[out] == 0) {\n                    counts.erase(out);\n                }\n            }\n            best = max(best, right - left + 1);\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — linear two-pointer scan",
      space_complexity: "O(1) — map holds at most 3 keys"
    }
  },
  {
    id: 1004,
    title: "Max Consecutive Ones III",
    concept: "Sliding Window",
    subtopic: "Variable windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/max-consecutive-ones-iii/",
    description_summary: "Return the maximum number of consecutive 1s in a binary array if you can flip at most k 0s.",
    solution: {
      intuition: "Think of k as your zero budget inside the window. Expand right freely; whenever zeros inside the window exceed k, slide left forward until you stay within budget.",
      approach: "Variable sliding window (non-shrinking optimization keeps window width monotonic).",
      code: "def longestOnes(nums, k):\n    left = 0\n    zeros = 0\n    for right, x in enumerate(nums):\n        if x == 0:\n            zeros += 1\n        if zeros > k:\n            if nums[left] == 0:\n                zeros -= 1\n            left += 1\n    return len(nums) - left",
      code_cpp: "class Solution {\npublic:\n    int longestOnes(vector<int>& nums, int k) {\n        int left = 0, zeros = 0;\n        for (int right = 0; right < (int)nums.size(); ++right) {\n            if (nums[right] == 0) {\n                ++zeros;\n            }\n            if (zeros > k) {\n                if (nums[left] == 0) {\n                    --zeros;\n                }\n                ++left;\n            }\n        }\n        return (int)nums.size() - left;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1493,
    title: "Longest Subarray of 1's After Deleting One Element",
    concept: "Sliding Window",
    subtopic: "Variable windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/",
    description_summary: "Delete exactly one element from a binary array and return the length of the longest remaining subarray of 1s.",
    solution: {
      intuition: "Maintain a window containing at most ONE zero (which represents the element you delete). Since one element must always be deleted, the resulting 1s length is (right - left).",
      approach: "Special case of Max Consecutive Ones III with k = 1, subtracting 1 for the mandatory deletion.",
      code: "def longestSubarray(nums):\n    left = 0\n    zeros = 0\n    best = 0\n    for right, x in enumerate(nums):\n        if x == 0:\n            zeros += 1\n        while zeros > 1:\n            if nums[left] == 0:\n                zeros -= 1\n            left += 1\n        best = max(best, right - left)\n    return best",
      code_cpp: "class Solution {\npublic:\n    int longestSubarray(vector<int>& nums) {\n        int left = 0, zeros = 0, best = 0;\n        for (int right = 0; right < (int)nums.size(); ++right) {\n            if (nums[right] == 0) {\n                ++zeros;\n            }\n            while (zeros > 1) {\n                if (nums[left] == 0) {\n                    --zeros;\n                }\n                ++left;\n            }\n            best = max(best, right - left);\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1695,
    title: "Maximum Erasure Value",
    concept: "Sliding Window",
    subtopic: "Variable windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximum-erasure-value/",
    description_summary: "Return the maximum sum of a contiguous subarray containing only unique elements.",
    solution: {
      intuition: "Just like Longest Substring Without Repeating Characters, maintain a set of elements currently inside the window and a running sum. Before adding a duplicate right element, evict from left until the duplicate is gone.",
      approach: "Variable sliding window with hash set and rolling window sum.",
      code: "def maximumUniqueSubarray(nums):\n    seen = set()\n    left = 0\n    cur = best = 0\n    for x in nums:\n        while x in seen:\n            seen.remove(nums[left])\n            cur -= nums[left]\n            left += 1\n        seen.add(x)\n        cur += x\n        if cur > best:\n            best = cur\n    return best",
      code_cpp: "class Solution {\npublic:\n    int maximumUniqueSubarray(vector<int>& nums) {\n        unordered_set<int> seen;\n        int left = 0, cur = 0, best = 0;\n        for (int x : nums) {\n            while (seen.count(x)) {\n                seen.erase(nums[left]);\n                cur -= nums[left++];\n            }\n            seen.insert(x);\n            cur += x;\n            best = max(best, cur);\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — each element added and removed at most once",
      space_complexity: "O(N) — active window set"
    }
  },
  {
    id: 1658,
    title: "Minimum Operations to Reduce X to Zero",
    concept: "Sliding Window",
    subtopic: "Variable windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/",
    description_summary: "Remove the minimum number of elements from the leftmost or rightmost ends of nums so the removed values sum to x.",
    solution: {
      intuition: "Removing elements from both ends to sum to x is identical to leaving behind the LONGEST contiguous middle subarray whose sum equals (total_sum - x)!",
      approach: "Invert to longest subarray with sum == total - x using a variable sliding window (all elements are positive).",
      code: "def minOperations(nums, x):\n    target = sum(nums) - x\n    if target < 0:\n        return -1\n    if target == 0:\n        return len(nums)\n    left = 0\n    cur = 0\n    best_len = -1\n    for right, val in enumerate(nums):\n        cur += val\n        while cur > target:\n            cur -= nums[left]\n            left += 1\n        if cur == target:\n            best_len = max(best_len, right - left + 1)\n    return -1 if best_len == -1 else len(nums) - best_len",
      code_cpp: "class Solution {\npublic:\n    int minOperations(vector<int>& nums, int x) {\n        long long total = accumulate(nums.begin(), nums.end(), 0LL);\n        long long target = total - x;\n        if (target < 0) {\n            return -1;\n        }\n        if (target == 0) {\n            return (int)nums.size();\n        }\n        int left = 0, bestLen = -1;\n        long long cur = 0;\n        for (int right = 0; right < (int)nums.size(); ++right) {\n            cur += nums[right];\n            while (cur > target) {\n                cur -= nums[left++];\n            }\n            if (cur == target) {\n                bestLen = max(bestLen, right - left + 1);\n            }\n        }\n        return bestLen == -1 ? -1 : (int)nums.size() - bestLen;\n    }\n};",
      time_complexity: "O(N) — single linear scan",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1838,
    title: "Frequency of the Most Frequent Element",
    concept: "Sliding Window",
    subtopic: "Variable windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/frequency-of-the-most-frequent-element/",
    description_summary: "Increment any elements by 1 at most k times total; return the maximum possible frequency of any element.",
    solution: {
      intuition: "Sort the array so every candidate window wants to raise all its elements up to its rightmost value nums[right]. The cost to level up the window is (window_len * nums[right] - window_sum). Shrink left whenever cost exceeds k.",
      approach: "Sort + variable sliding window checking leveling cost <= k.",
      code: "def maxFrequency(nums, k):\n    nums.sort()\n    left = 0\n    win_sum = 0\n    best = 1\n    for right, x in enumerate(nums):\n        win_sum += x\n        while (right - left + 1) * x - win_sum > k:\n            win_sum -= nums[left]\n            left += 1\n        best = max(best, right - left + 1)\n    return best",
      code_cpp: "class Solution {\npublic:\n    int maxFrequency(vector<int>& nums, int k) {\n        sort(nums.begin(), nums.end());\n        int left = 0, best = 1;\n        long long winSum = 0;\n        for (int right = 0; right < (int)nums.size(); ++right) {\n            winSum += nums[right];\n            while ((long long)(right - left + 1) * nums[right] - winSum > k) {\n                winSum -= nums[left++];\n            }\n            best = max(best, right - left + 1);\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N log N) — dominated by sorting",
      space_complexity: "O(1) — in-place sort"
    }
  },
  {
    id: 2024,
    title: "Maximize the Confusion of an Exam",
    concept: "Sliding Window",
    subtopic: "Variable windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximize-the-confusion-of-an-exam/",
    description_summary: "Change at most k characters in a 'T'/'F' answerKey string to maximize consecutive identical answers.",
    solution: {
      intuition: "A window is valid if the minority character ('T' or 'F') appears at most k times, because we can flip all minority entries. Track counts of 'T' and 'F' and expand or slide when min(count_T, count_F) > k.",
      approach: "Single-pass sliding window checking min(T, F) <= k without needing two separate passes.",
      code: "def maxConsecutiveAnswers(answerKey, k):\n    counts = {'T': 0, 'F': 0}\n    left = 0\n    best = 0\n    for right, ch in enumerate(answerKey):\n        counts[ch] += 1\n        while min(counts['T'], counts['F']) > k:\n            counts[answerKey[left]] -= 1\n            left += 1\n        best = max(best, right - left + 1)\n    return best",
      code_cpp: "class Solution {\npublic:\n    int maxConsecutiveAnswers(string answerKey, int k) {\n        int cntT = 0, cntF = 0;\n        int left = 0, best = 0;\n        for (int right = 0; right < (int)answerKey.size(); ++right) {\n            if (answerKey[right] == 'T') ++cntT;\n            else ++cntF;\n            while (min(cntT, cntF) > k) {\n                if (answerKey[left++] == 'T') --cntT;\n                else --cntF;\n            }\n            best = max(best, right - left + 1);\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — two counters"
    }
  },
  {
    id: 992,
    title: "Subarrays with K Different Integers",
    concept: "Sliding Window",
    subtopic: "Variable windows",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/subarrays-with-k-different-integers/",
    description_summary: "Return the number of contiguous subarrays with exactly k distinct integers.",
    solution: {
      intuition: "Counting 'exactly K' directly with a sliding window is awkward because shrinking can skip valid prefixes. Instead, notice: exactly(K) = atMost(K) - atMost(K - 1), and atMost(K) is trivial because every suffix of a valid window is valid!",
      approach: "Write one helper atMost(k) that accumulates (right - left + 1) and subtract atMost(k - 1).",
      code: "from collections import defaultdict\n\ndef subarraysWithKDistinct(nums, k):\n    def at_most(limit):\n        if limit == 0:\n            return 0\n        freq = defaultdict(int)\n        left = 0\n        ans = 0\n        for right, x in enumerate(nums):\n            freq[x] += 1\n            while len(freq) > limit:\n                out = nums[left]\n                freq[out] -= 1\n                if freq[out] == 0:\n                    del freq[out]\n                left += 1\n            ans += right - left + 1\n        return ans\n    return at_most(k) - at_most(k - 1)",
      code_cpp: "class Solution {\npublic:\n    int subarraysWithKDistinct(vector<int>& nums, int k) {\n        auto atMost = [&](int limit) {\n            if (limit == 0) {\n                return 0;\n            }\n            unordered_map<int, int> freq;\n            int left = 0, ans = 0;\n            for (int right = 0; right < (int)nums.size(); ++right) {\n                freq[nums[right]]++;\n                while ((int)freq.size() > limit) {\n                    int out = nums[left++];\n                    if (--freq[out] == 0) {\n                        freq.erase(out);\n                    }\n                }\n                ans += right - left + 1;\n            }\n            return ans;\n        };\n        return atMost(k) - atMost(k - 1);\n    }\n};",
      time_complexity: "O(N) — two linear sliding window passes",
      space_complexity: "O(k) — frequency dictionary"
    }
  },
  {
    id: 1208,
    title: "Get Equal Substrings Within Budget",
    concept: "Sliding Window",
    subtopic: "Variable windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/get-equal-substrings-within-budget/",
    description_summary: "Find the maximum length of a substring of s that can be changed into the corresponding substring of t with total ASCII cost <= maxCost.",
    solution: {
      intuition: "Each position i has a fixed non-negative transformation cost |ord(s[i]) - ord(t[i])|. Now it is simply the longest subarray whose sum of costs is <= maxCost.",
      approach: "Variable sliding window tracking cumulative ASCII cost in O(N) time and O(1) space.",
      code: "def equalSubstring(s, t, maxCost):\n    left = 0\n    cost = 0\n    best = 0\n    for right in range(len(s)):\n        cost += abs(ord(s[right]) - ord(t[right]))\n        while cost > maxCost:\n            cost -= abs(ord(s[left]) - ord(t[left]))\n            left += 1\n        best = max(best, right - left + 1)\n    return best",
      code_cpp: "class Solution {\npublic:\n    int equalSubstring(string s, string t, int maxCost) {\n        int left = 0, cost = 0, best = 0;\n        for (int right = 0; right < (int)s.size(); ++right) {\n            cost += abs(s[right] - t[right]);\n            while (cost > maxCost) {\n                cost -= abs(s[left] - t[left]);\n                ++left;\n            }\n            best = max(best, right - left + 1);\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — single linear pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1358,
    title: "Number of Substrings Containing All Three Characters",
    concept: "Sliding Window",
    subtopic: "Frequency windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/",
    description_summary: "Given a string consisting only of 'a', 'b', and 'c', return the number of substrings containing at least one occurrence of all three characters.",
    solution: {
      intuition: "Once a window [left, right] contains all three characters, extending it rightward to the end of the string stays valid! Even simpler: track the last seen index of 'a', 'b', and 'c'—any substring ending at i that starts at or before min(last_a, last_b, last_c) is valid.",
      approach: "Track last seen indices of 'a', 'b', 'c' and add (1 + min(last)) at every index i.",
      code: "def numberOfSubstrings(s):\n    last = [-1, -1, -1]\n    ans = 0\n    for i, ch in enumerate(s):\n        last[ord(ch) - 97] = i\n        ans += 1 + min(last)\n    return ans",
      code_cpp: "class Solution {\npublic:\n    int numberOfSubstrings(string s) {\n        int last[3] = {-1, -1, -1};\n        int ans = 0;\n        for (int i = 0; i < (int)s.size(); ++i) {\n            last[s[i] - 'a'] = i;\n            ans += 1 + min({last[0], last[1], last[2]});\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — 3-element array"
    }
  },
  {
    id: 424,
    title: "Longest Repeating Character Replacement",
    concept: "Sliding Window",
    subtopic: "Frequency windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/longest-repeating-character-replacement/",
    description_summary: "Replace at most k characters in uppercase string s to obtain the longest substring containing all identical letters.",
    solution: {
      intuition: "Inside any window, keep the most frequent character untouched and replace everything else. So a window is valid iff (window_len - max_freq) <= k. You never even need to recompute max_freq downward when sliding left!",
      approach: "Frequency sliding window tracking historical max_freq in O(N) time and O(1) space.",
      code: "def characterReplacement(s, k):\n    freq = [0] * 26\n    left = 0\n    max_f = 0\n    for right, ch in enumerate(s):\n        idx = ord(ch) - 65\n        freq[idx] += 1\n        if freq[idx] > max_f:\n            max_f = freq[idx]\n        if (right - left + 1) - max_f > k:\n            freq[ord(s[left]) - 65] -= 1\n            left += 1\n    return len(s) - left",
      code_cpp: "class Solution {\npublic:\n    int characterReplacement(string s, int k) {\n        int freq[26] = {};\n        int left = 0, maxF = 0;\n        for (int right = 0; right < (int)s.size(); ++right) {\n            int idx = s[right] - 'A';\n            maxF = max(maxF, ++freq[idx]);\n            if ((right - left + 1) - maxF > k) {\n                freq[s[left++] - 'A']--;\n            }\n        }\n        return (int)s.size() - left;\n    }\n};",
      time_complexity: "O(N) — single linear scan",
      space_complexity: "O(1) — fixed 26-letter array"
    }
  },
  {
    id: 567,
    title: "Permutation in String",
    concept: "Sliding Window",
    subtopic: "Frequency windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/permutation-in-string/",
    description_summary: "Return true if s2 contains any permutation of s1 as a contiguous substring.",
    solution: {
      intuition: "A permutation of s1 is just an anagram of fixed length len(s1). Slide a fixed window of size len(s1) across s2 and maintain a 'matches' count across all 26 letters so checking equality takes O(1).",
      approach: "Fixed frequency window over 26 letters with incremental match tracking.",
      code: "def checkInclusion(s1, s2):\n    n1, n2 = len(s1), len(s2)\n    if n1 > n2:\n        return False\n    c1, c2 = [0] * 26, [0] * 26\n    for i in range(n1):\n        c1[ord(s1[i]) - 97] += 1\n        c2[ord(s2[i]) - 97] += 1\n    matches = sum(a == b for a, b in zip(c1, c2))\n    for i in range(n1, n2):\n        if matches == 26:\n            return True\n        r = ord(s2[i]) - 97\n        c2[r] += 1\n        if c2[r] == c1[r]:\n            matches += 1\n        elif c2[r] - 1 == c1[r]:\n            matches -= 1\n        l = ord(s2[i - n1]) - 97\n        c2[l] -= 1\n        if c2[l] == c1[l]:\n            matches += 1\n        elif c2[l] + 1 == c1[l]:\n            matches -= 1\n    return matches == 26",
      code_cpp: "class Solution {\npublic:\n    bool checkInclusion(string s1, string s2) {\n        int n1 = (int)s1.size(), n2 = (int)s2.size();\n        if (n1 > n2) {\n            return false;\n        }\n        int c1[26] = {}, c2[26] = {};\n        for (int i = 0; i < n1; ++i) {\n            c1[s1[i] - 'a']++;\n            c2[s2[i] - 'a']++;\n        }\n        int matches = 0;\n        for (int i = 0; i < 26; ++i) {\n            if (c1[i] == c2[i]) {\n                ++matches;\n            }\n        }\n        for (int i = n1; i < n2; ++i) {\n            if (matches == 26) {\n                return true;\n            }\n            int r = s2[i] - 'a';\n            c2[r]++;\n            if (c2[r] == c1[r]) ++matches;\n            else if (c2[r] - 1 == c1[r]) --matches;\n            int l = s2[i - n1] - 'a';\n            c2[l]--;\n            if (c2[l] == c1[l]) ++matches;\n            else if (c2[l] + 1 == c1[l]) --matches;\n        }\n        return matches == 26;\n    }\n};",
      time_complexity: "O(N2) — O(1) work per step",
      space_complexity: "O(1) — two 26-slot arrays"
    }
  },
  {
    id: 438,
    title: "Find All Anagrams in a String",
    concept: "Sliding Window",
    subtopic: "Frequency windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
    description_summary: "Return all starting indices of p's anagrams inside string s.",
    solution: {
      intuition: "Slide a fixed window of size len(p) over s. Compare the 26-letter frequency vector of the current window with p's frequency vector at each step.",
      approach: "Fixed sliding window with 26-slot frequency arrays.",
      code: "def findAnagrams(s, p):\n    ns, np = len(s), len(p)\n    if np > ns:\n        return []\n    cp = [0] * 26\n    cs = [0] * 26\n    for ch in p:\n        cp[ord(ch) - 97] += 1\n    res = []\n    for i, ch in enumerate(s):\n        cs[ord(ch) - 97] += 1\n        if i >= np:\n            cs[ord(s[i - np]) - 97] -= 1\n        if cs == cp:\n            res.append(i - np + 1)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> findAnagrams(string s, string p) {\n        int ns = (int)s.size(), np = (int)p.size();\n        if (np > ns) {\n            return {};\n        }\n        vector<int> cp(26, 0), cs(26, 0);\n        for (char ch : p) {\n            cp[ch - 'a']++;\n        }\n        vector<int> res;\n        for (int i = 0; i < ns; ++i) {\n            cs[s[i] - 'a']++;\n            if (i >= np) {\n                cs[s[i - np] - 'a']--;\n            }\n            if (cs == cp) {\n                res.push_back(i - np + 1);\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(26 * N) — linear in len(s)",
      space_complexity: "O(1) — two 26-slot arrays (excluding output)"
    }
  },
  {
    id: 76,
    title: "Minimum Window Substring",
    concept: "Sliding Window",
    subtopic: "Frequency windows",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/minimum-window-substring/",
    description_summary: "Find the shortest substring of s that contains every character of t (including multiplicities), or empty string if impossible.",
    solution: {
      intuition: "Expand right until every distinct required character of t meets its quota (formed == required). Then greedily tighten left to drop unneeded extras until a required quota breaks, recording the shortest valid window along the way.",
      approach: "Variable frequency window using Counter(t) and a satisfied-distinct counter.",
      code: "from collections import Counter\n\ndef minWindow(s, t):\n    if not t or len(s) < len(t):\n        return \"\"\n    need = Counter(t)\n    have = {}\n    formed, required = 0, len(need)\n    left = 0\n    best = (float('inf'), 0, 0)\n    for right, ch in enumerate(s):\n        have[ch] = have.get(ch, 0) + 1\n        if ch in need and have[ch] == need[ch]:\n            formed += 1\n        while formed == required:\n            if right - left + 1 < best[0]:\n                best = (right - left + 1, left, right)\n            out = s[left]\n            have[out] -= 1\n            if out in need and have[out] < need[out]:\n                formed -= 1\n            left += 1\n    return \"\" if best[0] == float('inf') else s[best[1]:best[2] + 1]",
      code_cpp: "class Solution {\npublic:\n    string minWindow(string s, string t) {\n        if (t.empty() || s.size() < t.size()) {\n            return \"\";\n        }\n        unordered_map<char, int> need, have;\n        for (char ch : t) {\n            need[ch]++;\n        }\n        int formed = 0, required = (int)need.size();\n        int left = 0, bestLen = INT_MAX, bestStart = 0;\n        for (int right = 0; right < (int)s.size(); ++right) {\n            char ch = s[right];\n            have[ch]++;\n            auto it = need.find(ch);\n            if (it != need.end() && have[ch] == it->second) {\n                ++formed;\n            }\n            while (formed == required) {\n                if (right - left + 1 < bestLen) {\n                    bestLen = right - left + 1;\n                    bestStart = left;\n                }\n                char out = s[left++];\n                have[out]--;\n                auto itOut = need.find(out);\n                if (itOut != need.end() && have[out] < itOut->second) {\n                    --formed;\n                }\n            }\n        }\n        return bestLen == INT_MAX ? \"\" : s.substr(bestStart, bestLen);\n    }\n};",
      time_complexity: "O(N + M) — each index enters and leaves window once",
      space_complexity: "O(M) — distinct character counts"
    }
  },
  {
    id: 30,
    title: "Substring with Concatenation of All Words",
    concept: "Sliding Window",
    subtopic: "Frequency windows",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/substring-with-concatenation-of-all-words/",
    description_summary: "Find all starting indices of substrings in s that are a concatenation of every word in words (all equal length) in any order.",
    solution: {
      intuition: "Since all words share length L, align your sliding window to each of the L possible modular offsets (0..L-1) and step by L characters at a time—turning character-level sliding into word-level sliding!",
      approach: "Run L word-aligned sliding windows using a word frequency map, shrinking past duplicates or resetting on unknown words.",
      code: "from collections import Counter, defaultdict\n\ndef findSubstring(s, words):\n    w_len = len(words[0])\n    total_words = len(words)\n    need = Counter(words)\n    res = []\n    for offset in range(w_len):\n        left = offset\n        seen = defaultdict(int)\n        matched = 0\n        for right in range(offset, len(s) - w_len + 1, w_len):\n            word = s[right:right + w_len]\n            if word in need:\n                seen[word] += 1\n                matched += 1\n                while seen[word] > need[word]:\n                    out = s[left:left + w_len]\n                    seen[out] -= 1\n                    matched -= 1\n                    left += w_len\n                if matched == total_words:\n                    res.append(left)\n            else:\n                seen.clear()\n                matched = 0\n                left = right + w_len\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> findSubstring(string s, vector<string>& words) {\n        int n = (int)s.size();\n        int wLen = (int)words[0].size();\n        int totalWords = (int)words.size();\n        unordered_map<string, int> need;\n        for (const string& w : words) {\n            need[w]++;\n        }\n        vector<int> res;\n        for (int offset = 0; offset < wLen; ++offset) {\n            int left = offset, matched = 0;\n            unordered_map<string, int> seen;\n            for (int right = offset; right <= n - wLen; right += wLen) {\n                string word = s.substr(right, wLen);\n                if (need.count(word)) {\n                    seen[word]++;\n                    matched++;\n                    while (seen[word] > need[word]) {\n                        string out = s.substr(left, wLen);\n                        seen[out]--;\n                        matched--;\n                        left += wLen;\n                    }\n                    if (matched == totalWords) {\n                        res.push_back(left);\n                    }\n                } else {\n                    seen.clear();\n                    matched = 0;\n                    left = right + wLen;\n                }\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N * L) — L offsets each scanning N/L chunks of size L",
      space_complexity: "O(K * L) — word frequency dictionary"
    }
  },
  {
    id: 2958,
    title: "Length of Longest Subarray With at Most K Frequency",
    concept: "Sliding Window",
    subtopic: "Frequency windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/length-of-longest-subarray-with-at-most-k-frequency/",
    description_summary: "Find the length of the longest contiguous subarray where every element's frequency inside the subarray is at most k.",
    solution: {
      intuition: "Expand right and increment its frequency. Only the newly added element can break the <= k rule—so shrink left until freq[nums[right]] drops back to k.",
      approach: "Variable frequency sliding window in O(N) time.",
      code: "from collections import defaultdict\n\ndef maxSubarrayLength(nums, k):\n    freq = defaultdict(int)\n    left = 0\n    best = 0\n    for right, x in enumerate(nums):\n        freq[x] += 1\n        while freq[x] > k:\n            freq[nums[left]] -= 1\n            left += 1\n        best = max(best, right - left + 1)\n    return best",
      code_cpp: "class Solution {\npublic:\n    int maxSubarrayLength(vector<int>& nums, int k) {\n        unordered_map<int, int> freq;\n        int left = 0, best = 0;\n        for (int right = 0; right < (int)nums.size(); ++right) {\n            int x = nums[right];\n            freq[x]++;\n            while (freq[x] > k) {\n                freq[nums[left++]]--;\n            }\n            best = max(best, right - left + 1);\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(N) — frequency map"
    }
  },
  {
    id: 2962,
    title: "Count Subarrays Where Max Element Appears at Least K Times",
    concept: "Sliding Window",
    subtopic: "Frequency windows",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/count-subarrays-where-max-element-appears-at-least-k-times/",
    description_summary: "Count subarrays where the global maximum element of nums appears at least k times.",
    solution: {
      intuition: "Once a window [left, right] has at least k copies of max_val, keep advancing left until it drops to k - 1 copies. Now EVERY starting position from 0 up to (left - 1) forms a valid subarray ending at right—adding left subarrays!",
      approach: "Find global max, then slide window counting occurrences of max_val in O(N).",
      code: "def countSubarrays(nums, k):\n    mx = max(nums)\n    left = 0\n    cnt = 0\n    ans = 0\n    for x in nums:\n        if x == mx:\n            cnt += 1\n        while cnt == k:\n            if nums[left] == mx:\n                cnt -= 1\n            left += 1\n        ans += left\n    return ans",
      code_cpp: "class Solution {\npublic:\n    long long countSubarrays(vector<int>& nums, int k) {\n        int mx = *max_element(nums.begin(), nums.end());\n        int left = 0, cnt = 0;\n        long long ans = 0;\n        for (int x : nums) {\n            if (x == mx) {\n                ++cnt;\n            }\n            while (cnt == k) {\n                if (nums[left++] == mx) {\n                    --cnt;\n                }\n            }\n            ans += left;\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(N) — two linear passes",
      space_complexity: "O(1) — constant space"
    }
  }
);
