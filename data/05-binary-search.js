window.DSA_PROBLEMS.push(
  {
    id: 704,
    title: "Binary Search",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/binary-search/",
    description_summary: "Search for target in a sorted ascending integer array and return its index or -1 in O(log N) time.",
    solution: {
      intuition: "Each comparison at the midpoint cuts the remaining candidate range strictly in half. Maintain an inclusive [lo, hi] window until lo > hi.",
      approach: "Classic iterative binary search with overflow-safe midpoint calculation.",
      code: "def search(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = lo + (hi - lo) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1",
      code_cpp: "int search(vector<int>& nums, int target) {\n    int lo = 0, hi = (int)nums.size() - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (nums[mid] == target) return mid;\n        if (nums[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return -1;\n}",
      time_complexity: "O(log N) — halves search space each step",
      space_complexity: "O(1) — constant pointers"
    }
  },
  {
    id: 35,
    title: "Search Insert Position",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/search-insert-position/",
    description_summary: "Return the index of target if present in a sorted array of distinct integers, or the index where it would be inserted in order.",
    solution: {
      intuition: "This is literally lower_bound: find the leftmost index i where nums[i] >= target. When the loop ends with [lo, hi] crossed, lo always rests at that exact insertion slot.",
      approach: "Standard lower-bound binary search in O(log N).",
      code: "def searchInsert(nums, target):\n    lo, hi = 0, len(nums)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo",
      code_cpp: "int searchInsert(vector<int>& nums, int target) {\n    int lo = 0, hi = nums.size();\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (nums[mid] < target) lo = mid + 1;\n        else hi = mid;\n    }\n    return lo;\n}",
      time_complexity: "O(log N) — lower bound binary search",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 34,
    title: "Find First and Last Position of Element in Sorted Array",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
    description_summary: "Find the starting and ending indices of target in a sorted array, or [-1, -1] if absent.",
    solution: {
      intuition: "Run lower_bound(target) to locate the first index >= target, then lower_bound(target + 1) - 1 to locate the last index == target.",
      approach: "Two logarithmic lower-bound searches avoid linear scanning across duplicates.",
      code: "def searchRange(nums, target):\n    def lower_bound(x):\n        lo, hi = 0, len(nums)\n        while lo < hi:\n            mid = (lo + hi) // 2\n            if nums[mid] < x:\n                lo = mid + 1\n            else:\n                hi = mid\n        return lo\n\n    first = lower_bound(target)\n    if first == len(nums) or nums[first] != target:\n        return [-1, -1]\n    last = lower_bound(target + 1) - 1\n    return [first, last]",
      code_cpp: "vector<int> searchRange(vector<int>& nums, int target) {\n    auto lowerBound = [&](int x) {\n        int lo = 0, hi = nums.size();\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] < x) lo = mid + 1;\n            else hi = mid;\n        }\n        return lo;\n    };\n\n    int first = lowerBound(target);\n    if (first == (int)nums.size() || nums[first] != target) {\n        return {-1, -1};\n    }\n    int last = lowerBound(target + 1) - 1;\n    return {first, last};\n}",
      time_complexity: "O(log N) — two binary searches",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 744,
    title: "Find Smallest Letter Greater Than Target",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/find-smallest-letter-greater-than-target/",
    description_summary: "Find the smallest character in a sorted list of letters that is strictly greater than target, wrapping around to letters[0] if none exists.",
    solution: {
      intuition: "Find upper_bound(target): the first index where letters[i] > target. Using modulo len(letters) handles wrap-around automatically.",
      approach: "Upper-bound binary search with wrap-around index lo % len(letters).",
      code: "def nextGreatestLetter(letters, target):\n    lo, hi = 0, len(letters)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if letters[mid] <= target:\n            lo = mid + 1\n        else:\n            hi = mid\n    return letters[lo % len(letters)]",
      code_cpp: "char nextGreatestLetter(vector<char>& letters, char target) {\n    int lo = 0, hi = letters.size();\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (letters[mid] <= target) lo = mid + 1;\n        else hi = mid;\n    }\n    return letters[lo % letters.size()];\n}",
      time_complexity: "O(log N) — binary search",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 278,
    title: "First Bad Version",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/first-bad-version/",
    description_summary: "Given versions 1..n where all versions after a bad one are also bad, minimize calls to isBadVersion(v) to find the first bad version.",
    solution: {
      intuition: "The predicate isBadVersion forms a monotonic prefix of False followed by True. Binary search for the leftmost True.",
      approach: "Lower-bound binary search on [1, n] using lo + (hi - lo) // 2.",
      code: "def firstBadVersion(n):\n    lo, hi = 1, n\n    while lo < hi:\n        mid = lo + (hi - lo) // 2\n        if isBadVersion(mid):\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo",
      code_cpp: "int firstBadVersion(int n) {\n    int lo = 1, hi = n;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (isBadVersion(mid)) hi = mid;\n        else lo = mid + 1;\n    }\n    return lo;\n}",
      time_complexity: "O(log N) — minimal API calls",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 374,
    title: "Guess Number Higher or Lower",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/guess-number-higher-or-lower/",
    description_summary: "Find a hidden integer in [1, n] using the guess(num) oracle returning -1, 0, or 1.",
    solution: {
      intuition: "Direct binary search over [1, n] guided by the sign returned by guess(mid).",
      approach: "Standard iterative binary search.",
      code: "def guessNumber(n):\n    lo, hi = 1, n\n    while lo <= hi:\n        mid = lo + (hi - lo) // 2\n        res = guess(mid)\n        if res == 0:\n            return mid\n        if res < 0:\n            hi = mid - 1\n        else:\n            lo = mid + 1\n    return -1",
      code_cpp: "int guessNumber(int n) {\n    int lo = 1, hi = n;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        int res = guess(mid);\n        if (res == 0) return mid;\n        if (res < 0) hi = mid - 1;\n        else lo = mid + 1;\n    }\n    return -1;\n}",
      time_complexity: "O(log N) — halves range each guess",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 367,
    title: "Valid Perfect Square",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/valid-perfect-square/",
    description_summary: "Determine if a positive integer num is a perfect square without using built-in sqrt.",
    solution: {
      intuition: "Search [1, num] for an integer mid whose square mid * mid equals num.",
      approach: "Binary search on integer square roots in O(log num).",
      code: "def isPerfectSquare(num):\n    lo, hi = 1, num\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        sq = mid * mid\n        if sq == num:\n            return True\n        if sq < num:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return False",
      code_cpp: "bool isPerfectSquare(int num) {\n    long long lo = 1, hi = num;\n    while (lo <= hi) {\n        long long mid = lo + (hi - lo) / 2;\n        long long sq = mid * mid;\n        if (sq == num) return true;\n        if (sq < num) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return false;\n}",
      time_complexity: "O(log num) — binary search",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 69,
    title: "Sqrt(x)",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/sqrtx/",
    description_summary: "Compute and return the integer square root of non-negative x rounded down, without built-in exponent functions.",
    solution: {
      intuition: "Find the largest integer k such that k * k <= x. That is an upper-bound search over [0, x].",
      approach: "Binary search tracking the highest valid candidate.",
      code: "def mySqrt(x):\n    if x < 2:\n        return x\n    lo, hi = 1, x // 2\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if mid * mid <= x:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return hi",
      code_cpp: "int mySqrt(int x) {\n    if (x < 2) return x;\n    int lo = 1, hi = x / 2;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (1LL * mid * mid <= x) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return hi;\n}",
      time_complexity: "O(log x) — binary search",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 540,
    title: "Single Element in a Sorted Array",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/single-element-in-a-sorted-array/",
    description_summary: "In a sorted array where every element appears twice except one, find the single element in O(log N) time and O(1) space.",
    solution: {
      intuition: "Before the single element, pairs start at EVEN indices (even, odd). After the single element, pairs shift to ODD indices (odd, even)! Snap mid to an even index: if nums[mid] == nums[mid + 1], the single element must lie to the right.",
      approach: "Even-index pair alignment check halves the array in O(log N) time and O(1) space.",
      code: "def singleNonDuplicate(nums):\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if mid % 2 == 1:\n            mid -= 1\n        if nums[mid] == nums[mid + 1]:\n            lo = mid + 2\n        else:\n            hi = mid\n    return nums[lo]",
      code_cpp: "int singleNonDuplicate(vector<int>& nums) {\n    int lo = 0, hi = (int)nums.size() - 1;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (mid % 2 == 1) mid--;\n        if (nums[mid] == nums[mid + 1]) lo = mid + 2;\n        else hi = mid;\n    }\n    return nums[lo];\n}",
      time_complexity: "O(log N) — binary search",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 162,
    title: "Find Peak Element",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/find-peak-element/",
    description_summary: "Find any index whose value is strictly greater than its neighbors (with -infinity outside boundaries) in O(log N) time.",
    solution: {
      intuition: "If nums[mid] < nums[mid + 1], the slope is climbing upward to the right—since the right boundary drops to -infinity, a peak MUST exist somewhere on the right! Otherwise a peak must exist at or left of mid.",
      approach: "Slope comparison binary search finds a local peak in O(log N).",
      code: "def findPeakElement(nums):\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] < nums[mid + 1]:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo",
      code_cpp: "int findPeakElement(vector<int>& nums) {\n    int lo = 0, hi = (int)nums.size() - 1;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (nums[mid] < nums[mid + 1]) lo = mid + 1;\n        else hi = mid;\n    }\n    return lo;\n}",
      time_complexity: "O(log N) — halves search space each step",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 852,
    title: "Peak Index in a Mountain Array",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/peak-index-in-a-mountain-array/",
    description_summary: "Return the peak index of a strictly unimodal (increasing then decreasing) mountain array in O(log N) time.",
    solution: {
      intuition: "On the uphill side, arr[mid] < arr[mid + 1]; on the peak or downhill side, arr[mid] > arr[mid + 1]. Binary search for the first index where the array stops climbing.",
      approach: "Binary search comparing arr[mid] against arr[mid + 1].",
      code: "def peakIndexInMountainArray(arr):\n    lo, hi = 0, len(arr) - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if arr[mid] < arr[mid + 1]:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo",
      code_cpp: "int peakIndexInMountainArray(vector<int>& arr) {\n    int lo = 0, hi = (int)arr.size() - 1;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (arr[mid] < arr[mid + 1]) lo = mid + 1;\n        else hi = mid;\n    }\n    return lo;\n}",
      time_complexity: "O(log N) — binary search",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1095,
    title: "Find in Mountain Array",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/find-in-mountain-array/",
    description_summary: "Find the minimum index where mountainArr.get(index) == target using minimal oracle calls.",
    solution: {
      intuition: "Break it into 3 binary searches: (1) find the peak index, (2) binary search the ascending left slope for target first (since minimum index wins), (3) only if absent on the left, binary search the descending right slope.",
      approach: "Three logarithmic binary searches keep API calls well under 100.",
      code: "def findInMountainArray(target, mountain_arr):\n    n = mountain_arr.length()\n    lo, hi = 0, n - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if mountain_arr.get(mid) < mountain_arr.get(mid + 1):\n            lo = mid + 1\n        else:\n            hi = mid\n    peak = lo\n\n    def bsearch(l, r, asc):\n        while l <= r:\n            mid = (l + r) // 2\n            val = mountain_arr.get(mid)\n            if val == target:\n                return mid\n            if (val < target) == asc:\n                l = mid + 1\n            else:\n                r = mid - 1\n        return -1\n\n    left_res = bsearch(0, peak, True)\n    return left_res if left_res != -1 else bsearch(peak + 1, n - 1, False)",
      code_cpp: "int findInMountainArray(int target, MountainArray& mountainArr) {\n    int n = mountainArr.length();\n    int lo = 0, hi = n - 1;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (mountainArr.get(mid) < mountainArr.get(mid + 1)) lo = mid + 1;\n        else hi = mid;\n    }\n    int peak = lo;\n\n    auto bsearch = [&](int l, int r, bool asc) {\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            int val = mountainArr.get(mid);\n            if (val == target) return mid;\n            if ((val < target) == asc) l = mid + 1;\n            else r = mid - 1;\n        }\n        return -1;\n    };\n\n    int leftRes = bsearch(0, peak, true);\n    return leftRes != -1 ? leftRes : bsearch(peak + 1, n - 1, false);\n}",
      time_complexity: "O(log N) — three binary searches",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 74,
    title: "Search a 2D Matrix",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/search-a-2d-matrix/",
    description_summary: "Search for target in an m x n matrix where rows are sorted and each row's first integer exceeds the previous row's last integer.",
    solution: {
      intuition: "Because every row continues smoothly from the previous row, the entire m x n grid is just one sorted 1D array of length m * n! Map flat index mid to (mid // n, mid % n).",
      approach: "Single virtual-1D binary search in O(log(m * n)) time and O(1) space.",
      code: "def searchMatrix(matrix, target):\n    m, n = len(matrix), len(matrix[0])\n    lo, hi = 0, m * n - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        val = matrix[mid // n][mid % n]\n        if val == target:\n            return True\n        if val < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return False",
      code_cpp: "bool searchMatrix(vector<vector<int>>& matrix, int target) {\n    int m = matrix.size(), n = matrix[0].size();\n    int lo = 0, hi = m * n - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        int val = matrix[mid / n][mid % n];\n        if (val == target) return true;\n        if (val < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return false;\n}",
      time_complexity: "O(log(m * n)) — single binary search",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 240,
    title: "Search a 2D Matrix II",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/search-a-2d-matrix-ii/",
    description_summary: "Search for target in an m x n matrix where each row is sorted left-to-right and each column is sorted top-to-bottom.",
    solution: {
      intuition: "Start at the top-right corner! From there, moving left strictly decreases values and moving down strictly increases values—like a Binary Search Tree root. Eliminate an entire row or column on every comparison.",
      approach: "Staircase search from top-right runs in O(m + n) without binary searching every row.",
      code: "def searchMatrix(matrix, target):\n    m, n = len(matrix), len(matrix[0])\n    r, c = 0, n - 1\n    while r < m and c >= 0:\n        val = matrix[r][c]\n        if val == target:\n            return True\n        if val > target:\n            c -= 1\n        else:\n            r += 1\n    return False",
      code_cpp: "bool searchMatrix(vector<vector<int>>& matrix, int target) {\n    int m = matrix.size(), n = matrix[0].size();\n    int r = 0, c = n - 1;\n    while (r < m && c >= 0) {\n        int val = matrix[r][c];\n        if (val == target) return true;\n        if (val > target) c--;\n        else r++;\n    }\n    return false;\n}",
      time_complexity: "O(m + n) — at most m steps down and n steps left",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1901,
    title: "Find a Peak Element II",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/find-a-peak-element-ii/",
    description_summary: "Find any cell [r, c] in a 2D grid that is strictly greater than its four cardinal neighbors in O(m log n) or O(n log m) time.",
    solution: {
      intuition: "Binary search on columns. At middle column mid, find its global row maximum r. That cell already beats its top and bottom neighbors; if a left or right neighbor is still bigger, step into that half because climbing higher guarantees a 2D peak.",
      approach: "Binary search across columns scanning O(m) per column to locate the column max.",
      code: "def findPeakGrid(mat):\n    m, n = len(mat), len(mat[0])\n    lo, hi = 0, n - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        best_r = max(range(m), key=lambda r: mat[r][mid])\n        left_val = mat[best_r][mid - 1] if mid > 0 else -1\n        right_val = mat[best_r][mid + 1] if mid + 1 < n else -1\n        cur = mat[best_r][mid]\n        if cur > left_val and cur > right_val:\n            return [best_r, mid]\n        if right_val > cur:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return [-1, -1]",
      code_cpp: "vector<int> findPeakGrid(vector<vector<int>>& mat) {\n    int m = mat.size(), n = mat[0].size();\n    int lo = 0, hi = n - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        int bestR = 0;\n        for (int r = 1; r < m; ++r) {\n            if (mat[r][mid] > mat[bestR][mid]) bestR = r;\n        }\n        int leftVal = mid > 0 ? mat[bestR][mid - 1] : -1;\n        int rightVal = mid + 1 < n ? mat[bestR][mid + 1] : -1;\n        int cur = mat[bestR][mid];\n        if (cur > leftVal && cur > rightVal) return {bestR, mid};\n        if (rightVal > cur) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return {-1, -1};\n}",
      time_complexity: "O(m log n) — binary search columns with O(m) row-max scan",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 981,
    title: "Time Based Key-Value Store",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/time-based-key-value-store/",
    description_summary: "Implement a key-value store supporting set(key, value, timestamp) and get(key, timestamp) returning the value with largest timestamp <= query.",
    solution: {
      intuition: "Because set timestamps arrive strictly increasing, each key's list of (timestamp, value) pairs is already sorted! Use upper-bound binary search to locate the latest timestamp <= target.",
      approach: "Hash map of sorted append-only lists queried with binary search in O(log N).",
      code: "from collections import defaultdict\n\nclass TimeMap:\n    def __init__(self):\n        self.store = defaultdict(list)\n\n    def set(self, key: str, value: str, timestamp: int) -> None:\n        self.store[key].append((timestamp, value))\n\n    def get(self, key: str, timestamp: int) -> str:\n        arr = self.store.get(key)\n        if not arr:\n            return \"\"\n        lo, hi = 0, len(arr) - 1\n        ans = \"\"\n        while lo <= hi:\n            mid = (lo + hi) // 2\n            if arr[mid][0] <= timestamp:\n                ans = arr[mid][1]\n                lo = mid + 1\n            else:\n                hi = mid - 1\n        return ans",
      code_cpp: "class TimeMap {\n    unordered_map<string, vector<pair<int, string>>> store;\npublic:\n    TimeMap() {}\n\n    void set(string key, string value, int timestamp) {\n        store[key].emplace_back(timestamp, value);\n    }\n\n    string get(string key, int timestamp) {\n        auto it = store.find(key);\n        if (it == store.end()) return \"\";\n        const auto& arr = it->second;\n        int lo = 0, hi = (int)arr.size() - 1;\n        string ans;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (arr[mid].first <= timestamp) {\n                ans = arr[mid].second;\n                lo = mid + 1;\n            } else {\n                hi = mid - 1;\n            }\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(1) set, O(log N) get",
      space_complexity: "O(N) — stores all set entries"
    }
  },
  {
    id: 4,
    title: "Median of Two Sorted Arrays",
    concept: "Binary Search",
    subtopic: "Bounds",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    description_summary: "Find the median of two sorted arrays of sizes m and n in O(log(min(m, n))) time.",
    solution: {
      intuition: "Instead of merging, partition BOTH arrays so the combined left half has (m + n + 1) // 2 elements and every element on the left <= every element on the right (A_left <= B_right and B_left <= A_right). Binary search the cut point on the smaller array.",
      approach: "Merging takes O(m + n). Binary searching the partition index on the shorter array achieves O(log(min(m, n))).",
      code: "def findMedianSortedArrays(nums1, nums2):\n    if len(nums1) > len(nums2):\n        nums1, nums2 = nums2, nums1\n    m, n = len(nums1), len(nums2)\n    half = (m + n + 1) // 2\n    lo, hi = 0, m\n    while lo <= hi:\n        i = (lo + hi) // 2\n        j = half - i\n        a_left = nums1[i - 1] if i > 0 else float('-inf')\n        a_right = nums1[i] if i < m else float('inf')\n        b_left = nums2[j - 1] if j > 0 else float('-inf')\n        b_right = nums2[j] if j < n else float('inf')\n        if a_left <= b_right and b_left <= a_right:\n            if (m + n) % 2 == 1:\n                return float(max(a_left, b_left))\n            return (max(a_left, b_left) + min(a_right, b_right)) / 2.0\n        if a_left > b_right:\n            hi = i - 1\n        else:\n            lo = i + 1\n    return 0.0",
      code_cpp: "double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {\n    if (nums1.size() > nums2.size()) swap(nums1, nums2);\n    int m = nums1.size(), n = nums2.size();\n    int half = (m + n + 1) / 2;\n    int lo = 0, hi = m;\n    while (lo <= hi) {\n        int i = lo + (hi - lo) / 2;\n        int j = half - i;\n        int aLeft = i > 0 ? nums1[i - 1] : INT_MIN;\n        int aRight = i < m ? nums1[i] : INT_MAX;\n        int bLeft = j > 0 ? nums2[j - 1] : INT_MIN;\n        int bRight = j < n ? nums2[j] : INT_MAX;\n        if (aLeft <= bRight && bLeft <= aRight) {\n            if ((m + n) % 2 == 1) return max(aLeft, bLeft);\n            return (max(aLeft, bLeft) + min(aRight, bRight)) / 2.0;\n        }\n        if (aLeft > bRight) hi = i - 1;\n        else lo = i + 1;\n    }\n    return 0.0;\n}",
      time_complexity: "O(log(min(m, n))) — binary search on shorter array",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 33,
    title: "Search in Rotated Sorted Array",
    concept: "Binary Search",
    subtopic: "Rotated arrays",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    description_summary: "Search for target in a distinct rotated sorted array in O(log N) time.",
    solution: {
      intuition: "Cutting a rotated sorted array in half guarantees that AT LEAST ONE half ([lo..mid] or [mid..hi]) is cleanly sorted. Check if target lies inside the sorted half; if yes go there, otherwise go to the other half.",
      approach: "Identify the sorted half at each midpoint and narrow the range logarithmically.",
      code: "def search(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[lo] <= nums[mid]:\n            if nums[lo] <= target < nums[mid]:\n                hi = mid - 1\n            else:\n                lo = mid + 1\n        else:\n            if nums[mid] < target <= nums[hi]:\n                lo = mid + 1\n            else:\n                hi = mid - 1\n    return -1",
      code_cpp: "int search(vector<int>& nums, int target) {\n    int lo = 0, hi = (int)nums.size() - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (nums[mid] == target) return mid;\n        if (nums[lo] <= nums[mid]) {\n            if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;\n            else lo = mid + 1;\n        } else {\n            if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;\n            else hi = mid - 1;\n        }\n    }\n    return -1;\n}",
      time_complexity: "O(log N) — binary search",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 81,
    title: "Search in Rotated Sorted Array II",
    concept: "Binary Search",
    subtopic: "Rotated arrays",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/",
    description_summary: "Search for target in a rotated sorted array that may contain duplicates.",
    solution: {
      intuition: "Duplicates break sorted-half detection only when nums[lo] == nums[mid] == nums[hi] (e.g., [1, 0, 1, 1, 1]). When that happens and nums[mid] != target, safely shrink both ends inward by 1 and keep going.",
      approach: "Same as LC 33 with an extra duplicate-trimming guard when lo, mid, and hi tie.",
      code: "def search(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return True\n        if nums[lo] == nums[mid] == nums[hi]:\n            lo += 1\n            hi -= 1\n        elif nums[lo] <= nums[mid]:\n            if nums[lo] <= target < nums[mid]:\n                hi = mid - 1\n            else:\n                lo = mid + 1\n        else:\n            if nums[mid] < target <= nums[hi]:\n                lo = mid + 1\n            else:\n                hi = mid - 1\n    return False",
      code_cpp: "bool search(vector<int>& nums, int target) {\n    int lo = 0, hi = (int)nums.size() - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (nums[mid] == target) return true;\n        if (nums[lo] == nums[mid] && nums[mid] == nums[hi]) {\n            lo++;\n            hi--;\n        } else if (nums[lo] <= nums[mid]) {\n            if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;\n            else lo = mid + 1;\n        } else {\n            if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;\n            else hi = mid - 1;\n        }\n    }\n    return false;\n}",
      time_complexity: "O(log N) average, O(N) worst case with all duplicates",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 153,
    title: "Find Minimum in Rotated Sorted Array",
    concept: "Binary Search",
    subtopic: "Rotated arrays",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    description_summary: "Find the minimum element of a rotated sorted array with unique elements in O(log N) time.",
    solution: {
      intuition: "Compare nums[mid] against nums[hi]. If nums[mid] > nums[hi], the rotation pivot (and minimum) MUST lie strictly to the right of mid; otherwise mid itself could be the minimum so pull hi = mid.",
      approach: "Binary search comparing midpoint to right endpoint.",
      code: "def findMin(nums):\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] > nums[hi]:\n            lo = mid + 1\n        else:\n            hi = mid\n    return nums[lo]",
      code_cpp: "int findMin(vector<int>& nums) {\n    int lo = 0, hi = (int)nums.size() - 1;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (nums[mid] > nums[hi]) lo = mid + 1;\n        else hi = mid;\n    }\n    return nums[lo];\n}",
      time_complexity: "O(log N) — binary search",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 154,
    title: "Find Minimum in Rotated Sorted Array II",
    concept: "Binary Search",
    subtopic: "Rotated arrays",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/",
    description_summary: "Find the minimum element of a rotated sorted array that may contain duplicates.",
    solution: {
      intuition: "When nums[mid] == nums[hi], we cannot tell which side holds the pivot—but dropping hi by 1 is safe because nums[mid] still preserves a copy of that value.",
      approach: "Compare nums[mid] vs nums[hi], shrinking hi -= 1 on equality.",
      code: "def findMin(nums):\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] > nums[hi]:\n            lo = mid + 1\n        elif nums[mid] < nums[hi]:\n            hi = mid\n        else:\n            hi -= 1\n    return nums[lo]",
      code_cpp: "int findMin(vector<int>& nums) {\n    int lo = 0, hi = (int)nums.size() - 1;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (nums[mid] > nums[hi]) lo = mid + 1;\n        else if (nums[mid] < nums[hi]) hi = mid;\n        else hi--;\n    }\n    return nums[lo];\n}",
      time_complexity: "O(log N) average, O(N) worst case with duplicates",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 875,
    title: "Koko Eating Bananas",
    concept: "Binary Search",
    subtopic: "Answer-space search",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/koko-eating-bananas/",
    description_summary: "Find the minimum integer eating speed k (bananas/hour) so Koko finishes all banana piles within h hours.",
    solution: {
      intuition: "Speed k is monotonic: if speed k finishes in <= h hours, every faster speed also works. Binary search the answer range [1, max(piles)] for the smallest feasible speed.",
      approach: "Answer-space binary search with ceil(p / k) feasibility check in O(N log M).",
      code: "def minEatingSpeed(piles, h):\n    lo, hi = 1, max(piles)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        hours = sum((p + mid - 1) // mid for p in piles)\n        if hours <= h:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo",
      code_cpp: "int minEatingSpeed(vector<int>& piles, int h) {\n    int lo = 1, hi = *max_element(piles.begin(), piles.end());\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        long long hours = 0;\n        for (int p : piles) hours += (p + mid - 1) / mid;\n        if (hours <= h) hi = mid;\n        else lo = mid + 1;\n    }\n    return lo;\n}",
      time_complexity: "O(N log M) — N piles, M = max(piles)",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1011,
    title: "Capacity To Ship Packages Within D Days",
    concept: "Binary Search",
    subtopic: "Answer-space search",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
    description_summary: "Find the least ship weight capacity needed to ship all packages in order within days days.",
    solution: {
      intuition: "The ship must carry at least max(weights) and never needs more than sum(weights). For any candidate capacity, greedily pack days in order and binary search for the smallest capacity taking <= days.",
      approach: "Binary search on [max(weights), sum(weights)] with greedy linear simulation.",
      code: "def shipWithinDays(weights, days):\n    lo, hi = max(weights), sum(weights)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        used_days, cur = 1, 0\n        for w in weights:\n            if cur + w > mid:\n                used_days += 1\n                cur = 0\n            cur += w\n        if used_days <= days:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo",
      code_cpp: "int shipWithinDays(vector<int>& weights, int days) {\n    int lo = *max_element(weights.begin(), weights.end());\n    int hi = accumulate(weights.begin(), weights.end(), 0);\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        int usedDays = 1, cur = 0;\n        for (int w : weights) {\n            if (cur + w > mid) {\n                usedDays++;\n                cur = 0;\n            }\n            cur += w;\n        }\n        if (usedDays <= days) hi = mid;\n        else lo = mid + 1;\n    }\n    return lo;\n}",
      time_complexity: "O(N log(sum(weights))) — binary search with linear check",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1482,
    title: "Minimum Number of Days to Make m Bouquets",
    concept: "Binary Search",
    subtopic: "Answer-space search",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/",
    description_summary: "Find the minimum day when m bouquets of k adjacent bloomed flowers can be formed, or -1 if impossible.",
    solution: {
      intuition: "Waiting more days only blooms more flowers (monotonic!). For a candidate day d, scan bloomDay once and count how many adjacent k-blocks are ready; binary search [min(bloomDay), max(bloomDay)].",
      approach: "Guard m * k > len(bloomDay), then binary search day d with greedy adjacent streak counting.",
      code: "def minDays(bloomDay, m, k):\n    if m * k > len(bloomDay):\n        return -1\n    lo, hi = min(bloomDay), max(bloomDay)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        bouquets = adj = 0\n        for d in bloomDay:\n            if d <= mid:\n                adj += 1\n                if adj == k:\n                    bouquets += 1\n                    adj = 0\n            else:\n                adj = 0\n        if bouquets >= m:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo",
      code_cpp: "int minDays(vector<int>& bloomDay, int m, int k) {\n    if (1LL * m * k > (long long)bloomDay.size()) return -1;\n    int lo = *min_element(bloomDay.begin(), bloomDay.end());\n    int hi = *max_element(bloomDay.begin(), bloomDay.end());\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        int bouquets = 0, adj = 0;\n        for (int d : bloomDay) {\n            if (d <= mid) {\n                if (++adj == k) {\n                    bouquets++;\n                    adj = 0;\n                }\n            } else {\n                adj = 0;\n            }\n        }\n        if (bouquets >= m) hi = mid;\n        else lo = mid + 1;\n    }\n    return lo;\n}",
      time_complexity: "O(N log(max(bloomDay))) — binary search on days",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1283,
    title: "Find the Smallest Divisor Given a Threshold",
    concept: "Binary Search",
    subtopic: "Answer-space search",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/",
    description_summary: "Find the smallest positive divisor such that sum(ceil(nums[i] / divisor)) <= threshold.",
    solution: {
      intuition: "Larger divisors produce smaller ceiling quotients. Binary search [1, max(nums)] for the smallest divisor whose ceiling-division sum is <= threshold.",
      approach: "Answer-space binary search with integer ceiling division (x + d - 1) // d.",
      code: "def smallestDivisor(nums, threshold):\n    lo, hi = 1, max(nums)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        total = sum((x + mid - 1) // mid for x in nums)\n        if total <= threshold:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo",
      code_cpp: "int smallestDivisor(vector<int>& nums, int threshold) {\n    int lo = 1, hi = *max_element(nums.begin(), nums.end());\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        long long total = 0;\n        for (int x : nums) total += (x + mid - 1) / mid;\n        if (total <= threshold) hi = mid;\n        else lo = mid + 1;\n    }\n    return lo;\n}",
      time_complexity: "O(N log(max(nums))) — binary search over divisor space",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 410,
    title: "Split Array Largest Sum",
    concept: "Binary Search",
    subtopic: "Answer-space search",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/split-array-largest-sum/",
    description_summary: "Split nums into k non-empty contiguous subarrays to minimize the largest subarray sum.",
    solution: {
      intuition: "Flip the question: 'Given a maximum subarray budget B, how many splits do we need?' Smaller budgets need more splits. Binary search B in [max(nums), sum(nums)] for the smallest budget needing <= k subarrays.",
      approach: "Identical to Painter's Partition / Capacity To Ship Packages: answer-space binary search in O(N log S).",
      code: "def splitArray(nums, k):\n    lo, hi = max(nums), sum(nums)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        parts, cur = 1, 0\n        for x in nums:\n            if cur + x > mid:\n                parts += 1\n                cur = 0\n            cur += x\n        if parts <= k:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo",
      code_cpp: "int splitArray(vector<int>& nums, int k) {\n    int lo = *max_element(nums.begin(), nums.end());\n    int hi = accumulate(nums.begin(), nums.end(), 0);\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        int parts = 1, cur = 0;\n        for (int x : nums) {\n            if (cur + x > mid) {\n                parts++;\n                cur = 0;\n            }\n            cur += x;\n        }\n        if (parts <= k) hi = mid;\n        else lo = mid + 1;\n    }\n    return lo;\n}",
      time_complexity: "O(N log(sum(nums))) — binary search with greedy partition check",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1552,
    title: "Magnetic Force Between Two Balls",
    concept: "Binary Search",
    subtopic: "Answer-space search",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/magnetic-force-between-two-balls/",
    description_summary: "Place m balls into given basket positions to maximize the minimum magnetic distance between any two balls.",
    solution: {
      intuition: "Sort basket positions. If minimum gap d is achievable, every smaller gap is also achievable. Test gap d greedily by placing the first ball at position[0] and each next ball at the earliest position >= last + d.",
      approach: "Aggressive Cows pattern: sort + binary search on distance [1, pos[-1] - pos[0]].",
      code: "def maxDistance(position, m):\n    position.sort()\n    lo, hi = 1, position[-1] - position[0]\n    while lo < hi:\n        mid = (lo + hi + 1) // 2\n        placed, last = 1, position[0]\n        for p in position[1:]:\n            if p - last >= mid:\n                placed += 1\n                last = p\n                if placed == m:\n                    break\n        if placed >= m:\n            lo = mid\n        else:\n            hi = mid - 1\n    return lo",
      code_cpp: "int maxDistance(vector<int>& position, int m) {\n    sort(position.begin(), position.end());\n    int lo = 1, hi = position.back() - position.front();\n    while (lo < hi) {\n        int mid = lo + (hi - lo + 1) / 2;\n        int placed = 1, last = position[0];\n        for (int i = 1; i < (int)position.size(); ++i) {\n            if (position[i] - last >= mid) {\n                placed++;\n                last = position[i];\n                if (placed == m) break;\n            }\n        }\n        if (placed >= m) lo = mid;\n        else hi = mid - 1;\n    }\n    return lo;\n}",
      time_complexity: "O(N log N + N log D) — sort plus binary search on max gap D",
      space_complexity: "O(1) — in-place sort"
    }
  },
  {
    id: 2064,
    title: "Minimized Maximum of Products Distributed to Any Store",
    concept: "Binary Search",
    subtopic: "Answer-space search",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimized-maximum-of-products-distributed-to-any-store/",
    description_summary: "Distribute all product quantities across n stores (each store gets at most one product type) to minimize the maximum quantity given to any store.",
    solution: {
      intuition: "If each store is capped at x items, product type q needs ceil(q / x) stores. Binary search x in [1, max(quantities)] for the smallest cap whose total required stores <= n.",
      approach: "Answer-space binary search summing ceil(q / mid) <= n.",
      code: "def minimizedMaximum(n, quantities):\n    lo, hi = 1, max(quantities)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        stores = sum((q + mid - 1) // mid for q in quantities)\n        if stores <= n:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo",
      code_cpp: "int minimizedMaximum(int n, vector<int>& quantities) {\n    int lo = 1, hi = *max_element(quantities.begin(), quantities.end());\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        long long stores = 0;\n        for (int q : quantities) stores += (q + mid - 1) / mid;\n        if (stores <= n) hi = mid;\n        else lo = mid + 1;\n    }\n    return lo;\n}",
      time_complexity: "O(M log(max(quantities))) — M product types",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 2226,
    title: "Maximum Candies Allocated to K Children",
    concept: "Binary Search",
    subtopic: "Answer-space search",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximum-candies-allocated-to-k-children/",
    description_summary: "Divide candy piles into sub-piles so k children each get the exact same number of candies; maximize candies per child.",
    solution: {
      intuition: "If every child gets c candies, pile p yields p // c equal servings. Binary search c in [0, max(candies)] (upper-mid bias) for the largest c yielding at least k servings.",
      approach: "Upper-bound answer-space binary search on [0, max(candies)].",
      code: "def maximumCandies(candies, k):\n    lo, hi = 0, max(candies)\n    while lo < hi:\n        mid = (lo + hi + 1) // 2\n        servings = sum(c // mid for c in candies)\n        if servings >= k:\n            lo = mid\n        else:\n            hi = mid - 1\n    return lo",
      code_cpp: "int maximumCandies(vector<int>& candies, long long k) {\n    int lo = 0, hi = *max_element(candies.begin(), candies.end());\n    while (lo < hi) {\n        int mid = lo + (hi - lo + 1) / 2;\n        long long servings = 0;\n        for (int c : candies) servings += c / mid;\n        if (servings >= k) lo = mid;\n        else hi = mid - 1;\n    }\n    return lo;\n}",
      time_complexity: "O(N log(max(candies))) — binary search",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 2187,
    title: "Minimum Time to Complete Trips",
    concept: "Binary Search",
    subtopic: "Answer-space search",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-time-to-complete-trips/",
    description_summary: "Given bus trip durations time[i], find the minimum time required for all buses together to complete at least totalTrips.",
    solution: {
      intuition: "In T units of time, bus i completes T // time[i] trips. Total trips strictly grows with T, so binary search T in [1, min(time) * totalTrips].",
      approach: "Answer-space binary search summing t // dur >= totalTrips.",
      code: "def minimumTime(time, totalTrips):\n    lo, hi = 1, min(time) * totalTrips\n    while lo < hi:\n        mid = (lo + hi) // 2\n        trips = sum(mid // t for t in time)\n        if trips >= totalTrips:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo",
      code_cpp: "long long minimumTime(vector<int>& time, int totalTrips) {\n    long long lo = 1;\n    long long hi = 1LL * *min_element(time.begin(), time.end()) * totalTrips;\n    while (lo < hi) {\n        long long mid = lo + (hi - lo) / 2;\n        long long trips = 0;\n        for (int t : time) trips += mid / t;\n        if (trips >= totalTrips) hi = mid;\n        else lo = mid + 1;\n    }\n    return lo;\n}",
      time_complexity: "O(N log(min(time) * totalTrips)) — binary search",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1870,
    title: "Minimum Speed to Arrive on Time",
    concept: "Binary Search",
    subtopic: "Answer-space search",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-speed-to-arrive-on-time/",
    description_summary: "Find the minimum integer train speed to travel all segments (waiting for integer hours between trains except the last) within hour hours.",
    solution: {
      intuition: "All segments except the last round up to an integer hour via ceil(d / v), while the last segment uses exact float d / v. Binary search speed v in [1, 10^7].",
      approach: "Guard hour <= len(dist) - 1, then binary search speed in [1, 10_000_000].",
      code: "import math\n\ndef minSpeedOnTime(dist, hour):\n    if hour <= len(dist) - 1:\n        return -1\n    lo, hi = 1, 10**7\n    while lo < hi:\n        mid = (lo + hi) // 2\n        total = sum(math.ceil(d / mid) for d in dist[:-1]) + dist[-1] / mid\n        if total <= hour:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo",
      code_cpp: "int minSpeedOnTime(vector<int>& dist, double hour) {\n    int n = dist.size();\n    if (hour <= (double)(n - 1)) return -1;\n    int lo = 1, hi = 10000000;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        double total = 0.0;\n        for (int i = 0; i < n - 1; ++i) {\n            total += (dist[i] + mid - 1) / mid;\n        }\n        total += (double)dist.back() / mid;\n        if (total <= hour) hi = mid;\n        else lo = mid + 1;\n    }\n    return lo;\n}",
      time_complexity: "O(N log(10^7)) — binary search over speed bounds",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1539,
    title: "Kth Missing Positive Number",
    concept: "Binary Search",
    subtopic: "Answer-space search",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/kth-missing-positive-number/",
    description_summary: "Given a strictly increasing array of positive integers, return the kth positive integer missing from it.",
    solution: {
      intuition: "At index i, if nothing were missing the value would be i + 1; so exactly (arr[i] - (i + 1)) positive integers are missing before index i! Binary search for the first index where missing >= k, then answer is lo + k.",
      approach: "Linear scan takes O(N). Binary search on missing count finds the insertion boundary in O(log N).",
      code: "def findKthPositive(arr, k):\n    lo, hi = 0, len(arr)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        missing = arr[mid] - (mid + 1)\n        if missing < k:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo + k",
      code_cpp: "int findKthPositive(vector<int>& arr, int k) {\n    int lo = 0, hi = arr.size();\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        int missing = arr[mid] - (mid + 1);\n        if (missing < k) lo = mid + 1;\n        else hi = mid;\n    }\n    return lo + k;\n}",
      time_complexity: "O(log N) — binary search",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 378,
    title: "Kth Smallest Element in a Sorted Matrix",
    concept: "Binary Search",
    subtopic: "Answer-space search",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/",
    description_summary: "Find the kth smallest element in an n x n matrix whose rows and columns are sorted in ascending order.",
    solution: {
      intuition: "Binary search the VALUE range [matrix[0][0], matrix[-1][-1]]. For any candidate value mid, count how many matrix elements are <= mid in O(n) via a bottom-left staircase walk, and find the smallest value with count >= k.",
      approach: "Value-range binary search + O(N) staircase counting avoids min-heap memory.",
      code: "def kthSmallest(matrix, k):\n    n = len(matrix)\n    def count_le(x):\n        r, c = n - 1, 0\n        cnt = 0\n        while r >= 0 and c < n:\n            if matrix[r][c] <= x:\n                cnt += r + 1\n                c += 1\n            else:\n                r -= 1\n        return cnt\n\n    lo, hi = matrix[0][0], matrix[-1][-1]\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if count_le(mid) >= k:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo",
      code_cpp: "int kthSmallest(vector<vector<int>>& matrix, int k) {\n    int n = matrix.size();\n    auto countLE = [&](int x) {\n        int r = n - 1, c = 0, cnt = 0;\n        while (r >= 0 && c < n) {\n            if (matrix[r][c] <= x) {\n                cnt += r + 1;\n                c++;\n            } else {\n                r--;\n            }\n        }\n        return cnt;\n    };\n\n    int lo = matrix[0][0], hi = matrix[n - 1][n - 1];\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (countLE(mid) >= k) hi = mid;\n        else lo = mid + 1;\n    }\n    return lo;\n}",
      time_complexity: "O(N log(Max - Min)) — N staircase steps per binary search iteration",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 668,
    title: "Kth Smallest Number in Multiplication Table",
    concept: "Binary Search",
    subtopic: "Answer-space search",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/",
    description_summary: "Find the kth smallest number in an m x n multiplication table.",
    solution: {
      intuition: "In row i (1-indexed), the entries are i, 2i, ..., ni, so the count of entries <= x in row i is simply min(x // i, n). Sum across all m rows and binary search x in [1, m * n].",
      approach: "Value-space binary search with O(m) rank counting.",
      code: "def findKthNumber(m, n, k):\n    lo, hi = 1, m * n\n    while lo < hi:\n        mid = (lo + hi) // 2\n        cnt = sum(min(mid // i, n) for i in range(1, m + 1))\n        if cnt >= k:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo",
      code_cpp: "int findKthNumber(int m, int n, int k) {\n    int lo = 1, hi = m * n;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        int cnt = 0;\n        for (int i = 1; i <= m; ++i) {\n            cnt += min(mid / i, n);\n        }\n        if (cnt >= k) hi = mid;\n        else lo = mid + 1;\n    }\n    return lo;\n}",
      time_complexity: "O(m log(m * n)) — binary search with O(m) count",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 719,
    title: "Find K-th Smallest Pair Distance",
    concept: "Binary Search",
    subtopic: "Answer-space search",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/find-k-th-smallest-pair-distance/",
    description_summary: "Return the kth smallest absolute difference |nums[i] - nums[j]| among all pairs i < j.",
    solution: {
      intuition: "Sort nums first. For any candidate distance d, count how many pairs have (nums[right] - nums[left] <= d) in O(N) using a sliding two-pointer sweep, and binary search d in [0, nums[-1] - nums[0]].",
      approach: "Sorting + value-space binary search with two-pointer pair counting.",
      code: "def smallestDistancePair(nums, k):\n    nums.sort()\n    n = len(nums)\n    def pairs_le(d):\n        left = 0\n        cnt = 0\n        for right in range(n):\n            while nums[right] - nums[left] > d:\n                left += 1\n            cnt += right - left\n        return cnt\n\n    lo, hi = 0, nums[-1] - nums[0]\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if pairs_le(mid) >= k:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo",
      code_cpp: "int smallestDistancePair(vector<int>& nums, int k) {\n    sort(nums.begin(), nums.end());\n    int n = nums.size();\n    auto pairsLE = [&](int d) {\n        int left = 0, cnt = 0;\n        for (int right = 0; right < n; ++right) {\n            while (nums[right] - nums[left] > d) left++;\n            cnt += right - left;\n        }\n        return cnt;\n    };\n\n    int lo = 0, hi = nums.back() - nums.front();\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (pairsLE(mid) >= k) hi = mid;\n        else lo = mid + 1;\n    }\n    return lo;\n}",
      time_complexity: "O(N log N + N log D) — sort plus binary search over max spread D",
      space_complexity: "O(1) — in-place sort"
    }
  }
);
