window.DSA_PROBLEMS.push(
  {
    id: 912,
    title: "Sort an Array",
    concept: "Sorting",
    subtopic: "Merge sort",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/sort-an-array/",
    description_summary: "Sort an integer array in ascending order in O(N log N) worst-case time without built-in sort functions.",
    solution: {
      intuition: "Divide the array in half recursively until single-element pieces (trivially sorted), then zip adjacent sorted halves back together in linear time.",
      approach: "Top-down Merge Sort guarantees strict O(N log N) worst-case time unlike naive Quicksort.",
      code: "def sortArray(nums):\n    if len(nums) <= 1:\n        return nums\n    mid = len(nums) // 2\n    left = sortArray(nums[:mid])\n    right = sortArray(nums[mid:])\n    merged = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            merged.append(left[i])\n            i += 1\n        else:\n            merged.append(right[j])\n            j += 1\n    merged.extend(left[i:])\n    merged.extend(right[j:])\n    return merged",
      code_cpp: "vector<int> sortArray(vector<int>& nums) {\n    vector<int> tmp(nums.size());\n    auto mergeSort = [&](auto& self, int lo, int hi) -> void {\n        if (hi - lo <= 1) return;\n        int mid = lo + (hi - lo) / 2;\n        self(self, lo, mid);\n        self(self, mid, hi);\n        int i = lo, j = mid, k = lo;\n        while (i < mid && j < hi) {\n            tmp[k++] = (nums[i] <= nums[j]) ? nums[i++] : nums[j++];\n        }\n        while (i < mid) tmp[k++] = nums[i++];\n        while (j < hi) tmp[k++] = nums[j++];\n        for (int p = lo; p < hi; ++p) nums[p] = tmp[p];\n    };\n    mergeSort(mergeSort, 0, nums.size());\n    return nums;\n}",
      time_complexity: "O(N log N) — guaranteed across all inputs",
      space_complexity: "O(N) — auxiliary merge buffers"
    }
  },
  {
    id: 88,
    title: "Merge Sorted Array",
    concept: "Sorting",
    subtopic: "Merge sort",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/merge-sorted-array/",
    description_summary: "Merge sorted array nums2 into nums1 in-place, where nums1 has trailing zero buffer space of length n.",
    solution: {
      intuition: "Merging from the front overwrites unread elements in nums1. Merging from the BACK places the largest remaining element into the empty trailing slots safely in one pass!",
      approach: "Reverse three-pointer merge into nums1[m + n - 1 .. 0] in O(1) extra space.",
      code: "def merge(nums1, m, nums2, n):\n    i, j, k = m - 1, n - 1, m + n - 1\n    while j >= 0:\n        if i >= 0 and nums1[i] > nums2[j]:\n            nums1[k] = nums1[i]\n            i -= 1\n        else:\n            nums1[k] = nums2[j]\n            j -= 1\n        k -= 1",
      code_cpp: "void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {\n    int i = m - 1, j = n - 1, k = m + n - 1;\n    while (j >= 0) {\n        if (i >= 0 && nums1[i] > nums2[j]) {\n            nums1[k--] = nums1[i--];\n        } else {\n            nums1[k--] = nums2[j--];\n        }\n    }\n}",
      time_complexity: "O(m + n) — single backward pass",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 315,
    title: "Count of Smaller Numbers After Self",
    concept: "Sorting",
    subtopic: "Merge sort",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/count-of-smaller-numbers-after-self/",
    description_summary: "For each index i, return the count of smaller elements to its right.",
    solution: {
      intuition: "During Merge Sort, whenever a left-half element gets placed into the merged result, EVERY right-half element already moved ahead of it was smaller and originally stood to its right! Track how many right elements jumped ahead.",
      approach: "Merge sort over (value, original_index) pairs counting right-half jumps in O(N log N).",
      code: "def countSmaller(nums):\n    n = len(nums)\n    counts = [0] * n\n    arr = list(enumerate(nums))\n\n    def sort(lo, hi):\n        if hi - lo <= 1:\n            return arr[lo:hi]\n        mid = (lo + hi) // 2\n        left = sort(lo, mid)\n        right = sort(mid, hi)\n        merged = []\n        i = j = 0\n        right_taken = 0\n        while i < len(left) and j < len(right):\n            if right[j][1] < left[i][1]:\n                merged.append(right[j])\n                right_taken += 1\n                j += 1\n            else:\n                counts[left[i][0]] += right_taken\n                merged.append(left[i])\n                i += 1\n        while i < len(left):\n            counts[left[i][0]] += right_taken\n            merged.append(left[i])\n            i += 1\n        merged.extend(right[j:])\n        return merged\n\n    sort(0, n)\n    return counts",
      code_cpp: "vector<int> countSmaller(vector<int>& nums) {\n    int n = nums.size();\n    vector<int> counts(n, 0);\n    vector<pair<int, int>> arr(n), tmp(n);\n    for (int i = 0; i < n; ++i) arr[i] = {nums[i], i};\n\n    auto mergeSort = [&](auto& self, int lo, int hi) -> void {\n        if (hi - lo <= 1) return;\n        int mid = lo + (hi - lo) / 2;\n        self(self, lo, mid);\n        self(self, mid, hi);\n        int i = lo, j = mid, k = lo, rightTaken = 0;\n        while (i < mid && j < hi) {\n            if (arr[j].first < arr[i].first) {\n                rightTaken++;\n                tmp[k++] = arr[j++];\n            } else {\n                counts[arr[i].second] += rightTaken;\n                tmp[k++] = arr[i++];\n            }\n        }\n        while (i < mid) {\n            counts[arr[i].second] += rightTaken;\n            tmp[k++] = arr[i++];\n        }\n        while (j < hi) tmp[k++] = arr[j++];\n        for (int p = lo; p < hi; ++p) arr[p] = tmp[p];\n    };\n\n    mergeSort(mergeSort, 0, n);\n    return counts;\n}",
      time_complexity: "O(N log N) — merge sort inversion counting",
      space_complexity: "O(N) — index-value pairs and merge slices"
    }
  },
  {
    id: 493,
    title: "Reverse Pairs",
    concept: "Sorting",
    subtopic: "Merge sort",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/reverse-pairs/",
    description_summary: "Count pairs (i, j) with i < j and nums[i] > 2 * nums[j].",
    solution: {
      intuition: "Before merging two sorted halves, run a two-pointer pass: for each left element, advance right pointer j while left[i] > 2 * right[j]. Because both halves are sorted, j never resets!",
      approach: "Decouple counting (two pointers on sorted halves) from merging inside Merge Sort.",
      code: "def reversePairs(nums):\n    def sort_count(lo, hi):\n        if hi - lo <= 1:\n            return 0\n        mid = (lo + hi) // 2\n        cnt = sort_count(lo, mid) + sort_count(mid, hi)\n        j = mid\n        for i in range(lo, mid):\n            while j < hi and nums[i] > 2 * nums[j]:\n                j += 1\n            cnt += j - mid\n        nums[lo:hi] = sorted(nums[lo:hi])\n        return cnt\n    return sort_count(0, len(nums))",
      code_cpp: "int reversePairs(vector<int>& nums) {\n    vector<int> tmp(nums.size());\n    auto sortCount = [&](auto& self, int lo, int hi) -> int {\n        if (hi - lo <= 1) return 0;\n        int mid = lo + (hi - lo) / 2;\n        int cnt = self(self, lo, mid) + self(self, mid, hi);\n        int j = mid;\n        for (int i = lo; i < mid; ++i) {\n            while (j < hi && (long long)nums[i] > 2LL * nums[j]) j++;\n            cnt += j - mid;\n        }\n        merge(nums.begin() + lo, nums.begin() + mid,\n              nums.begin() + mid, nums.begin() + hi, tmp.begin() + lo);\n        copy(tmp.begin() + lo, tmp.begin() + hi, nums.begin() + lo);\n        return cnt;\n    };\n    return sortCount(sortCount, 0, nums.size());\n}",
      time_complexity: "O(N log N) — linear two-pointer count per merge level",
      space_complexity: "O(N) — temporary slice sorting"
    }
  },
  {
    id: 327,
    title: "Count of Range Sum",
    concept: "Sorting",
    subtopic: "Merge sort",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/count-of-range-sum/",
    description_summary: "Count the number of contiguous subarrays whose sum lies in [lower, upper].",
    solution: {
      intuition: "A subarray sum(i..j-1) is pref[j] - pref[i]. Inside Merge Sort on prefix sums, for each right prefix p_j, the valid left prefixes p_i satisfy lower <= p_j - p_i <= upper, forming a sliding window [k_low, k_high) on the sorted left half!",
      approach: "Build prefix sums, then count valid cross-half pairs during Merge Sort in O(N log N).",
      code: "def countRangeSum(nums, lower, upper):\n    pref = [0]\n    for x in nums:\n        pref.append(pref[-1] + x)\n\n    def sort_count(lo, hi):\n        if hi - lo <= 1:\n            return 0\n        mid = (lo + hi) // 2\n        cnt = sort_count(lo, mid) + sort_count(mid, hi)\n        k_lo = k_hi = mid\n        for left_val in pref[lo:mid]:\n            while k_lo < hi and pref[k_lo] - left_val < lower:\n                k_lo += 1\n            while k_hi < hi and pref[k_hi] - left_val <= upper:\n                k_hi += 1\n            cnt += k_hi - k_lo\n        pref[lo:hi] = sorted(pref[lo:hi])\n        return cnt\n\n    return sort_count(0, len(pref))",
      code_cpp: "int countRangeSum(vector<int>& nums, int lower, int upper) {\n    int n = nums.size();\n    vector<long long> pref(n + 1, 0), tmp(n + 1);\n    for (int i = 0; i < n; ++i) pref[i + 1] = pref[i] + nums[i];\n\n    auto sortCount = [&](auto& self, int lo, int hi) -> int {\n        if (hi - lo <= 1) return 0;\n        int mid = lo + (hi - lo) / 2;\n        int cnt = self(self, lo, mid) + self(self, mid, hi);\n        int kLo = mid, kHi = mid;\n        for (int i = lo; i < mid; ++i) {\n            while (kLo < hi && pref[kLo] - pref[i] < lower) kLo++;\n            while (kHi < hi && pref[kHi] - pref[i] <= upper) kHi++;\n            cnt += kHi - kLo;\n        }\n        merge(pref.begin() + lo, pref.begin() + mid,\n              pref.begin() + mid, pref.begin() + hi, tmp.begin() + lo);\n        copy(tmp.begin() + lo, tmp.begin() + hi, pref.begin() + lo);\n        return cnt;\n    };\n\n    return sortCount(sortCount, 0, n + 1);\n}",
      time_complexity: "O(N log N) — two-pointer sliding bounds per merge level",
      space_complexity: "O(N) — prefix sums array"
    }
  },
  {
    id: 148,
    title: "Sort List",
    concept: "Sorting",
    subtopic: "Merge sort",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/sort-list/",
    description_summary: "Sort a singly linked list in O(N log N) time.",
    solution: {
      intuition: "Merge Sort fits linked lists naturally because splitting at the middle uses fast/slow pointers and merging two sorted lists simply rewires next pointers without extra array allocation.",
      approach: "Find middle with fast/slow pointers, cut, recursively sort halves, and merge.",
      code: "def sortList(head):\n    if not head or not head.next:\n        return head\n    slow, fast = head, head.next\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n    mid = slow.next\n    slow.next = None\n    left = sortList(head)\n    right = sortList(mid)\n    dummy = cur = ListNode(0)\n    while left and right:\n        if left.val <= right.val:\n            cur.next = left\n            left = left.next\n        else:\n            cur.next = right\n            right = right.next\n        cur = cur.next\n    cur.next = left or right\n    return dummy.next",
      code_cpp: "ListNode* sortList(ListNode* head) {\n    if (!head || !head->next) return head;\n    ListNode* slow = head;\n    ListNode* fast = head->next;\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n    }\n    ListNode* mid = slow->next;\n    slow->next = nullptr;\n    ListNode* left = sortList(head);\n    ListNode* right = sortList(mid);\n    ListNode dummy(0);\n    ListNode* cur = &dummy;\n    while (left && right) {\n        if (left->val <= right->val) {\n            cur->next = left;\n            left = left->next;\n        } else {\n            cur->next = right;\n            right = right->next;\n        }\n        cur = cur->next;\n    }\n    cur->next = left ? left : right;\n    return dummy.next;\n}",
      time_complexity: "O(N log N) — balanced splits and linear merges",
      space_complexity: "O(log N) — recursion stack"
    }
  },
  {
    id: 215,
    title: "Kth Largest Element in an Array",
    concept: "Sorting",
    subtopic: "Quick sort",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    description_summary: "Find the kth largest element in an unsorted array without necessarily sorting the entire array.",
    solution: {
      intuition: "Quickselect partitions around a random pivot into <, ==, > buckets. Unlike Quicksort, you only recurse into the single bucket that holds the target rank—dropping average time to O(N)!",
      approach: "3-way randomized Quickselect handles duplicate-heavy inputs cleanly in O(N) expected time.",
      code: "import random\n\ndef findKthLargest(nums, k):\n    def quickselect(arr, target_k):\n        pivot = random.choice(arr)\n        left = [x for x in arr if x > pivot]\n        mid = [x for x in arr if x == pivot]\n        right = [x for x in arr if x < pivot]\n        if target_k <= len(left):\n            return quickselect(left, target_k)\n        if target_k <= len(left) + len(mid):\n            return pivot\n        return quickselect(right, target_k - len(left) - len(mid))\n    return quickselect(nums, k)",
      code_cpp: "int findKthLargest(vector<int>& nums, int k) {\n    mt19937 rng(random_device{}());\n    int lo = 0, hi = (int)nums.size() - 1;\n    int target = k - 1;\n    while (lo <= hi) {\n        int pivot = nums[uniform_int_distribution<int>(lo, hi)(rng)];\n        int lt = lo, i = lo, gt = hi;\n        while (i <= gt) {\n            if (nums[i] > pivot) swap(nums[lt++], nums[i++]);\n            else if (nums[i] < pivot) swap(nums[i], nums[gt--]);\n            else i++;\n        }\n        if (target < lt) hi = lt - 1;\n        else if (target > gt) lo = gt + 1;\n        else return pivot;\n    }\n    return -1;\n}",
      time_complexity: "O(N) expected, O(N^2) worst case",
      space_complexity: "O(N) — partition slices (or O(1) with in-place Hoare)"
    }
  },
  {
    id: 973,
    title: "K Closest Points to Origin",
    concept: "Sorting",
    subtopic: "Quick sort",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/k-closest-points-to-origin/",
    description_summary: "Return the k closest points to the origin (0, 0) using Euclidean distance.",
    solution: {
      intuition: "Skip the square root—x^2 + y^2 preserves exact distance order! Partition points around a random pivot distance via Quickselect until the first k elements are the k smallest.",
      approach: "Randomized Quickselect finds the k smallest squared distances in O(N) expected time.",
      code: "import random\n\ndef kClosest(points, k):\n    def dist(p):\n        return p[0] * p[0] + p[1] * p[1]\n\n    def select(arr, need):\n        pivot = dist(random.choice(arr))\n        lt = [p for p in arr if dist(p) < pivot]\n        eq = [p for p in arr if dist(p) == pivot]\n        gt = [p for p in arr if dist(p) > pivot]\n        if need <= len(lt):\n            return select(lt, need)\n        if need <= len(lt) + len(eq):\n            return lt + eq[:need - len(lt)]\n        return lt + eq + select(gt, need - len(lt) - len(eq))\n\n    return select(points, k)",
      code_cpp: "vector<vector<int>> kClosest(vector<vector<int>>& points, int k) {\n    auto dist = [](const vector<int>& p) {\n        return p[0] * p[0] + p[1] * p[1];\n    };\n    mt19937 rng(random_device{}());\n    int lo = 0, hi = (int)points.size() - 1;\n    while (lo <= hi) {\n        int pivot = dist(points[uniform_int_distribution<int>(lo, hi)(rng)]);\n        int lt = lo, i = lo, gt = hi;\n        while (i <= gt) {\n            int d = dist(points[i]);\n            if (d < pivot) swap(points[lt++], points[i++]);\n            else if (d > pivot) swap(points[i], points[gt--]);\n            else i++;\n        }\n        if (k - 1 < lt) hi = lt - 1;\n        else if (k - 1 > gt) lo = gt + 1;\n        else break;\n    }\n    return vector<vector<int>>(points.begin(), points.begin() + k);\n}",
      time_complexity: "O(N) expected",
      space_complexity: "O(N) — partition buckets"
    }
  },
  {
    id: 324,
    title: "Wiggle Sort II",
    concept: "Sorting",
    subtopic: "Quick sort",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/wiggle-sort-ii/",
    description_summary: "Reorder nums in-place so nums[0] < nums[1] > nums[2] < nums[3]...",
    solution: {
      intuition: "To prevent identical middle values from touching as adjacent neighbors, interleave the larger half in descending order at odd indices and the smaller half in descending order at even indices.",
      approach: "Sort and place largest-to-median at odd slots, median-to-smallest at even slots.",
      code: "def wiggleSort(nums):\n    arr = sorted(nums)\n    n = len(nums)\n    mid = (n + 1) // 2\n    small = arr[:mid][::-1]\n    large = arr[mid:][::-1]\n    nums[0::2] = small\n    nums[1::2] = large",
      code_cpp: "void wiggleSort(vector<int>& nums) {\n    vector<int> arr = nums;\n    sort(arr.begin(), arr.end());\n    int n = nums.size();\n    int s = (n + 1) / 2 - 1;\n    int l = n - 1;\n    for (int i = 0; i < n; ++i) {\n        nums[i] = (i % 2 == 0) ? arr[s--] : arr[l--];\n    }\n}",
      time_complexity: "O(N log N) — sorting (O(N) possible with median Quickselect + virtual indexing)",
      space_complexity: "O(N) — sliced halves"
    }
  },
  {
    id: 274,
    title: "H-Index",
    concept: "Sorting",
    subtopic: "Counting sort",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/h-index/",
    description_summary: "Given paper citation counts, compute the researcher's h-index (maximum h such that h papers have >= h citations).",
    solution: {
      intuition: "The h-index can never exceed N, the total number of papers. Clamp any citation count >= N into bucket N, count frequencies, and walk downward accumulating papers until cumulative papers >= index h.",
      approach: "Bucket counting sort solves H-Index in linear O(N) time instead of O(N log N) sorting.",
      code: "def hIndex(citations):\n    n = len(citations)\n    buckets = [0] * (n + 1)\n    for c in citations:\n        buckets[min(c, n)] += 1\n    papers = 0\n    for h in range(n, -1, -1):\n        papers += buckets[h]\n        if papers >= h:\n            return h\n    return 0",
      code_cpp: "int hIndex(vector<int>& citations) {\n    int n = citations.size();\n    vector<int> buckets(n + 1, 0);\n    for (int c : citations) {\n        buckets[min(c, n)]++;\n    }\n    int papers = 0;\n    for (int h = n; h >= 0; --h) {\n        papers += buckets[h];\n        if (papers >= h) return h;\n    }\n    return 0;\n}",
      time_complexity: "O(N) — single counting pass plus downward scan",
      space_complexity: "O(N) — N+1 buckets"
    }
  },
  {
    id: 164,
    title: "Maximum Gap",
    concept: "Sorting",
    subtopic: "Counting sort",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/maximum-gap/",
    description_summary: "Find the maximum difference between two successive elements in an unsorted array's sorted form in O(N) time and space.",
    solution: {
      intuition: "Pigeonhole principle! Spread N numbers across N - 1 equal-width buckets of size ceil((max - min) / (N - 1)). Because the average gap is at least bucket_size, the true max gap can NEVER sit inside a single bucket—it only spans between one bucket's max and the next non-empty bucket's min!",
      approach: "Bucket/pigeonhole tracking min and max per bucket achieves strict O(N) time and space.",
      code: "def maximumGap(nums):\n    n = len(nums)\n    if n < 2:\n        return 0\n    lo, hi = min(nums), max(nums)\n    if lo == hi:\n        return 0\n    b_size = max(1, (hi - lo) // (n - 1))\n    b_count = (hi - lo) // b_size + 1\n    b_min = [float('inf')] * b_count\n    b_max = [float('-inf')] * b_count\n    for x in nums:\n        idx = (x - lo) // b_size\n        b_min[idx] = min(b_min[idx], x)\n        b_max[idx] = max(b_max[idx], x)\n    prev_max = lo\n    best = 0\n    for i in range(b_count):\n        if b_min[i] == float('inf'):\n            continue\n        best = max(best, b_min[i] - prev_max)\n        prev_max = b_max[i]\n    return best",
      code_cpp: "int maximumGap(vector<int>& nums) {\n    int n = nums.size();\n    if (n < 2) return 0;\n    auto [minIt, maxIt] = minmax_element(nums.begin(), nums.end());\n    int lo = *minIt, hi = *maxIt;\n    if (lo == hi) return 0;\n    int bSize = max(1, (hi - lo) / (n - 1));\n    int bCount = (hi - lo) / bSize + 1;\n    vector<int> bMin(bCount, INT_MAX), bMax(bCount, INT_MIN);\n    for (int x : nums) {\n        int idx = (x - lo) / bSize;\n        bMin[idx] = min(bMin[idx], x);\n        bMax[idx] = max(bMax[idx], x);\n    }\n    int prevMax = lo, best = 0;\n    for (int i = 0; i < bCount; ++i) {\n        if (bMin[i] == INT_MAX) continue;\n        best = max(best, bMin[i] - prevMax);\n        prevMax = bMax[i];\n    }\n    return best;\n}",
      time_complexity: "O(N) — linear bucket placement and scan",
      space_complexity: "O(N) — bucket min/max arrays"
    }
  },
  {
    id: 1122,
    title: "Relative Sort Array",
    concept: "Sorting",
    subtopic: "Counting sort",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/relative-sort-array/",
    description_summary: "Sort arr1 so items appearing in arr2 follow arr2's relative order, and remaining items sit at the end in ascending order.",
    solution: {
      intuition: "Values are bounded in [0, 1000]. Count frequencies in arr1, emit items in arr2's order first, then sweep 0..1000 to emit leftovers in sorted order.",
      approach: "Counting sort over [0, 1000] runs in O(N + M + K) without comparator overhead.",
      code: "def relativeSortArray(arr1, arr2):\n    counts = [0] * 1001\n    for x in arr1:\n        counts[x] += 1\n    res = []\n    for x in arr2:\n        res.extend([x] * counts[x])\n        counts[x] = 0\n    for x in range(1001):\n        if counts[x]:\n            res.extend([x] * counts[x])\n    return res",
      code_cpp: "vector<int> relativeSortArray(vector<int>& arr1, vector<int>& arr2) {\n    int counts[1001] = {};\n    for (int x : arr1) counts[x]++;\n    vector<int> res;\n    res.reserve(arr1.size());\n    for (int x : arr2) {\n        res.insert(res.end(), counts[x], x);\n        counts[x] = 0;\n    }\n    for (int x = 0; x <= 1000; ++x) {\n        if (counts[x] > 0) res.insert(res.end(), counts[x], x);\n    }\n    return res;\n}",
      time_complexity: "O(N + M + U) — U = 1001 value range",
      space_complexity: "O(U) — frequency table"
    }
  },
  {
    id: 1051,
    title: "Height Checker",
    concept: "Sorting",
    subtopic: "Counting sort",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/height-checker/",
    description_summary: "Count how many indices differ between heights and its sorted ascending copy.",
    solution: {
      intuition: "Heights are between 1 and 100. Count frequencies in a 101-slot array and walk through heights comparing each element against the next expected height from the frequency table.",
      approach: "Counting sort avoids O(N log N) comparison sorting.",
      code: "def heightChecker(heights):\n    counts = [0] * 101\n    for h in heights:\n        counts[h] += 1\n    cur_h = 1\n    mismatches = 0\n    for h in heights:\n        while counts[cur_h] == 0:\n            cur_h += 1\n        if h != cur_h:\n            mismatches += 1\n        counts[cur_h] -= 1\n    return mismatches",
      code_cpp: "int heightChecker(vector<int>& heights) {\n    int counts[101] = {};\n    for (int h : heights) counts[h]++;\n    int curH = 1, mismatches = 0;\n    for (int h : heights) {\n        while (counts[curH] == 0) curH++;\n        if (h != curH) mismatches++;\n        counts[curH]--;\n    }\n    return mismatches;\n}",
      time_complexity: "O(N + K) — K = 100",
      space_complexity: "O(K) — fixed 101-element array"
    }
  },
  {
    id: 1365,
    title: "How Many Numbers Are Smaller Than the Current Number",
    concept: "Sorting",
    subtopic: "Counting sort",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/",
    description_summary: "For each nums[i], count how many elements in the array are strictly smaller than it.",
    solution: {
      intuition: "Since values sit in [0, 100], count frequencies and take a prefix sum: prefix[v - 1] instantly tells you how many elements in the array are strictly less than v.",
      approach: "Counting sort + prefix sum in O(N + U) time.",
      code: "def smallerNumbersThanCurrent(nums):\n    counts = [0] * 102\n    for x in nums:\n        counts[x + 1] += 1\n    for i in range(1, 102):\n        counts[i] += counts[i - 1]\n    return [counts[x] for x in nums]",
      code_cpp: "vector<int> smallerNumbersThanCurrent(vector<int>& nums) {\n    int counts[102] = {};\n    for (int x : nums) counts[x + 1]++;\n    for (int i = 1; i < 102; ++i) counts[i] += counts[i - 1];\n    vector<int> res;\n    res.reserve(nums.size());\n    for (int x : nums) res.push_back(counts[x]);\n    return res;\n}",
      time_complexity: "O(N + U) — U = 101",
      space_complexity: "O(U) — prefix frequency table"
    }
  },
  {
    id: 1338,
    title: "Reduce Array Size to The Half",
    concept: "Sorting",
    subtopic: "Counting sort",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/reduce-array-size-to-the-half/",
    description_summary: "Choose the minimum set of integers so removing all occurrences of them removes at least half of the array.",
    solution: {
      intuition: "Greedily remove the most frequent numbers first so each choice eliminates as many array slots as possible. Bucket frequencies up to N to pick them in O(N) time.",
      approach: "Counting frequencies + frequency bucket sweep until removed >= N // 2.",
      code: "from collections import Counter\n\ndef minSetSize(arr):\n    n = len(arr)\n    counts = Counter(arr)\n    freq_buckets = [0] * (n + 1)\n    for f in counts.values():\n        freq_buckets[f] += 1\n    removed = sets = 0\n    for f in range(n, 0, -1):\n        while freq_buckets[f] > 0 and removed < n // 2:\n            removed += f\n            sets += 1\n            freq_buckets[f] -= 1\n        if removed >= n // 2:\n            break\n    return sets",
      code_cpp: "int minSetSize(vector<int>& arr) {\n    int n = arr.size();\n    unordered_map<int, int> counts;\n    for (int x : arr) counts[x]++;\n    vector<int> freqBuckets(n + 1, 0);\n    for (auto& [val, f] : counts) freqBuckets[f]++;\n    int removed = 0, sets = 0;\n    for (int f = n; f >= 1 && removed < n / 2; --f) {\n        while (freqBuckets[f] > 0 && removed < n / 2) {\n            removed += f;\n            sets++;\n            freqBuckets[f]--;\n        }\n    }\n    return sets;\n}",
      time_complexity: "O(N) — linear bucket scan",
      space_complexity: "O(N) — counts and buckets"
    }
  },
  {
    id: 1636,
    title: "Sort Array by Increasing Frequency",
    concept: "Sorting",
    subtopic: "Custom comparators",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/sort-array-by-increasing-frequency/",
    description_summary: "Sort nums in increasing order of frequency; break ties by placing larger values first.",
    solution: {
      intuition: "Use a tuple sort key: (frequency[x], -x). Python compares tuples element-by-element, sorting lowest frequency first and highest value first on ties.",
      approach: "Counter + custom tuple key sort in O(N log N).",
      code: "from collections import Counter\n\ndef frequencySort(nums):\n    freq = Counter(nums)\n    return sorted(nums, key=lambda x: (freq[x], -x))",
      code_cpp: "vector<int> frequencySort(vector<int>& nums) {\n    unordered_map<int, int> freq;\n    for (int x : nums) freq[x]++;\n    sort(nums.begin(), nums.end(), [&](int a, int b) {\n        if (freq[a] != freq[b]) return freq[a] < freq[b];\n        return a > b;\n    });\n    return nums;\n}",
      time_complexity: "O(N log N) — sorting",
      space_complexity: "O(N) — frequency map and sorted output"
    }
  },
  {
    id: 179,
    title: "Largest Number",
    concept: "Sorting",
    subtopic: "Custom comparators",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/largest-number/",
    description_summary: "Arrange a list of non-negative integers so they concatenate to form the largest possible number string.",
    solution: {
      intuition: "Between two strings a and b, a belongs before b iff concatenation (a + b) > (b + a). For example, '9' beats '34' because '934' > '349'. Guard the all-zeros case ('000' -> '0').",
      approach: "Custom comparator comparing (a + b) vs (b + a) using functools.cmp_to_key.",
      code: "from functools import cmp_to_key\n\ndef largestNumber(nums):\n    strs = [str(x) for x in nums]\n    def cmp(a, b):\n        if a + b > b + a:\n            return -1\n        if a + b < b + a:\n            return 1\n        return 0\n    strs.sort(key=cmp_to_key(cmp))\n    return '0' if strs[0] == '0' else ''.join(strs)",
      code_cpp: "string largestNumber(vector<int>& nums) {\n    vector<string> strs;\n    strs.reserve(nums.size());\n    for (int x : nums) strs.push_back(to_string(x));\n    sort(strs.begin(), strs.end(), [](const string& a, const string& b) {\n        return a + b > b + a;\n    });\n    if (strs[0] == \"0\") return \"0\";\n    string res;\n    for (const string& s : strs) res += s;\n    return res;\n}",
      time_complexity: "O(N log N * K) — K is max digit length",
      space_complexity: "O(N * K) — string conversions"
    }
  },
  {
    id: 937,
    title: "Reorder Data in Log Files",
    concept: "Sorting",
    subtopic: "Custom comparators",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/reorder-data-in-log-files/",
    description_summary: "Place letter-logs sorted lexicographically by content (then identifier) before digit-logs, keeping digit-logs in their original relative order.",
    solution: {
      intuition: "Split each log once at the first space into (identifier, body). Python's sort is stable, so mapping digit-logs to key (1,) preserves their exact input order while sorting letter-logs by (0, body, identifier).",
      approach: "Single stable sort with two-tier tuple key.",
      code: "def reorderLogFiles(logs):\n    def key_fn(log):\n        ident, body = log.split(' ', 1)\n        if body[0].isdigit():\n            return (1,)\n        return (0, body, ident)\n    return sorted(logs, key=key_fn)",
      code_cpp: "vector<string> reorderLogFiles(vector<string>& logs) {\n    stable_sort(logs.begin(), logs.end(), [](const string& a, const string& b) {\n        size_t spA = a.find(' '), spB = b.find(' ');\n        bool digA = isdigit(a[spA + 1]), digB = isdigit(b[spB + 1]);\n        if (digA != digB) return !digA;\n        if (digA) return false;\n        string bodyA = a.substr(spA + 1), bodyB = b.substr(spB + 1);\n        if (bodyA != bodyB) return bodyA < bodyB;\n        return a.substr(0, spA) < b.substr(0, spB);\n    });\n    return logs;\n}",
      time_complexity: "O(N * L log N) — N logs of average length L",
      space_complexity: "O(N * L) — sorted list and split substrings"
    }
  },
  {
    id: 406,
    title: "Queue Reconstruction by Height",
    concept: "Sorting",
    subtopic: "Custom comparators",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/queue-reconstruction-by-height/",
    description_summary: "Reconstruct a queue from pairs [h, k] where k is the number of people in front with height >= h.",
    solution: {
      intuition: "Place the TALLEST people first (descending height, ascending k). Shorter people added later are invisible to taller people already placed, so every person simply inserts themselves directly at index k!",
      approach: "Sort by (-h, k) and insert each pair at index k.",
      code: "def reconstructQueue(people):\n    people.sort(key=lambda p: (-p[0], p[1]))\n    queue = []\n    for p in people:\n        queue.insert(p[1], p)\n    return queue",
      code_cpp: "vector<vector<int>> reconstructQueue(vector<vector<int>>& people) {\n    sort(people.begin(), people.end(), [](const vector<int>& a, const vector<int>& b) {\n        if (a[0] != b[0]) return a[0] > b[0];\n        return a[1] < b[1];\n    });\n    vector<vector<int>> queue;\n    for (const auto& p : people) {\n        queue.insert(queue.begin() + p[1], p);\n    }\n    return queue;\n}",
      time_complexity: "O(N^2) — sorting O(N log N) plus list insertions",
      space_complexity: "O(N) — output queue"
    }
  },
  {
    id: 1356,
    title: "Sort Integers by The Number of 1 Bits",
    concept: "Sorting",
    subtopic: "Custom comparators",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/sort-integers-by-the-number-of-1-bits/",
    description_summary: "Sort integers ascending by their binary popcount (number of 1 bits), breaking ties numerically.",
    solution: {
      intuition: "Sort with tuple key (x.bit_count(), x) so popcount decides primary order and numeric value breaks ties.",
      approach: "Built-in popcount key sort in O(N log N).",
      code: "def sortByBits(arr):\n    return sorted(arr, key=lambda x: (x.bit_count(), x))",
      code_cpp: "vector<int> sortByBits(vector<int>& arr) {\n    sort(arr.begin(), arr.end(), [](int a, int b) {\n        int ca = bitset<32>(a).count(), cb = bitset<32>(b).count();\n        if (ca != cb) return ca < cb;\n        return a < b;\n    });\n    return arr;\n}",
      time_complexity: "O(N log N) — comparison sort",
      space_complexity: "O(N) — sorted output"
    }
  },
  {
    id: 2418,
    title: "Sort the People",
    concept: "Sorting",
    subtopic: "Custom comparators",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/sort-the-people/",
    description_summary: "Given names and distinct heights arrays, return names sorted in descending order by height.",
    solution: {
      intuition: "Pair each height with its name (or sort indices by height descending) and extract the names in that sorted order.",
      approach: "Sort zipped (-height, name) or index array by -heights[i].",
      code: "def sortPeople(names, heights):\n    order = sorted(range(len(names)), key=lambda i: -heights[i])\n    return [names[i] for i in order]",
      code_cpp: "vector<string> sortPeople(vector<string>& names, vector<int>& heights) {\n    int n = names.size();\n    vector<int> order(n);\n    iota(order.begin(), order.end(), 0);\n    sort(order.begin(), order.end(), [&](int i, int j) {\n        return heights[i] > heights[j];\n    });\n    vector<string> res;\n    res.reserve(n);\n    for (int i : order) res.push_back(names[i]);\n    return res;\n}",
      time_complexity: "O(N log N) — sorting indices",
      space_complexity: "O(N) — index and output arrays"
    }
  },
  {
    id: 1985,
    title: "Find the Kth Largest Integer in the Array",
    concept: "Sorting",
    subtopic: "Custom comparators",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/",
    description_summary: "Given numeric strings without leading zeros, return the kth largest integer as a string.",
    solution: {
      intuition: "For numeric strings without leading zeros, a longer string is ALWAYS a larger integer; among equal lengths, standard lexicographical string comparison matches numeric comparison!",
      approach: "Sort by (len(s), s) without converting huge strings to arbitrary-precision ints.",
      code: "def kthLargestNumber(nums, k):\n    nums.sort(key=lambda s: (len(s), s))\n    return nums[-k]",
      code_cpp: "string kthLargestNumber(vector<string>& nums, int k) {\n    sort(nums.begin(), nums.end(), [](const string& a, const string& b) {\n        if (a.size() != b.size()) return a.size() < b.size();\n        return a < b;\n    });\n    return nums[nums.size() - k];\n}",
      time_complexity: "O(N log N * L) — L is max digit string length",
      space_complexity: "O(1) — in-place sort"
    }
  },
  {
    id: 1329,
    title: "Sort the Matrix Diagonally",
    concept: "Sorting",
    subtopic: "Heap sort",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/sort-the-matrix-diagonally/",
    description_summary: "Sort every top-left to bottom-right diagonal of an m x n matrix in ascending order.",
    solution: {
      intuition: "Every cell on the same diagonal shares the exact same difference (r - c)! Push each diagonal's values into its own min-heap, then pop them back in row-major order.",
      approach: "Group diagonals by key (r - c) using min-heaps for automatic sorted extraction.",
      code: "import heapq\nfrom collections import defaultdict\n\ndef diagonalSort(mat):\n    m, n = len(mat), len(mat[0])\n    diags = defaultdict(list)\n    for r in range(m):\n        for c in range(n):\n            heapq.heappush(diags[r - c], mat[r][c])\n    for r in range(m):\n        for c in range(n):\n            mat[r][c] = heapq.heappop(diags[r - c])\n    return mat",
      code_cpp: "vector<vector<int>> diagonalSort(vector<vector<int>>& mat) {\n    int m = mat.size(), n = mat[0].size();\n    unordered_map<int, priority_queue<int, vector<int>, greater<int>>> diags;\n    for (int r = 0; r < m; ++r) {\n        for (int c = 0; c < n; ++c) {\n            diags[r - c].push(mat[r][c]);\n        }\n    }\n    for (int r = 0; r < m; ++r) {\n        for (int c = 0; c < n; ++c) {\n            mat[r][c] = diags[r - c].top();\n            diags[r - c].pop();\n        }\n    }\n    return mat;\n}",
      time_complexity: "O(M * N * log(min(M, N))) — heap operations per diagonal",
      space_complexity: "O(M * N) — diagonal heaps"
    }
  },
  {
    id: 506,
    title: "Relative Ranks",
    concept: "Sorting",
    subtopic: "Heap sort",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/relative-ranks/",
    description_summary: "Assign medals ('Gold Medal', 'Silver Medal', 'Bronze Medal') to top 3 scores and 1-indexed ranks to the rest.",
    solution: {
      intuition: "Use a max-heap of (-score, index) (or sort indices descending) to pop athletes from highest score to lowest and write their rank straight back to their original position.",
      approach: "Heapify (-score, i) in O(N) and pop N times in O(N log N).",
      code: "import heapq\n\ndef findRelativeRanks(score):\n    heap = [(-s, i) for i, s in enumerate(score)]\n    heapq.heapify(heap)\n    res = [\"\"] * len(score)\n    medals = {1: \"Gold Medal\", 2: \"Silver Medal\", 3: \"Bronze Medal\"}\n    rank = 1\n    while heap:\n        _, idx = heapq.heappop(heap)\n        res[idx] = medals.get(rank, str(rank))\n        rank += 1\n    return res",
      code_cpp: "vector<string> findRelativeRanks(vector<int>& score) {\n    int n = score.size();\n    priority_queue<pair<int, int>> pq;\n    for (int i = 0; i < n; ++i) pq.emplace(score[i], i);\n    vector<string> res(n);\n    for (int rank = 1; !pq.empty(); ++rank) {\n        auto [s, idx] = pq.top();\n        pq.pop();\n        if (rank == 1) res[idx] = \"Gold Medal\";\n        else if (rank == 2) res[idx] = \"Silver Medal\";\n        else if (rank == 3) res[idx] = \"Bronze Medal\";\n        else res[idx] = to_string(rank);\n    }\n    return res;\n}",
      time_complexity: "O(N log N) — heap extraction",
      space_complexity: "O(N) — heap and output"
    }
  },
  {
    id: 1464,
    title: "Maximum Product of Two Elements in an Array",
    concept: "Sorting",
    subtopic: "Heap sort",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/maximum-product-of-two-elements-in-an-array/",
    description_summary: "Given positive integers nums, find the maximum value of (nums[i] - 1) * (nums[j] - 1) for distinct indices.",
    solution: {
      intuition: "Since all values are positive, the product is maximized by picking the two largest elements in the array. Track the top two in a single linear pass (or size-2 min-heap).",
      approach: "O(N) single-pass top-2 tracking beats full O(N log N) sorting.",
      code: "def maxProduct(nums):\n    first = second = 0\n    for x in nums:\n        if x >= first:\n            first, second = x, first\n        elif x > second:\n            second = x\n    return (first - 1) * (second - 1)",
      code_cpp: "int maxProduct(vector<int>& nums) {\n    int first = 0, second = 0;\n    for (int x : nums) {\n        if (x >= first) {\n            second = first;\n            first = x;\n        } else if (x > second) {\n            second = x;\n        }\n    }\n    return (first - 1) * (second - 1);\n}",
      time_complexity: "O(N) — single linear scan",
      space_complexity: "O(1) — constant space"
    }
  }
);
