window.DSA_PROBLEMS.push(
  {
    id: 125,
    title: "Valid Palindrome",
    concept: "Two Pointers",
    subtopic: "Opposite pointers",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/valid-palindrome/",
    description_summary: "Check whether a string reads the same forward and backward after converting uppercase letters to lowercase and removing non-alphanumeric characters.",
    solution: {
      intuition: "Instead of building a cleaned copy of the string, place two fingers at both ends, skip punctuation on the fly, and compare lowercase characters inward.",
      approach: "Filtering into a new string takes O(N) extra space. Opposite pointers check in-place in O(N) time and O(1) space.",
      code: "def isPalindrome(s):\n    l, r = 0, len(s) - 1\n    while l < r:\n        while l < r and not s[l].isalnum():\n            l += 1\n        while l < r and not s[r].isalnum():\n            r -= 1\n        if s[l].lower() != s[r].lower():\n            return False\n        l += 1\n        r -= 1\n    return True",
      code_cpp: "class Solution {\npublic:\n    bool isPalindrome(string s) {\n        int l = 0, r = (int)s.size() - 1;\n        while (l < r) {\n            while (l < r && !isalnum((unsigned char)s[l])) {\n                ++l;\n            }\n            while (l < r && !isalnum((unsigned char)s[r])) {\n                --r;\n            }\n            if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) {\n                return false;\n            }\n            ++l;\n            --r;\n        }\n        return true;\n    }\n};",
      time_complexity: "O(N) — each character inspected at most once",
      space_complexity: "O(1) — two index pointers"
    }
  },
  {
    id: 680,
    title: "Valid Palindrome II",
    concept: "Two Pointers",
    subtopic: "Opposite pointers",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/valid-palindrome-ii/",
    description_summary: "Return true if string s can be a palindrome after deleting at most one character.",
    solution: {
      intuition: "Walk inward until you hit the very first mismatch (s[l] != s[r]). At that moment, you only get one deletion—so either skipping l or skipping r must leave a strict palindrome.",
      approach: "Brute force deletes each character and checks in O(N^2). Opposite pointers branch once at the first mismatch in O(N) time.",
      code: "def validPalindrome(s):\n    def is_pal(l, r):\n        while l < r:\n            if s[l] != s[r]:\n                return False\n            l += 1\n            r -= 1\n        return True\n\n    l, r = 0, len(s) - 1\n    while l < r:\n        if s[l] != s[r]:\n            return is_pal(l + 1, r) or is_pal(l, r - 1)\n        l += 1\n        r -= 1\n    return True",
      code_cpp: "class Solution {\npublic:\n    bool validPalindrome(string s) {\n        auto isPal = [&](int l, int r) {\n            while (l < r) {\n                if (s[l] != s[r]) {\n                    return false;\n                }\n                ++l;\n                --r;\n            }\n            return true;\n        };\n        int l = 0, r = (int)s.size() - 1;\n        while (l < r) {\n            if (s[l] != s[r]) {\n                return isPal(l + 1, r) || isPal(l, r - 1);\n            }\n            ++l;\n            --r;\n        }\n        return true;\n    }\n};",
      time_complexity: "O(N) — at most two linear palindrome checks",
      space_complexity: "O(1) — constant pointers"
    }
  },
  {
    id: 344,
    title: "Reverse String",
    concept: "Two Pointers",
    subtopic: "Opposite pointers",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/reverse-string/",
    description_summary: "Reverse a character array s in-place with O(1) extra memory.",
    solution: {
      intuition: "Swap the first and last characters, then step both pointers inward until they meet in the middle.",
      approach: "Standard opposite-ends two-pointer swap in-place.",
      code: "def reverseString(s):\n    l, r = 0, len(s) - 1\n    while l < r:\n        s[l], s[r] = s[r], s[l]\n        l += 1\n        r -= 1",
      code_cpp: "class Solution {\npublic:\n    void reverseString(vector<char>& s) {\n        int l = 0, r = (int)s.size() - 1;\n        while (l < r) {\n            swap(s[l++], s[r--]);\n        }\n    }\n};",
      time_complexity: "O(N) — N/2 swaps",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 345,
    title: "Reverse Vowels of a String",
    concept: "Two Pointers",
    subtopic: "Opposite pointers",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/reverse-vowels-of-a-string/",
    description_summary: "Reverse only all the vowels in a string and return the resulting string.",
    solution: {
      intuition: "Advance left until it lands on a vowel and retreat right until it lands on a vowel, then swap them and move inward.",
      approach: "Two opposite pointers skipping consonants on a mutable character list.",
      code: "def reverseVowels(s):\n    vowels = set('aeiouAEIOU')\n    arr = list(s)\n    l, r = 0, len(arr) - 1\n    while l < r:\n        while l < r and arr[l] not in vowels:\n            l += 1\n        while l < r and arr[r] not in vowels:\n            r -= 1\n        arr[l], arr[r] = arr[r], arr[l]\n        l += 1\n        r -= 1\n    return ''.join(arr)",
      code_cpp: "class Solution {\npublic:\n    string reverseVowels(string s) {\n        unordered_set<char> vowels = {'a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'};\n        int l = 0, r = (int)s.size() - 1;\n        while (l < r) {\n            while (l < r && !vowels.count(s[l])) {\n                ++l;\n            }\n            while (l < r && !vowels.count(s[r])) {\n                --r;\n            }\n            if (l < r) {\n                swap(s[l++], s[r--]);\n            }\n        }\n        return s;\n    }\n};",
      time_complexity: "O(N) — single scan",
      space_complexity: "O(N) — mutable char list in Python"
    }
  },
  {
    id: 167,
    title: "Two Sum II - Input Array Is Sorted",
    concept: "Two Pointers",
    subtopic: "Opposite pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
    description_summary: "Given a 1-indexed sorted array, find two numbers adding up to target using constant extra space.",
    solution: {
      intuition: "Because the array is sorted, if left + right is too big, only moving right downward can shrink the sum; if it is too small, only moving left upward can grow it.",
      approach: "Binary search takes O(N log N); hash map uses O(N) space. Opposite pointers find the pair in O(N) time and O(1) space.",
      code: "def twoSum(numbers, target):\n    l, r = 0, len(numbers) - 1\n    while l < r:\n        s = numbers[l] + numbers[r]\n        if s == target:\n            return [l + 1, r + 1]\n        if s < target:\n            l += 1\n        else:\n            r -= 1\n    return []",
      code_cpp: "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& numbers, int target) {\n        int l = 0, r = (int)numbers.size() - 1;\n        while (l < r) {\n            int s = numbers[l] + numbers[r];\n            if (s == target) {\n                return {l + 1, r + 1};\n            }\n            if (s < target) {\n                ++l;\n            } else {\n                --r;\n            }\n        }\n        return {};\n    }\n};",
      time_complexity: "O(N) — single inward squeeze",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 15,
    title: "3Sum",
    concept: "Two Pointers",
    subtopic: "Opposite pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/3sum/",
    description_summary: "Find all unique triplets [nums[i], nums[j], nums[k]] in the array that sum to 0.",
    solution: {
      intuition: "Sort the array first. Lock one number nums[i], then solve Two Sum II on the suffix to its right, skipping duplicate values for both i and left/right so every triplet is unique.",
      approach: "Brute force is O(N^3). Sorting + anchored two pointers runs in O(N^2) without needing a set of tuples.",
      code: "def threeSum(nums):\n    nums.sort()\n    res = []\n    n = len(nums)\n    for i in range(n - 2):\n        if nums[i] > 0:\n            break\n        if i > 0 and nums[i] == nums[i - 1]:\n            continue\n        l, r = i + 1, n - 1\n        while l < r:\n            s = nums[i] + nums[l] + nums[r]\n            if s < 0:\n                l += 1\n            elif s > 0:\n                r -= 1\n            else:\n                res.append([nums[i], nums[l], nums[r]])\n                l += 1\n                r -= 1\n                while l < r and nums[l] == nums[l - 1]:\n                    l += 1\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> threeSum(vector<int>& nums) {\n        sort(nums.begin(), nums.end());\n        vector<vector<int>> res;\n        int n = (int)nums.size();\n        for (int i = 0; i < n - 2; ++i) {\n            if (nums[i] > 0) {\n                break;\n            }\n            if (i > 0 && nums[i] == nums[i - 1]) {\n                continue;\n            }\n            int l = i + 1, r = n - 1;\n            while (l < r) {\n                int s = nums[i] + nums[l] + nums[r];\n                if (s < 0) {\n                    ++l;\n                } else if (s > 0) {\n                    --r;\n                } else {\n                    res.push_back({nums[i], nums[l], nums[r]});\n                    ++l;\n                    --r;\n                    while (l < r && nums[l] == nums[l - 1]) {\n                        ++l;\n                    }\n                }\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N^2) — sorting O(N log N) plus nested two-pointer sweep",
      space_complexity: "O(1) — ignoring sorting space and output"
    }
  },
  {
    id: 16,
    title: "3Sum Closest",
    concept: "Two Pointers",
    subtopic: "Opposite pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/3sum-closest/",
    description_summary: "Find three integers in nums whose sum is closest to target and return that sum.",
    solution: {
      intuition: "Sort the array, fix each element, and squeeze two pointers from the remaining subarray while tracking whichever triplet sum minimizes |sum - target|.",
      approach: "Sorting + two-pointer sweep reduces O(N^3) brute force to O(N^2).",
      code: "def threeSumClosest(nums, target):\n    nums.sort()\n    best = nums[0] + nums[1] + nums[2]\n    n = len(nums)\n    for i in range(n - 2):\n        l, r = i + 1, n - 1\n        while l < r:\n            s = nums[i] + nums[l] + nums[r]\n            if abs(s - target) < abs(best - target):\n                best = s\n            if s == target:\n                return s\n            elif s < target:\n                l += 1\n            else:\n                r -= 1\n    return best",
      code_cpp: "class Solution {\npublic:\n    int threeSumClosest(vector<int>& nums, int target) {\n        sort(nums.begin(), nums.end());\n        int best = nums[0] + nums[1] + nums[2];\n        int n = (int)nums.size();\n        for (int i = 0; i < n - 2; ++i) {\n            int l = i + 1, r = n - 1;\n            while (l < r) {\n                int s = nums[i] + nums[l] + nums[r];\n                if (abs(s - target) < abs(best - target)) {\n                    best = s;\n                }\n                if (s == target) {\n                    return s;\n                } else if (s < target) {\n                    ++l;\n                } else {\n                    --r;\n                }\n            }\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N^2) — sorting plus quadratic pointer scan",
      space_complexity: "O(1) — auxiliary space"
    }
  },
  {
    id: 18,
    title: "4Sum",
    concept: "Two Pointers",
    subtopic: "Opposite pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/4sum/",
    description_summary: "Find all unique quadruplets [a, b, c, d] in nums that sum to target.",
    solution: {
      intuition: "Sort the array, fix the outer two elements (i, j) with duplicate skipping, and reduce the remaining pair search to sorted Two Sum II with opposite pointers.",
      approach: "Extends 3Sum by one outer loop (with min/max pruning) in O(N^3) time.",
      code: "def fourSum(nums, target):\n    nums.sort()\n    n = len(nums)\n    res = []\n    for i in range(n - 3):\n        if i > 0 and nums[i] == nums[i - 1]:\n            continue\n        for j in range(i + 1, n - 2):\n            if j > i + 1 and nums[j] == nums[j - 1]:\n                continue\n            l, r = j + 1, n - 1\n            while l < r:\n                s = nums[i] + nums[j] + nums[l] + nums[r]\n                if s < target:\n                    l += 1\n                elif s > target:\n                    r -= 1\n                else:\n                    res.append([nums[i], nums[j], nums[l], nums[r]])\n                    l += 1\n                    r -= 1\n                    while l < r and nums[l] == nums[l - 1]:\n                        l += 1\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> fourSum(vector<int>& nums, int target) {\n        sort(nums.begin(), nums.end());\n        int n = (int)nums.size();\n        vector<vector<int>> res;\n        for (int i = 0; i < n - 3; ++i) {\n            if (i > 0 && nums[i] == nums[i - 1]) {\n                continue;\n            }\n            for (int j = i + 1; j < n - 2; ++j) {\n                if (j > i + 1 && nums[j] == nums[j - 1]) {\n                    continue;\n                }\n                int l = j + 1, r = n - 1;\n                while (l < r) {\n                    long long s = (long long)nums[i] + nums[j] + nums[l] + nums[r];\n                    if (s < target) {\n                        ++l;\n                    } else if (s > target) {\n                        --r;\n                    } else {\n                        res.push_back({nums[i], nums[j], nums[l], nums[r]});\n                        ++l;\n                        --r;\n                        while (l < r && nums[l] == nums[l - 1]) {\n                            ++l;\n                        }\n                    }\n                }\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N^3) — two outer loops times linear two-pointer scan",
      space_complexity: "O(1) — auxiliary space"
    }
  },
  {
    id: 11,
    title: "Container With Most Water",
    concept: "Two Pointers",
    subtopic: "Opposite pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/container-with-most-water/",
    description_summary: "Given vertical line heights, find two lines that together with the x-axis hold the maximum amount of water.",
    solution: {
      intuition: "Water is bottlenecked by the SHORTER wall times the width. Moving the taller wall inward shrinks width and can never beat the shorter wall's ceiling—so always discard the shorter wall to seek a taller one.",
      approach: "Brute force checks O(N^2) pairs. Shrinking from the shorter boundary solves it in O(N) time and O(1) space.",
      code: "def maxArea(height):\n    l, r = 0, len(height) - 1\n    best = 0\n    while l < r:\n        w = r - l\n        if height[l] < height[r]:\n            best = max(best, height[l] * w)\n            l += 1\n        else:\n            best = max(best, height[r] * w)\n            r -= 1\n    return best",
      code_cpp: "class Solution {\npublic:\n    int maxArea(vector<int>& height) {\n        int l = 0, r = (int)height.size() - 1;\n        int best = 0;\n        while (l < r) {\n            int w = r - l;\n            if (height[l] < height[r]) {\n                best = max(best, height[l] * w);\n                ++l;\n            } else {\n                best = max(best, height[r] * w);\n                --r;\n            }\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — single inward pass",
      space_complexity: "O(1) — constant pointers"
    }
  },
  {
    id: 42,
    title: "Trapping Rain Water",
    concept: "Two Pointers",
    subtopic: "Opposite pointers",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/trapping-rain-water/",
    description_summary: "Compute how much water can be trapped between elevation bars after raining.",
    solution: {
      intuition: "Water at index i is min(left_max, right_max) - height[i]. If left_max <= right_max, the left side is guaranteed to be the bottleneck regardless of unseen taller bars in the middle—so we can safely settle left now!",
      approach: "Prefix/suffix max arrays take O(N) space. Opposite pointers maintain left_max and right_max in O(N) time and O(1) space.",
      code: "def trap(height):\n    l, r = 0, len(height) - 1\n    l_max = r_max = 0\n    water = 0\n    while l < r:\n        if height[l] < height[r]:\n            l_max = max(l_max, height[l])\n            water += l_max - height[l]\n            l += 1\n        else:\n            r_max = max(r_max, height[r])\n            water += r_max - height[r]\n            r -= 1\n    return water",
      code_cpp: "class Solution {\npublic:\n    int trap(vector<int>& height) {\n        int l = 0, r = (int)height.size() - 1;\n        int lMax = 0, rMax = 0;\n        int water = 0;\n        while (l < r) {\n            if (height[l] < height[r]) {\n                lMax = max(lMax, height[l]);\n                water += lMax - height[l];\n                ++l;\n            } else {\n                rMax = max(rMax, height[r]);\n                water += rMax - height[r];\n                --r;\n            }\n        }\n        return water;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant variables"
    }
  },
  {
    id: 881,
    title: "Boats to Save People",
    concept: "Two Pointers",
    subtopic: "Opposite pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/boats-to-save-people/",
    description_summary: "Each boat carries at most 2 people up to weight limit. Find the minimum number of boats to carry everyone.",
    solution: {
      intuition: "Always seat the heaviest remaining person first. If the lightest remaining person can share the boat with them, pair them up; otherwise the heaviest person must ride solo.",
      approach: "Sort weights, then pair lightest (l) and heaviest (r) with opposite pointers.",
      code: "def numRescueBoats(people, limit):\n    people.sort()\n    l, r = 0, len(people) - 1\n    boats = 0\n    while l <= r:\n        if people[l] + people[r] <= limit:\n            l += 1\n        r -= 1\n        boats += 1\n    return boats",
      code_cpp: "class Solution {\npublic:\n    int numRescueBoats(vector<int>& people, int limit) {\n        sort(people.begin(), people.end());\n        int l = 0, r = (int)people.size() - 1;\n        int boats = 0;\n        while (l <= r) {\n            if (people[l] + people[r] <= limit) {\n                ++l;\n            }\n            --r;\n            ++boats;\n        }\n        return boats;\n    }\n};",
      time_complexity: "O(N log N) — sorting dominates linear pointer pairing",
      space_complexity: "O(1) — in-place sort"
    }
  },
  {
    id: 977,
    title: "Squares of a Sorted Array",
    concept: "Two Pointers",
    subtopic: "Opposite pointers",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/squares-of-a-sorted-array/",
    description_summary: "Given a sorted integer array (possibly negative), return an array of the squares of each number in non-decreasing order.",
    solution: {
      intuition: "After squaring, the largest magnitudes live at the two outer extremes (most negative on the left, most positive on the right). Pick the larger extreme and fill the result from back to front.",
      approach: "Squaring and sorting takes O(N log N). Filling from the ends inward runs in O(N).",
      code: "def sortedSquares(nums):\n    n = len(nums)\n    res = [0] * n\n    l, r = 0, n - 1\n    for pos in range(n - 1, -1, -1):\n        if abs(nums[l]) > abs(nums[r]):\n            res[pos] = nums[l] * nums[l]\n            l += 1\n        else:\n            res[pos] = nums[r] * nums[r]\n            r -= 1\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> sortedSquares(vector<int>& nums) {\n        int n = (int)nums.size();\n        vector<int> res(n);\n        int l = 0, r = n - 1;\n        for (int pos = n - 1; pos >= 0; --pos) {\n            if (abs(nums[l]) > abs(nums[r])) {\n                res[pos] = nums[l] * nums[l];\n                ++l;\n            } else {\n                res[pos] = nums[r] * nums[r];\n                --r;\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(N) — output array"
    }
  },
  {
    id: 633,
    title: "Sum of Square Numbers",
    concept: "Two Pointers",
    subtopic: "Opposite pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/sum-of-square-numbers/",
    description_summary: "Given a non-negative integer c, determine whether there exist two integers a and b such that a^2 + b^2 == c.",
    solution: {
      intuition: "Treat [0, 1, ..., floor(sqrt(c))] as a sorted search space and run Two Sum II with opposite pointers comparing a^2 + b^2 against c.",
      approach: "Opposite pointers from 0 and isqrt(c) solve it in O(sqrt(c)) time and O(1) space.",
      code: "import math\n\ndef judgeSquareSum(c):\n    l, r = 0, math.isqrt(c)\n    while l <= r:\n        s = l * l + r * r\n        if s == c:\n            return True\n        if s < c:\n            l += 1\n        else:\n            r -= 1\n    return False",
      code_cpp: "class Solution {\npublic:\n    bool judgeSquareSum(int c) {\n        long long l = 0, r = (long long)sqrt(c);\n        while (l <= r) {\n            long long s = l * l + r * r;\n            if (s == c) {\n                return true;\n            }\n            if (s < c) {\n                ++l;\n            } else {\n                --r;\n            }\n        }\n        return false;\n    }\n};",
      time_complexity: "O(sqrt(c)) — pointer range is [0, sqrt(c)]",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 611,
    title: "Valid Triangle Number",
    concept: "Two Pointers",
    subtopic: "Opposite pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/valid-triangle-number/",
    description_summary: "Count the number of triplets from nums that can form valid triangle side lengths.",
    solution: {
      intuition: "Sort sides ascending and fix the longest side c = nums[k]. For any pair (l, r) with nums[l] + nums[r] > c, ALL indices between l and r paired with r also exceed c—adding (r - l) triangles at once!",
      approach: "Brute force is O(N^3). Sorting + counting valid pairs below each largest side runs in O(N^2).",
      code: "def triangleNumber(nums):\n    nums.sort()\n    ans = 0\n    for k in range(len(nums) - 1, 1, -1):\n        l, r = 0, k - 1\n        while l < r:\n            if nums[l] + nums[r] > nums[k]:\n                ans += r - l\n                r -= 1\n            else:\n                l += 1\n    return ans",
      code_cpp: "class Solution {\npublic:\n    int triangleNumber(vector<int>& nums) {\n        sort(nums.begin(), nums.end());\n        int ans = 0;\n        for (int k = (int)nums.size() - 1; k >= 2; --k) {\n            int l = 0, r = k - 1;\n            while (l < r) {\n                if (nums[l] + nums[r] > nums[k]) {\n                    ans += r - l;\n                    --r;\n                } else {\n                    ++l;\n                }\n            }\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(N^2) — sorting plus nested pointer sweep",
      space_complexity: "O(1) — auxiliary space"
    }
  },
  {
    id: 1750,
    title: "Minimum Length of String After Deleting Similar Ends",
    concept: "Two Pointers",
    subtopic: "Opposite pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-length-of-string-after-deleting-similar-ends/",
    description_summary: "Repeatedly remove non-empty matching prefix and suffix blocks made of the same single character and return the remaining length.",
    solution: {
      intuition: "As long as l < r and s[l] == s[r], greedily peel off the entire run of that character from the left and from the right.",
      approach: "Opposite pointers advance past matching runs in O(N) time and O(1) space.",
      code: "def minimumLength(s):\n    l, r = 0, len(s) - 1\n    while l < r and s[l] == s[r]:\n        ch = s[l]\n        while l <= r and s[l] == ch:\n            l += 1\n        while l <= r and s[r] == ch:\n            r -= 1\n    return r - l + 1",
      code_cpp: "class Solution {\npublic:\n    int minimumLength(string s) {\n        int l = 0, r = (int)s.size() - 1;\n        while (l < r && s[l] == s[r]) {\n            char ch = s[l];\n            while (l <= r && s[l] == ch) {\n                ++l;\n            }\n            while (l <= r && s[r] == ch) {\n                --r;\n            }\n        }\n        return r - l + 1;\n    }\n};",
      time_complexity: "O(N) — each character visited once",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 26,
    title: "Remove Duplicates from Sorted Array",
    concept: "Two Pointers",
    subtopic: "Fast/slow pointers",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
    description_summary: "Remove duplicates in-place from a sorted array so each unique element appears once and return the new length k.",
    solution: {
      intuition: "Use a write pointer (slow) marking the end of the clean prefix, and a read pointer (fast) scanning ahead. Only copy fast into slow whenever a brand-new value appears.",
      approach: "Fast/slow in-place compaction in O(N) time and O(1) space.",
      code: "def removeDuplicates(nums):\n    if not nums:\n        return 0\n    slow = 1\n    for fast in range(1, len(nums)):\n        if nums[fast] != nums[slow - 1]:\n            nums[slow] = nums[fast]\n            slow += 1\n    return slow",
      code_cpp: "class Solution {\npublic:\n    int removeDuplicates(vector<int>& nums) {\n        if (nums.empty()) {\n            return 0;\n        }\n        int slow = 1;\n        for (int fast = 1; fast < (int)nums.size(); ++fast) {\n            if (nums[fast] != nums[slow - 1]) {\n                nums[slow++] = nums[fast];\n            }\n        }\n        return slow;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 80,
    title: "Remove Duplicates from Sorted Array II",
    concept: "Two Pointers",
    subtopic: "Fast/slow pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/",
    description_summary: "Modify a sorted array in-place so each unique element appears at most twice and return the resulting length.",
    solution: {
      intuition: "In a sorted array, a number can be written safely if it differs from the element two positions behind the write cursor (nums[slow - 2]). That generalizes cleanly to at-most-k duplicates.",
      approach: "Slow/fast in-place overwrite checking nums[fast] != nums[slow - 2].",
      code: "def removeDuplicates(nums):\n    slow = 0\n    for x in nums:\n        if slow < 2 or x != nums[slow - 2]:\n            nums[slow] = x\n            slow += 1\n    return slow",
      code_cpp: "class Solution {\npublic:\n    int removeDuplicates(vector<int>& nums) {\n        int slow = 0;\n        for (int x : nums) {\n            if (slow < 2 || x != nums[slow - 2]) {\n                nums[slow++] = x;\n            }\n        }\n        return slow;\n    }\n};",
      time_complexity: "O(N) — single linear pass",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 27,
    title: "Remove Element",
    concept: "Two Pointers",
    subtopic: "Fast/slow pointers",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/remove-element/",
    description_summary: "Remove all occurrences of val in nums in-place and return the count of remaining elements.",
    solution: {
      intuition: "Maintain a write index for elements we want to keep; whenever the scan index sees something != val, copy it to the write index.",
      approach: "Single fast/slow compaction pass in O(N) time and O(1) space.",
      code: "def removeElement(nums, val):\n    slow = 0\n    for x in nums:\n        if x != val:\n            nums[slow] = x\n            slow += 1\n    return slow",
      code_cpp: "class Solution {\npublic:\n    int removeElement(vector<int>& nums, int val) {\n        int slow = 0;\n        for (int x : nums) {\n            if (x != val) {\n                nums[slow++] = x;\n            }\n        }\n        return slow;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 283,
    title: "Move Zeroes",
    concept: "Two Pointers",
    subtopic: "Fast/slow pointers",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/move-zeroes/",
    description_summary: "Move all 0s to the end of nums in-place while preserving the relative order of non-zero elements.",
    solution: {
      intuition: "Swap every non-zero element encountered by fast into the slow write slot. Any zeros naturally get pushed rightward without extra passes.",
      approach: "In-place fast/slow swapping minimizes writes when zeros are sparse.",
      code: "def moveZeroes(nums):\n    slow = 0\n    for fast in range(len(nums)):\n        if nums[fast] != 0:\n            nums[slow], nums[fast] = nums[fast], nums[slow]\n            slow += 1",
      code_cpp: "class Solution {\npublic:\n    void moveZeroes(vector<int>& nums) {\n        int slow = 0;\n        for (int fast = 0; fast < (int)nums.size(); ++fast) {\n            if (nums[fast] != 0) {\n                swap(nums[slow++], nums[fast]);\n            }\n        }\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 392,
    title: "Is Subsequence",
    concept: "Two Pointers",
    subtopic: "Fast/slow pointers",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/is-subsequence/",
    description_summary: "Return true if string s is a subsequence of string t.",
    solution: {
      intuition: "Scan t with a fast pointer and advance the pointer on s only when the current characters match. You succeed if the s pointer reaches the end.",
      approach: "Two-pointer greedy matching in O(len(t)) time and O(1) space.",
      code: "def isSubsequence(s, t):\n    i = 0\n    for ch in t:\n        if i < len(s) and s[i] == ch:\n            i += 1\n    return i == len(s)",
      code_cpp: "class Solution {\npublic:\n    bool isSubsequence(string s, string t) {\n        size_t i = 0;\n        for (char ch : t) {\n            if (i < s.size() && s[i] == ch) {\n                ++i;\n            }\n        }\n        return i == s.size();\n    }\n};",
      time_complexity: "O(N + M) — linear scan of t",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 524,
    title: "Longest Word in Dictionary through Deleting",
    concept: "Two Pointers",
    subtopic: "Fast/slow pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/longest-word-in-dictionary-through-deleting/",
    description_summary: "Find the longest string in dictionary that can be formed by deleting characters from s (break ties lexicographically).",
    solution: {
      intuition: "Check each dictionary word as a subsequence of s using two pointers, and keep the longest (or lexicographically smallest on ties) valid candidate.",
      approach: "Subsequence test per dictionary word without sorting the whole dictionary.",
      code: "def findLongestWord(s, dictionary):\n    def is_sub(w):\n        i = 0\n        for ch in s:\n            if i < len(w) and w[i] == ch:\n                i += 1\n        return i == len(w)\n\n    best = \"\"\n    for w in dictionary:\n        if is_sub(w) and (len(w) > len(best) or (len(w) == len(best) and w < best)):\n            best = w\n    return best",
      code_cpp: "class Solution {\npublic:\n    string findLongestWord(string s, vector<string>& dictionary) {\n        auto isSub = [&](const string& w) {\n            size_t i = 0;\n            for (char ch : s) {\n                if (i < w.size() && w[i] == ch) {\n                    ++i;\n                }\n            }\n            return i == w.size();\n        };\n        string best;\n        for (const string& w : dictionary) {\n            if (isSub(w) && (w.size() > best.size() || (w.size() == best.size() && w < best))) {\n                best = w;\n            }\n        }\n        return best;\n    }\n};",
      time_complexity: "O(D * N) — D words checked against string of length N",
      space_complexity: "O(1) — auxiliary space"
    }
  },
  {
    id: 844,
    title: "Backspace String Compare",
    concept: "Two Pointers",
    subtopic: "Fast/slow pointers",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/backspace-string-compare/",
    description_summary: "Check if two strings are equal after processing '#' as backspace characters, ideally in O(1) space.",
    solution: {
      intuition: "Going forward requires a stack because '#' cancels earlier characters. Going BACKWARD lets you count pending '#' skips and immediately know which characters survive!",
      approach: "Stack takes O(N) space. Backward two-pointer skip simulation runs in O(N + M) time and O(1) space.",
      code: "def backspaceCompare(s, t):\n    def next_valid(st, idx):\n        skip = 0\n        while idx >= 0:\n            if st[idx] == '#':\n                skip += 1\n                idx -= 1\n            elif skip > 0:\n                skip -= 1\n                idx -= 1\n            else:\n                break\n        return idx\n\n    i, j = len(s) - 1, len(t) - 1\n    while i >= 0 or j >= 0:\n        i = next_valid(s, i)\n        j = next_valid(t, j)\n        if (i >= 0) != (j >= 0):\n            return False\n        if i >= 0 and s[i] != t[j]:\n            return False\n        i -= 1\n        j -= 1\n    return True",
      code_cpp: "class Solution {\npublic:\n    bool backspaceCompare(string s, string t) {\n        auto nextValid = [](const string& st, int idx) {\n            int skip = 0;\n            while (idx >= 0) {\n                if (st[idx] == '#') {\n                    ++skip;\n                    --idx;\n                } else if (skip > 0) {\n                    --skip;\n                    --idx;\n                } else {\n                    break;\n                }\n            }\n            return idx;\n        };\n        int i = (int)s.size() - 1, j = (int)t.size() - 1;\n        while (i >= 0 || j >= 0) {\n            i = nextValid(s, i);\n            j = nextValid(t, j);\n            if ((i >= 0) != (j >= 0)) {\n                return false;\n            }\n            if (i >= 0 && s[i] != t[j]) {\n                return false;\n            }\n            --i;\n            --j;\n        }\n        return true;\n    }\n};",
      time_complexity: "O(N + M) — backward scan",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1089,
    title: "Duplicate Zeros",
    concept: "Two Pointers",
    subtopic: "Fast/slow pointers",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/duplicate-zeros/",
    description_summary: "Duplicate each occurrence of zero in a fixed-length array in-place, shifting remaining elements right and discarding overflow.",
    solution: {
      intuition: "Count zeros first to know the virtual expanded length, then write backwards from the end so unread elements are never overwritten before you read them.",
      approach: "Shifting forward takes O(N^2). Backward two-pointer write executes in-place in O(N).",
      code: "def duplicateZeros(arr):\n    n = len(arr)\n    zeros = arr.count(0)\n    i, j = n - 1, n + zeros - 1\n    while i < j:\n        if j < n:\n            arr[j] = arr[i]\n        if arr[i] == 0:\n            j -= 1\n            if j < n:\n                arr[j] = 0\n        i -= 1\n        j -= 1",
      code_cpp: "class Solution {\npublic:\n    void duplicateZeros(vector<int>& arr) {\n        int n = (int)arr.size();\n        int zeros = (int)count(arr.begin(), arr.end(), 0);\n        int i = n - 1, j = n + zeros - 1;\n        while (i < j) {\n            if (j < n) {\n                arr[j] = arr[i];\n            }\n            if (arr[i] == 0) {\n                --j;\n                if (j < n) {\n                    arr[j] = 0;\n                }\n            }\n            --i;\n            --j;\n        }\n    }\n};",
      time_complexity: "O(N) — two linear passes",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 443,
    title: "String Compression",
    concept: "Two Pointers",
    subtopic: "Fast/slow pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/string-compression/",
    description_summary: "Compress consecutive repeating characters in-place into [char, count digits...] and return the new array length.",
    solution: {
      intuition: "Read groups of identical characters with a fast pointer while writing compressed tokens back into the front with a slow pointer. Because compression never expands a group, slow never overtakes fast.",
      approach: "In-place group counting and digit writing in O(N) time and O(1) space.",
      code: "def compress(chars):\n    write = 0\n    read = 0\n    n = len(chars)\n    while read < n:\n        ch = chars[read]\n        count = 0\n        while read < n and chars[read] == ch:\n            read += 1\n            count += 1\n        chars[write] = ch\n        write += 1\n        if count > 1:\n            for d in str(count):\n                chars[write] = d\n                write += 1\n    return write",
      code_cpp: "class Solution {\npublic:\n    int compress(vector<char>& chars) {\n        int write = 0, read = 0, n = (int)chars.size();\n        while (read < n) {\n            char ch = chars[read];\n            int count = 0;\n            while (read < n && chars[read] == ch) {\n                ++read;\n                ++count;\n            }\n            chars[write++] = ch;\n            if (count > 1) {\n                for (char d : to_string(count)) {\n                    chars[write++] = d;\n                }\n            }\n        }\n        return write;\n    }\n};",
      time_complexity: "O(N) — single linear scan",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 189,
    title: "Rotate Array",
    concept: "Two Pointers",
    subtopic: "Partitioning",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/rotate-array/",
    description_summary: "Rotate an integer array to the right by k steps in-place.",
    solution: {
      intuition: "Three reversals turn a rotation into pure mirror flips: reverse the entire array, reverse the first k elements, then reverse the remaining n - k elements.",
      approach: "Extra array takes O(N) space. Three-way two-pointer reversal runs in O(N) time and O(1) space.",
      code: "def rotate(nums, k):\n    n = len(nums)\n    k %= n\n    def rev(l, r):\n        while l < r:\n            nums[l], nums[r] = nums[r], nums[l]\n            l += 1\n            r -= 1\n    rev(0, n - 1)\n    rev(0, k - 1)\n    rev(k, n - 1)",
      code_cpp: "class Solution {\npublic:\n    void rotate(vector<int>& nums, int k) {\n        int n = (int)nums.size();\n        k %= n;\n        auto rev = [&](int l, int r) {\n            while (l < r) {\n                swap(nums[l++], nums[r--]);\n            }\n        };\n        rev(0, n - 1);\n        rev(0, k - 1);\n        rev(k, n - 1);\n    }\n};",
      time_complexity: "O(N) — each element reversed twice",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 31,
    title: "Next Permutation",
    concept: "Two Pointers",
    subtopic: "Partitioning",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/next-permutation/",
    description_summary: "Rearrange numbers into the lexicographically next greater permutation in-place, or lowest order if already maximal.",
    solution: {
      intuition: "Walk from right to left to find the first dip (nums[i] < nums[i+1]) where the suffix is no longer descending. Swap nums[i] with the smallest number larger than it in the suffix, then reverse the descending suffix to make it as small as possible.",
      approach: "O(N) single backward scan, single swap, and two-pointer suffix reversal.",
      code: "def nextPermutation(nums):\n    n = len(nums)\n    i = n - 2\n    while i >= 0 and nums[i] >= nums[i + 1]:\n        i -= 1\n    if i >= 0:\n        j = n - 1\n        while nums[j] <= nums[i]:\n            j -= 1\n        nums[i], nums[j] = nums[j], nums[i]\n    l, r = i + 1, n - 1\n    while l < r:\n        nums[l], nums[r] = nums[r], nums[l]\n        l += 1\n        r -= 1",
      code_cpp: "class Solution {\npublic:\n    void nextPermutation(vector<int>& nums) {\n        int n = (int)nums.size();\n        int i = n - 2;\n        while (i >= 0 && nums[i] >= nums[i + 1]) {\n            --i;\n        }\n        if (i >= 0) {\n            int j = n - 1;\n            while (nums[j] <= nums[i]) {\n                --j;\n            }\n            swap(nums[i], nums[j]);\n        }\n        int l = i + 1, r = n - 1;\n        while (l < r) {\n            swap(nums[l++], nums[r--]);\n        }\n    }\n};",
      time_complexity: "O(N) — linear scan and reversal",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 75,
    title: "Sort Colors",
    concept: "Two Pointers",
    subtopic: "Partitioning",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/sort-colors/",
    description_summary: "Sort an array containing 0s, 1s, and 2s in-place in a single pass.",
    solution: {
      intuition: "Dutch National Flag 3-way partition: keep 0s before low, 1s between low and mid, 2s after high. When mid sees 0, swap with low and advance both; when mid sees 2, swap with high and shrink high (do not advance mid yet because the incoming item is uninspected).",
      approach: "Two-pass counting sort works, while 3-pointer partitioning sorts in one pass and O(1) space.",
      code: "def sortColors(nums):\n    low, mid, high = 0, 0, len(nums) - 1\n    while mid <= high:\n        if nums[mid] == 0:\n            nums[low], nums[mid] = nums[mid], nums[low]\n            low += 1\n            mid += 1\n        elif nums[mid] == 1:\n            mid += 1\n        else:\n            nums[mid], nums[high] = nums[high], nums[mid]\n            high -= 1",
      code_cpp: "class Solution {\npublic:\n    void sortColors(vector<int>& nums) {\n        int low = 0, mid = 0, high = (int)nums.size() - 1;\n        while (mid <= high) {\n            if (nums[mid] == 0) {\n                swap(nums[low++], nums[mid++]);\n            } else if (nums[mid] == 1) {\n                ++mid;\n            } else {\n                swap(nums[mid], nums[high--]);\n            }\n        }\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 905,
    title: "Sort Array By Parity",
    concept: "Two Pointers",
    subtopic: "Partitioning",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/sort-array-by-parity/",
    description_summary: "Move all even integers to the front of the array followed by all odd integers.",
    solution: {
      intuition: "Use Hoare-style opposite pointers: find an odd on the left and an even on the right, then swap them.",
      approach: "In-place 2-way partition in O(N) time and O(1) space.",
      code: "def sortArrayByParity(nums):\n    l, r = 0, len(nums) - 1\n    while l < r:\n        if nums[l] % 2 > nums[r] % 2:\n            nums[l], nums[r] = nums[r], nums[l]\n        if nums[l] % 2 == 0:\n            l += 1\n        if nums[r] % 2 == 1:\n            r -= 1\n    return nums",
      code_cpp: "class Solution {\npublic:\n    vector<int> sortArrayByParity(vector<int>& nums) {\n        int l = 0, r = (int)nums.size() - 1;\n        while (l < r) {\n            if (nums[l] % 2 > nums[r] % 2) {\n                swap(nums[l], nums[r]);\n            }\n            if (nums[l] % 2 == 0) {\n                ++l;\n            }\n            if (nums[r] % 2 == 1) {\n                --r;\n            }\n        }\n        return nums;\n    }\n};",
      time_complexity: "O(N) — single inward pass",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 922,
    title: "Sort Array By Parity II",
    concept: "Two Pointers",
    subtopic: "Partitioning",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/sort-array-by-parity-ii/",
    description_summary: "Rearrange an array with half even and half odd numbers so every even index holds an even number and every odd index holds an odd number.",
    solution: {
      intuition: "Put one pointer on even indices (0, 2, 4...) and one on odd indices (1, 3, 5...). Whenever both point to misplaced values, swap them.",
      approach: "Two striding pointers fix parity mismatches in-place in O(N) time and O(1) space.",
      code: "def sortArrayByParityII(nums):\n    even, odd = 0, 1\n    n = len(nums)\n    while even < n and odd < n:\n        if nums[even] % 2 == 0:\n            even += 2\n        elif nums[odd] % 2 == 1:\n            odd += 2\n        else:\n            nums[even], nums[odd] = nums[odd], nums[even]\n            even += 2\n            odd += 2\n    return nums",
      code_cpp: "class Solution {\npublic:\n    vector<int> sortArrayByParityII(vector<int>& nums) {\n        int even = 0, odd = 1, n = (int)nums.size();\n        while (even < n && odd < n) {\n            if (nums[even] % 2 == 0) {\n                even += 2;\n            } else if (nums[odd] % 2 == 1) {\n                odd += 2;\n            } else {\n                swap(nums[even], nums[odd]);\n                even += 2;\n                odd += 2;\n            }\n        }\n        return nums;\n    }\n};",
      time_complexity: "O(N) — linear scan",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 2149,
    title: "Rearrange Array Elements by Sign",
    concept: "Two Pointers",
    subtopic: "Partitioning",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/rearrange-array-elements-by-sign/",
    description_summary: "Rearrange an array with equal positive and negative numbers so signs alternate starting with positive while preserving relative order.",
    solution: {
      intuition: "Because relative order must be preserved, assign positives directly to even indices (0, 2, 4...) and negatives to odd indices (1, 3, 5...) in a single pass.",
      approach: "Splitting into two lists then merging takes two passes; writing with pos/neg write cursors takes one pass.",
      code: "def rearrangeArray(nums):\n    res = [0] * len(nums)\n    pos, neg = 0, 1\n    for x in nums:\n        if x > 0:\n            res[pos] = x\n            pos += 2\n        else:\n            res[neg] = x\n            neg += 2\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> rearrangeArray(vector<int>& nums) {\n        vector<int> res(nums.size());\n        int pos = 0, neg = 1;\n        for (int x : nums) {\n            if (x > 0) {\n                res[pos] = x;\n                pos += 2;\n            } else {\n                res[neg] = x;\n                neg += 2;\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(N) — output array"
    }
  }
);
