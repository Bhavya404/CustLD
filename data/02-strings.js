window.DSA_PROBLEMS.push(
  {
    id: 14,
    title: "Longest Common Prefix",
    concept: "Strings",
    subtopic: "Matching",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/longest-common-prefix/",
    description_summary: "Find the longest common prefix string shared among an array of strings, or return an empty string if none exists.",
    solution: {
      intuition: "Walk column by column through the first word. The moment any other word ends or disagrees at index i, the common prefix stops right before i.",
      approach: "Vertical scanning compares character i across all words and exits on the first mismatch without allocating intermediate strings.",
      code: "def longestCommonPrefix(strs):\n    if not strs:\n        return \"\"\n    for i, ch in enumerate(strs[0]):\n        for s in strs[1:]:\n            if i >= len(s) or s[i] != ch:\n                return strs[0][:i]\n    return strs[0]",
      code_cpp: "class Solution {\npublic:\n    string longestCommonPrefix(vector<string>& strs) {\n        if (strs.empty()) {\n            return \"\";\n        }\n        for (size_t i = 0; i < strs[0].size(); ++i) {\n            char ch = strs[0][i];\n            for (size_t j = 1; j < strs.size(); ++j) {\n                if (i >= strs[j].size() || strs[j][i] != ch) {\n                    return strs[0].substr(0, i);\n                }\n            }\n        }\n        return strs[0];\n    }\n};",
      time_complexity: "O(S) — S is sum of all characters in the worst case",
      space_complexity: "O(1) — constant auxiliary space"
    }
  },
  {
    id: 58,
    title: "Length of Last Word",
    concept: "Strings",
    subtopic: "String manipulation",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/length-of-last-word/",
    description_summary: "Given a string s consisting of words and spaces, return the length of the last word in the string.",
    solution: {
      intuition: "Start from the back of the string, skip any trailing spaces, then count non-space characters until the next space or start of string.",
      approach: "Splitting the whole string uses O(N) memory. Scanning backwards from the end takes O(1) extra space.",
      code: "def lengthOfLastWord(s):\n    i = len(s) - 1\n    while i >= 0 and s[i] == ' ':\n        i -= 1\n    length = 0\n    while i >= 0 and s[i] != ' ':\n        length += 1\n        i -= 1\n    return length",
      code_cpp: "class Solution {\npublic:\n    int lengthOfLastWord(string s) {\n        int i = (int)s.size() - 1;\n        while (i >= 0 && s[i] == ' ') {\n            --i;\n        }\n        int length = 0;\n        while (i >= 0 && s[i] != ' ') {\n            ++length;\n            --i;\n        }\n        return length;\n    }\n};",
      time_complexity: "O(N) — worst-case single backward scan",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 151,
    title: "Reverse Words in a String",
    concept: "Strings",
    subtopic: "String manipulation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/reverse-words-in-a-string/",
    description_summary: "Reverse the order of words in a string, collapsing multiple spaces and trimming leading/trailing whitespace.",
    solution: {
      intuition: "Tokenize valid words by skipping whitespace (or reverse the whole string then each word in-place for mutable buffers) and join them with single spaces in reverse order.",
      approach: "Scanning right-to-left extracts each word boundary cleanly in O(N) time and builds the normalized output.",
      code: "def reverseWords(s):\n    words = []\n    i = len(s) - 1\n    while i >= 0:\n        while i >= 0 and s[i] == ' ':\n            i -= 1\n        if i < 0:\n            break\n        j = i\n        while i >= 0 and s[i] != ' ':\n            i -= 1\n        words.append(s[i + 1:j + 1])\n    return ' '.join(words)",
      code_cpp: "class Solution {\npublic:\n    string reverseWords(string s) {\n        string res;\n        int i = (int)s.size() - 1;\n        while (i >= 0) {\n            while (i >= 0 && s[i] == ' ') {\n                --i;\n            }\n            if (i < 0) {\n                break;\n            }\n            int j = i;\n            while (i >= 0 && s[i] != ' ') {\n                --i;\n            }\n            if (!res.empty()) {\n                res += ' ';\n            }\n            res.append(s, i + 1, j - i);\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — linear scan",
      space_complexity: "O(N) — output string buffer"
    }
  },
  {
    id: 1021,
    title: "Remove Outermost Parentheses",
    concept: "Strings",
    subtopic: "String manipulation",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/remove-outermost-parentheses/",
    description_summary: "Decompose a valid parentheses string into primitive blocks and remove the outermost '(' and ')' of every primitive block.",
    solution: {
      intuition: "Track nesting depth. An opening '(' is outer only when depth was 0 before it; a closing ')' is outer only when depth drops back to 0 after it. Keep everything else.",
      approach: "Instead of building a stack of characters, a single integer depth counter decides in O(1) whether to emit each character.",
      code: "def removeOuterParentheses(s):\n    res = []\n    depth = 0\n    for ch in s:\n        if ch == '(':\n            if depth > 0:\n                res.append(ch)\n            depth += 1\n        else:\n            depth -= 1\n            if depth > 0:\n                res.append(ch)\n    return ''.join(res)",
      code_cpp: "class Solution {\npublic:\n    string removeOuterParentheses(string s) {\n        string res;\n        int depth = 0;\n        for (char ch : s) {\n            if (ch == '(') {\n                if (depth > 0) {\n                    res += ch;\n                }\n                ++depth;\n            } else {\n                --depth;\n                if (depth > 0) {\n                    res += ch;\n                }\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(N) — output list"
    }
  },
  {
    id: 1903,
    title: "Largest Odd Number in String",
    concept: "Strings",
    subtopic: "String manipulation",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/largest-odd-number-in-string/",
    description_summary: "Return the largest-valued odd integer (as a string) that is a non-empty substring of numeric string num, or empty string if none exists.",
    solution: {
      intuition: "A number is odd solely based on its last digit, and longer prefixes always beat shorter ones when there are no leading zeros. Find the rightmost odd digit and take the entire prefix up to it.",
      approach: "Checking all substrings is O(N^2). Scanning from right to left stops at the first odd digit in O(N).",
      code: "def largestOddNumber(num):\n    for i in range(len(num) - 1, -1, -1):\n        if int(num[i]) % 2 == 1:\n            return num[:i + 1]\n    return \"\"",
      code_cpp: "class Solution {\npublic:\n    string largestOddNumber(string num) {\n        for (int i = (int)num.size() - 1; i >= 0; --i) {\n            if ((num[i] - '0') % 2 == 1) {\n                return num.substr(0, i + 1);\n            }\n        }\n        return \"\";\n    }\n};",
      time_complexity: "O(N) — single backward scan",
      space_complexity: "O(1) — auxiliary space"
    }
  },
  {
    id: 796,
    title: "Rotate String",
    concept: "Strings",
    subtopic: "Matching",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/rotate-string/",
    description_summary: "Return true if string s can become goal after some number of left shifts.",
    solution: {
      intuition: "Every cyclic rotation of s appears as a contiguous window inside (s + s). Just check equal lengths and substring membership inside s + s.",
      approach: "Simulating N rotations takes O(N^2). Checking len(s) == len(goal) and goal in (s + s) runs cleanly in linear/KMP time.",
      code: "def rotateString(s, goal):\n    return len(s) == len(goal) and goal in (s + s)",
      code_cpp: "class Solution {\npublic:\n    bool rotateString(string s, string goal) {\n        return s.size() == goal.size() && (s + s).find(goal) != string::npos;\n    }\n};",
      time_complexity: "O(N) — linear substring match on doubled string",
      space_complexity: "O(N) — concatenated string s + s"
    }
  },
  {
    id: 205,
    title: "Isomorphic Strings",
    concept: "Strings",
    subtopic: "Frequency",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/isomorphic-strings/",
    description_summary: "Determine if characters in string s can be replaced one-to-one to form string t while preserving order.",
    solution: {
      intuition: "Two strings are isomorphic when every character pair (s[i], t[i]) has the exact same 'last seen position' (or two consistent bijection maps) at every step.",
      approach: "Verify both s->t and t->s mappings simultaneously in a single pass.",
      code: "def isIsomorphic(s, t):\n    s2t, t2s = {}, {}\n    for a, b in zip(s, t):\n        if s2t.get(a, b) != b or t2s.get(b, a) != a:\n            return False\n        s2t[a] = b\n        t2s[b] = a\n    return True",
      code_cpp: "class Solution {\npublic:\n    bool isIsomorphic(string s, string t) {\n        unordered_map<char, char> s2t, t2s;\n        for (size_t i = 0; i < s.size(); ++i) {\n            char a = s[i], b = t[i];\n            if ((s2t.count(a) && s2t[a] != b) || (t2s.count(b) && t2s[b] != a)) {\n                return false;\n            }\n            s2t[a] = b;\n            t2s[b] = a;\n        }\n        return true;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — bounded by ASCII alphabet size"
    }
  },
  {
    id: 383,
    title: "Ransom Note",
    concept: "Strings",
    subtopic: "Frequency",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/ransom-note/",
    description_summary: "Return true if ransomNote can be constructed using letters from magazine (each magazine letter used at most once).",
    solution: {
      intuition: "Count available letter cutouts in magazine, then spend one cutout per letter in ransomNote. If any letter count drops below zero, construction fails.",
      approach: "A 26-letter frequency array tracks supply and demand in linear time.",
      code: "def canConstruct(ransomNote, magazine):\n    if len(ransomNote) > len(magazine):\n        return False\n    freq = [0] * 26\n    for ch in magazine:\n        freq[ord(ch) - 97] += 1\n    for ch in ransomNote:\n        idx = ord(ch) - 97\n        freq[idx] -= 1\n        if freq[idx] < 0:\n            return False\n    return True",
      code_cpp: "class Solution {\npublic:\n    bool canConstruct(string ransomNote, string magazine) {\n        if (ransomNote.size() > magazine.size()) {\n            return false;\n        }\n        int freq[26] = {};\n        for (char ch : magazine) {\n            freq[ch - 'a']++;\n        }\n        for (char ch : ransomNote) {\n            if (--freq[ch - 'a'] < 0) {\n                return false;\n            }\n        }\n        return true;\n    }\n};",
      time_complexity: "O(N + M) — linear scan of both strings",
      space_complexity: "O(1) — fixed 26-element array"
    }
  },
  {
    id: 387,
    title: "First Unique Character in a String",
    concept: "Strings",
    subtopic: "Frequency",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/first-unique-character-in-a-string/",
    description_summary: "Find the first non-repeating character in a string and return its index, or -1 if none exists.",
    solution: {
      intuition: "You cannot know a letter is unique until you finish reading the string. Count frequencies in pass 1, then find the earliest character with count 1 in pass 2.",
      approach: "Brute force checks O(N^2) pairs. Two-pass 26-slot counting runs in O(N) time and O(1) space.",
      code: "def firstUniqChar(s):\n    freq = [0] * 26\n    for ch in s:\n        freq[ord(ch) - 97] += 1\n    for i, ch in enumerate(s):\n        if freq[ord(ch) - 97] == 1:\n            return i\n    return -1",
      code_cpp: "class Solution {\npublic:\n    int firstUniqChar(string s) {\n        int freq[26] = {};\n        for (char ch : s) {\n            freq[ch - 'a']++;\n        }\n        for (int i = 0; i < (int)s.size(); ++i) {\n            if (freq[s[i] - 'a'] == 1) {\n                return i;\n            }\n        }\n        return -1;\n    }\n};",
      time_complexity: "O(N) — two linear passes",
      space_complexity: "O(1) — fixed 26-slot array"
    }
  },
  {
    id: 451,
    title: "Sort Characters By Frequency",
    concept: "Strings",
    subtopic: "Frequency",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/sort-characters-by-frequency/",
    description_summary: "Sort the characters of string s in decreasing order based on how many times each character appears.",
    solution: {
      intuition: "Frequencies cannot exceed len(s). Group characters into frequency buckets from 1 to N and concatenate buckets from highest frequency down to 1.",
      approach: "Sorting unique chars takes O(N + K log K). Bucket sort guarantees strict O(N) time.",
      code: "from collections import Counter\n\ndef frequencySort(s):\n    counts = Counter(s)\n    buckets = [[] for _ in range(len(s) + 1)]\n    for ch, f in counts.items():\n        buckets[f].append(ch * f)\n    res = []\n    for f in range(len(buckets) - 1, 0, -1):\n        res.extend(buckets[f])\n    return ''.join(res)",
      code_cpp: "class Solution {\npublic:\n    string frequencySort(string s) {\n        unordered_map<char, int> counts;\n        for (char ch : s) {\n            counts[ch]++;\n        }\n        vector<vector<char>> buckets(s.size() + 1);\n        for (const auto& [ch, f] : counts) {\n            buckets[f].push_back(ch);\n        }\n        string res;\n        res.reserve(s.size());\n        for (int f = (int)s.size(); f >= 1; --f) {\n            for (char ch : buckets[f]) {\n                res.append(f, ch);\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — counting plus bucket traversal",
      space_complexity: "O(N) — frequency buckets and output"
    }
  },
  {
    id: 1657,
    title: "Determine if Two Strings Are Close",
    concept: "Strings",
    subtopic: "Frequency",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/determine-if-two-strings-are-close/",
    description_summary: "Return true if word1 can transform into word2 using arbitrary character swaps and global swaps between two existing character types.",
    solution: {
      intuition: "Free swaps mean letter order does not matter; global renaming means which letter holds which count does not matter. Only two invariants must match: the exact set of distinct letters, and the sorted multiset of their frequencies.",
      approach: "Compare character bitmasks/sets and sorted 26-letter frequency distributions.",
      code: "from collections import Counter\n\ndef closeStrings(word1, word2):\n    if len(word1) != len(word2):\n        return False\n    c1, c2 = Counter(word1), Counter(word2)\n    return set(c1.keys()) == set(c2.keys()) and sorted(c1.values()) == sorted(c2.values())",
      code_cpp: "class Solution {\npublic:\n    bool closeStrings(string word1, string word2) {\n        if (word1.size() != word2.size()) {\n            return false;\n        }\n        vector<int> c1(26, 0), c2(26, 0);\n        for (char ch : word1) c1[ch - 'a']++;\n        for (char ch : word2) c2[ch - 'a']++;\n        for (int i = 0; i < 26; ++i) {\n            if ((c1[i] == 0) != (c2[i] == 0)) {\n                return false;\n            }\n        }\n        sort(c1.begin(), c1.end());\n        sort(c2.begin(), c2.end());\n        return c1 == c2;\n    }\n};",
      time_complexity: "O(N) — 26-element sort is constant time",
      space_complexity: "O(1) — fixed 26-letter alphabet"
    }
  },
  {
    id: 1781,
    title: "Sum of Beauty of All Substrings",
    concept: "Strings",
    subtopic: "Frequency",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/sum-of-beauty-of-all-substrings/",
    description_summary: "Return the sum of (max_freq - min_nonzero_freq) across all substrings of s.",
    solution: {
      intuition: "Fix a starting index i and extend j rightward while updating a 26-element frequency array incrementally. At each step, finding max and min non-zero frequency across 26 letters takes constant time.",
      approach: "Enumerate all O(N^2) substrings with incremental 26-slot counts instead of recounting from scratch in O(N^3).",
      code: "def beautySum(s):\n    n = len(s)\n    total = 0\n    for i in range(n):\n        freq = [0] * 26\n        for j in range(i, n):\n            freq[ord(s[j]) - 97] += 1\n            hi = max(freq)\n            lo = min(f for f in freq if f > 0)\n            total += hi - lo\n    return total",
      code_cpp: "class Solution {\npublic:\n    int beautySum(string s) {\n        int n = (int)s.size();\n        int total = 0;\n        for (int i = 0; i < n; ++i) {\n            int freq[26] = {};\n            for (int j = i; j < n; ++j) {\n                freq[s[j] - 'a']++;\n                int hi = 0, lo = n;\n                for (int f : freq) {\n                    if (f > 0) {\n                        hi = max(hi, f);\n                        lo = min(lo, f);\n                    }\n                }\n                total += hi - lo;\n            }\n        }\n        return total;\n    }\n};",
      time_complexity: "O(26 * N^2) — quadratic substring sweep",
      space_complexity: "O(1) — fixed 26-slot array"
    }
  },
  {
    id: 1160,
    title: "Find Words That Can Be Formed by Characters",
    concept: "Strings",
    subtopic: "Frequency",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/find-words-that-can-be-formed-by-characters/",
    description_summary: "Return the sum of lengths of all words that can be formed by characters from chars (each character used once per word).",
    solution: {
      intuition: "Build a supply count of chars once. For each word, verify that no letter's demand exceeds the available supply.",
      approach: "Compare 26-slot frequency counts per word against the baseline supply array.",
      code: "from collections import Counter\n\ndef countCharacters(words, chars):\n    supply = Counter(chars)\n    ans = 0\n    for w in words:\n        need = Counter(w)\n        if all(need[ch] <= supply[ch] for ch in need):\n            ans += len(w)\n    return ans",
      code_cpp: "class Solution {\npublic:\n    int countCharacters(vector<string>& words, string chars) {\n        int supply[26] = {};\n        for (char ch : chars) {\n            supply[ch - 'a']++;\n        }\n        int ans = 0;\n        for (const string& w : words) {\n            int need[26] = {};\n            bool ok = true;\n            for (char ch : w) {\n                int idx = ch - 'a';\n                if (++need[idx] > supply[idx]) {\n                    ok = false;\n                    break;\n                }\n            }\n            if (ok) {\n                ans += (int)w.size();\n            }\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(C + sum(len(w))) — linear in total characters",
      space_complexity: "O(1) — bounded by 26 lowercase letters"
    }
  },
  {
    id: 1347,
    title: "Minimum Number of Steps to Make Two Strings Anagram",
    concept: "Strings",
    subtopic: "Anagrams",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram/",
    description_summary: "Given two equal-length strings s and t, return the minimum character replacements in t to make t an anagram of s.",
    solution: {
      intuition: "Every excess character in s that t lacks requires exactly one replacement. Sum all positive surplus counts (freq_s[c] - freq_t[c]).",
      approach: "Use a single 26-element balance array: increment for s, decrement for t, and sum positive entries.",
      code: "def minSteps(s, t):\n    diff = [0] * 26\n    for a, b in zip(s, t):\n        diff[ord(a) - 97] += 1\n        diff[ord(b) - 97] -= 1\n    return sum(x for x in diff if x > 0)",
      code_cpp: "class Solution {\npublic:\n    int minSteps(string s, string t) {\n        int diff[26] = {};\n        for (size_t i = 0; i < s.size(); ++i) {\n            diff[s[i] - 'a']++;\n            diff[t[i] - 'a']--;\n        }\n        int ans = 0;\n        for (int x : diff) {\n            if (x > 0) {\n                ans += x;\n            }\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — 26-slot array"
    }
  },
  {
    id: 2186,
    title: "Minimum Number of Steps to Make Two Strings Anagram II",
    concept: "Strings",
    subtopic: "Anagrams",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii/",
    description_summary: "Return the minimum number of character insertions across both s and t to make them anagrams of each other.",
    solution: {
      intuition: "You can only add characters, never remove them. For each letter a..z, the smaller count must be raised to match the larger count—requiring |count_s[c] - count_t[c]| insertions.",
      approach: "Track net letter differences in a 26-slot array and sum absolute values.",
      code: "def minSteps(s, t):\n    diff = [0] * 26\n    for ch in s:\n        diff[ord(ch) - 97] += 1\n    for ch in t:\n        diff[ord(ch) - 97] -= 1\n    return sum(abs(x) for x in diff)",
      code_cpp: "class Solution {\npublic:\n    int minSteps(string s, string t) {\n        int diff[26] = {};\n        for (char ch : s) diff[ch - 'a']++;\n        for (char ch : t) diff[ch - 'a']--;\n        int ans = 0;\n        for (int x : diff) {\n            ans += abs(x);\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(N + M) — linear scan of both strings",
      space_complexity: "O(1) — 26-slot array"
    }
  },
  {
    id: 2273,
    title: "Find Resultant Array After Removing Anagrams",
    concept: "Strings",
    subtopic: "Anagrams",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/",
    description_summary: "Repeatedly remove any word that is an anagram of the word immediately before it, and return the final array.",
    solution: {
      intuition: "Removing an adjacent anagram never changes the anagram signature of the surviving predecessor. Compare each word's character frequency against the last kept word.",
      approach: "Single pass maintaining the frequency tuple of the last kept word in O(N * K).",
      code: "from collections import Counter\n\ndef removeAnagrams(words):\n    res = []\n    prev_sig = None\n    for w in words:\n        sig = tuple(sorted(Counter(w).items()))\n        if sig != prev_sig:\n            res.append(w)\n            prev_sig = sig\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<string> removeAnagrams(vector<string>& words) {\n        vector<string> res;\n        vector<int> prevSig;\n        for (const string& w : words) {\n            vector<int> sig(26, 0);\n            for (char ch : w) {\n                sig[ch - 'a']++;\n            }\n            if (sig != prevSig) {\n                res.push_back(w);\n                prevSig = move(sig);\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N * K) — N words of length K (alphabet <= 26)",
      space_complexity: "O(N * K) — output list"
    }
  },
  {
    id: 28,
    title: "Find the Index of the First Occurrence in a String",
    concept: "Strings",
    subtopic: "Matching",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/",
    description_summary: "Return the index of the first occurrence of needle in haystack, or -1 if needle is not part of haystack.",
    solution: {
      intuition: "KMP avoids re-checking characters we already matched. Precompute the Longest Proper Prefix-Suffix (LPS) table on needle so a mismatch jumps straight to the longest valid prefix.",
      approach: "Naive sliding comparison is O(N * M). KMP guarantees O(N + M) worst-case matching.",
      code: "def strStr(haystack, needle):\n    if not needle:\n        return 0\n    m, n = len(needle), len(haystack)\n    lps = [0] * m\n    j = 0\n    for i in range(1, m):\n        while j > 0 and needle[i] != needle[j]:\n            j = lps[j - 1]\n        if needle[i] == needle[j]:\n            j += 1\n            lps[i] = j\n    j = 0\n    for i in range(n):\n        while j > 0 and haystack[i] != needle[j]:\n            j = lps[j - 1]\n        if haystack[i] == needle[j]:\n            j += 1\n            if j == m:\n                return i - m + 1\n    return -1",
      code_cpp: "class Solution {\npublic:\n    int strStr(string haystack, string needle) {\n        if (needle.empty()) {\n            return 0;\n        }\n        int m = (int)needle.size(), n = (int)haystack.size();\n        vector<int> lps(m, 0);\n        for (int i = 1, j = 0; i < m; ++i) {\n            while (j > 0 && needle[i] != needle[j]) {\n                j = lps[j - 1];\n            }\n            if (needle[i] == needle[j]) {\n                lps[i] = ++j;\n            }\n        }\n        for (int i = 0, j = 0; i < n; ++i) {\n            while (j > 0 && haystack[i] != needle[j]) {\n                j = lps[j - 1];\n            }\n            if (haystack[i] == needle[j]) {\n                if (++j == m) {\n                    return i - m + 1;\n                }\n            }\n        }\n        return -1;\n    }\n};",
      time_complexity: "O(N + M) — KMP prefix table plus linear scan",
      space_complexity: "O(M) — LPS table for needle"
    }
  },
  {
    id: 459,
    title: "Repeated Substring Pattern",
    concept: "Strings",
    subtopic: "Matching",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/repeated-substring-pattern/",
    description_summary: "Check if a non-empty string can be constructed by repeating a substring of itself multiple times.",
    solution: {
      intuition: "If s is periodic with block length p, then shifting s inside (s + s) reveals s again before reaching the end. Stripping the first and last character of (s + s) hides trivial full matches while preserving shifted ones.",
      approach: "Testing divisors takes O(N * sqrt(N)). Checking s in (s + s)[1:-1] (or KMP LPS check) runs in O(N).",
      code: "def repeatedSubstringPattern(s):\n    return s in (s + s)[1:-1]",
      code_cpp: "class Solution {\npublic:\n    bool repeatedSubstringPattern(string s) {\n        string doubled = s + s;\n        return doubled.substr(1, doubled.size() - 2).find(s) != string::npos;\n    }\n};",
      time_complexity: "O(N) — linear substring match",
      space_complexity: "O(N) — doubled string"
    }
  },
  {
    id: 686,
    title: "Repeated String Match",
    concept: "Strings",
    subtopic: "Matching",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/repeated-string-match/",
    description_summary: "Return the minimum number of times string a must be repeated so that string b is a substring of it, or -1 if impossible.",
    solution: {
      intuition: "To cover b, a must repeat at least ceil(len(b) / len(a)) times. At most one extra copy may be needed to cover partial overhangs on both ends—never more.",
      approach: "Repeat a enough times to reach len(b), test b in repeated, and test one more repetition if needed.",
      code: "import math\n\ndef repeatedStringMatch(a, b):\n    k = math.ceil(len(b) / len(a))\n    if b in a * k:\n        return k\n    if b in a * (k + 1):\n        return k + 1\n    return -1",
      code_cpp: "class Solution {\npublic:\n    int repeatedStringMatch(string a, string b) {\n        int k = (int)((b.size() + a.size() - 1) / a.size());\n        string rep;\n        rep.reserve(a.size() * (k + 1));\n        for (int i = 0; i < k; ++i) {\n            rep += a;\n        }\n        if (rep.find(b) != string::npos) {\n            return k;\n        }\n        rep += a;\n        if (rep.find(b) != string::npos) {\n            return k + 1;\n        }\n        return -1;\n    }\n};",
      time_complexity: "O(N + M) — linear matching with KMP/Rabin-Karp/Python find",
      space_complexity: "O(N + M) — repeated string"
    }
  },
  {
    id: 214,
    title: "Shortest Palindrome",
    concept: "Strings",
    subtopic: "Matching",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/shortest-palindrome/",
    description_summary: "Prepend the minimum number of characters to the front of string s to transform it into a palindrome.",
    solution: {
      intuition: "Prepending mirrors the non-palindromic suffix in front. So minimizing prepends equals finding the longest palindromic PREFIX of s! Concatenate s + '#' + reverse(s) and compute KMP's LPS value at the end.",
      approach: "Brute force checks prefixes in O(N^2). KMP on (s + '#' + rev) finds the longest palindromic prefix in O(N).",
      code: "def shortestPalindrome(s):\n    rev = s[::-1]\n    combo = s + '#' + rev\n    lps = [0] * len(combo)\n    j = 0\n    for i in range(1, len(combo)):\n        while j > 0 and combo[i] != combo[j]:\n            j = lps[j - 1]\n        if combo[i] == combo[j]:\n            j += 1\n            lps[i] = j\n    keep = lps[-1]\n    return rev[:len(s) - keep] + s",
      code_cpp: "class Solution {\npublic:\n    string shortestPalindrome(string s) {\n        string rev(s.rbegin(), s.rend());\n        string combo = s + \"#\" + rev;\n        vector<int> lps(combo.size(), 0);\n        for (size_t i = 1, j = 0; i < combo.size(); ++i) {\n            while (j > 0 && combo[i] != combo[j]) {\n                j = lps[j - 1];\n            }\n            if (combo[i] == combo[j]) {\n                lps[i] = (int)(++j);\n            }\n        }\n        int keep = lps.back();\n        return rev.substr(0, s.size() - keep) + s;\n    }\n};",
      time_complexity: "O(N) — KMP LPS computation",
      space_complexity: "O(N) — combined string and LPS array"
    }
  },
  {
    id: 1392,
    title: "Longest Happy Prefix",
    concept: "Strings",
    subtopic: "Matching",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/longest-happy-prefix/",
    description_summary: "Return the longest non-empty proper prefix of s that is also a suffix of s.",
    solution: {
      intuition: "The definition of a 'happy prefix' is literally the last entry of KMP's Longest Proper Prefix-Suffix (LPS) table!",
      approach: "Rolling hash works in O(N) with collision risk; KMP's LPS table is exact and deterministic in O(N).",
      code: "def longestPrefix(s):\n    lps = [0] * len(s)\n    j = 0\n    for i in range(1, len(s)):\n        while j > 0 and s[i] != s[j]:\n            j = lps[j - 1]\n        if s[i] == s[j]:\n            j += 1\n            lps[i] = j\n    return s[:lps[-1]]",
      code_cpp: "class Solution {\npublic:\n    string longestPrefix(string s) {\n        vector<int> lps(s.size(), 0);\n        for (size_t i = 1, j = 0; i < s.size(); ++i) {\n            while (j > 0 && s[i] != s[j]) {\n                j = lps[j - 1];\n            }\n            if (s[i] == s[j]) {\n                lps[i] = (int)(++j);\n            }\n        }\n        return s.substr(0, lps.back());\n    }\n};",
      time_complexity: "O(N) — linear KMP failure function",
      space_complexity: "O(N) — LPS table"
    }
  },
  {
    id: 890,
    title: "Find and Replace Pattern",
    concept: "Strings",
    subtopic: "Matching",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/find-and-replace-pattern/",
    description_summary: "Return all words in the list that are isomorphic (bijective letter mapping) to the given pattern.",
    solution: {
      intuition: "Normalize every word into a canonical integer sequence based on first-appearance order (e.g., 'abb' -> (0,1,1) and 'mee' -> (0,1,1)). Words match pattern iff their canonical codes match.",
      approach: "Canonicalize pattern once and compare each word's normalized signature in O(N * K).",
      code: "def findAndReplacePattern(words, pattern):\n    def normalize(w):\n        seen = {}\n        return [seen.setdefault(ch, len(seen)) for ch in w]\n    target = normalize(pattern)\n    return [w for w in words if normalize(w) == target]",
      code_cpp: "class Solution {\npublic:\n    vector<string> findAndReplacePattern(vector<string>& words, string pattern) {\n        auto normalize = [](const string& w) {\n            unordered_map<char, int> seen;\n            vector<int> code;\n            code.reserve(w.size());\n            for (char ch : w) {\n                if (!seen.count(ch)) {\n                    seen[ch] = (int)seen.size();\n                }\n                code.push_back(seen[ch]);\n            }\n            return code;\n        };\n        vector<int> target = normalize(pattern);\n        vector<string> res;\n        for (const string& w : words) {\n            if (normalize(w) == target) {\n                res.push_back(w);\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N * K) — N words of length K",
      space_complexity: "O(K) — canonical pattern representation"
    }
  },
  {
    id: 13,
    title: "Roman to Integer",
    concept: "Strings",
    subtopic: "String manipulation",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/roman-to-integer/",
    description_summary: "Convert a Roman numeral string into an integer.",
    solution: {
      intuition: "Roman numerals normally add left to right, EXCEPT when a smaller symbol sits before a larger one (like IV or CM), in which case it subtracts instead of adding.",
      approach: "Look ahead one character: subtract val[i] if val[i] < val[i+1], otherwise add it.",
      code: "def romanToInt(s):\n    vals = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}\n    total = 0\n    for i, ch in enumerate(s):\n        if i + 1 < len(s) and vals[ch] < vals[s[i + 1]]:\n            total -= vals[ch]\n        else:\n            total += vals[ch]\n    return total",
      code_cpp: "class Solution {\npublic:\n    int romanToInt(string s) {\n        unordered_map<char, int> vals = {\n            {'I', 1}, {'V', 5}, {'X', 10}, {'L', 50},\n            {'C', 100}, {'D', 500}, {'M', 1000}\n        };\n        int total = 0;\n        for (size_t i = 0; i < s.size(); ++i) {\n            if (i + 1 < s.size() && vals[s[i]] < vals[s[i + 1]]) {\n                total -= vals[s[i]];\n            } else {\n                total += vals[s[i]];\n            }\n        }\n        return total;\n    }\n};",
      time_complexity: "O(N) — single pass over Roman numeral",
      space_complexity: "O(1) — fixed 7-symbol lookup table"
    }
  },
  {
    id: 12,
    title: "Integer to Roman",
    concept: "Strings",
    subtopic: "String manipulation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/integer-to-roman/",
    description_summary: "Convert an integer in [1, 3999] to its Roman numeral representation.",
    solution: {
      intuition: "Include the 6 subtractive pairs (CM, CD, XC, XL, IX, IV) right inside a descending value table. Then greedily peel off the largest fitting symbol just like making coin change.",
      approach: "Descending table of 13 Roman tokens turns conversion into a clean greedy loop.",
      code: "def intToRoman(num):\n    table = [\n        (1000, 'M'), (900, 'CM'), (500, 'D'), (400, 'CD'),\n        (100, 'C'), (90, 'XC'), (50, 'L'), (40, 'XL'),\n        (10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')\n    ]\n    res = []\n    for val, sym in table:\n        if num == 0:\n            break\n        cnt, num = divmod(num, val)\n        if cnt:\n            res.append(sym * cnt)\n    return ''.join(res)",
      code_cpp: "class Solution {\npublic:\n    string intToRoman(int num) {\n        const vector<pair<int, string>> table = {\n            {1000, \"M\"}, {900, \"CM\"}, {500, \"D\"}, {400, \"CD\"},\n            {100, \"C\"}, {90, \"XC\"}, {50, \"L\"}, {40, \"XL\"},\n            {10, \"X\"}, {9, \"IX\"}, {5, \"V\"}, {4, \"IV\"}, {1, \"I\"}\n        };\n        string res;\n        for (const auto& [val, sym] : table) {\n            while (num >= val) {\n                res += sym;\n                num -= val;\n            }\n            if (num == 0) {\n                break;\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(1) — bounded by max 3999 (at most 15 symbols)",
      space_complexity: "O(1) — fixed symbol table"
    }
  },
  {
    id: 8,
    title: "String to Integer (atoi)",
    concept: "Strings",
    subtopic: "String manipulation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/string-to-integer-atoi/",
    description_summary: "Implement myAtoi(s) to parse an optional sign and digits with 32-bit signed integer clamping.",
    solution: {
      intuition: "Process the string as a strict state machine: skip leading spaces, read at most one sign, accumulate digits while clamping early before overflowing 32-bit bounds.",
      approach: "Linear pointer scan checking overflow against (2^31 - 1) // 10 before multiplying by 10.",
      code: "def myAtoi(s):\n    i, n = 0, len(s)\n    while i < n and s[i] == ' ':\n        i += 1\n    sign = 1\n    if i < n and s[i] in ('+', '-'):\n        if s[i] == '-':\n            sign = -1\n        i += 1\n    INT_MAX, INT_MIN = (1 << 31) - 1, -(1 << 31)\n    res = 0\n    while i < n and s[i].isdigit():\n        d = ord(s[i]) - 48\n        if res > (INT_MAX - d) // 10:\n            return INT_MAX if sign == 1 else INT_MIN\n        res = res * 10 + d\n        i += 1\n    return sign * res",
      code_cpp: "class Solution {\npublic:\n    int myAtoi(string s) {\n        int i = 0, n = (int)s.size();\n        while (i < n && s[i] == ' ') {\n            ++i;\n        }\n        int sign = 1;\n        if (i < n && (s[i] == '+' || s[i] == '-')) {\n            if (s[i] == '-') {\n                sign = -1;\n            }\n            ++i;\n        }\n        int res = 0;\n        while (i < n && isdigit((unsigned char)s[i])) {\n            int d = s[i] - '0';\n            if (res > (INT_MAX - d) / 10) {\n                return sign == 1 ? INT_MAX : INT_MIN;\n            }\n            res = res * 10 + d;\n            ++i;\n        }\n        return sign * res;\n    }\n};",
      time_complexity: "O(N) — single linear scan",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 6,
    title: "Zigzag Conversion",
    concept: "Strings",
    subtopic: "String manipulation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/zigzag-conversion/",
    description_summary: "Write a string in a zigzag pattern across numRows rows and return the string read row by row.",
    solution: {
      intuition: "You do not need a 2D grid with empty columns. Simply maintain numRows lists and bounce a row cursor down from 0 to numRows-1 and back up to 0.",
      approach: "Simulate the bounce direction (+1 / -1) and append characters into row buffers in O(N).",
      code: "def convert(s, numRows):\n    if numRows == 1 or numRows >= len(s):\n        return s\n    rows = [[] for _ in range(numRows)]\n    r, step = 0, 1\n    for ch in s:\n        rows[r].append(ch)\n        if r == 0:\n            step = 1\n        elif r == numRows - 1:\n            step = -1\n        r += step\n    return ''.join(''.join(row) for row in rows)",
      code_cpp: "class Solution {\npublic:\n    string convert(string s, int numRows) {\n        if (numRows == 1 || numRows >= (int)s.size()) {\n            return s;\n        }\n        vector<string> rows(numRows);\n        int r = 0, step = 1;\n        for (char ch : s) {\n            rows[r] += ch;\n            if (r == 0) {\n                step = 1;\n            } else if (r == numRows - 1) {\n                step = -1;\n            }\n            r += step;\n        }\n        string res;\n        res.reserve(s.size());\n        for (const string& row : rows) {\n            res += row;\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — each character appended once",
      space_complexity: "O(N) — row buffers"
    }
  },
  {
    id: 38,
    title: "Count and Say",
    concept: "Strings",
    subtopic: "String manipulation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/count-and-say/",
    description_summary: "Return the nth term of the run-length encoded Count-and-Say sequence starting from '1'.",
    solution: {
      intuition: "Each term simply describes the previous term aloud using run-length encoding: group consecutive identical digits and emit '<count><digit>'.",
      approach: "Iteratively apply run-length encoding n - 1 times using two pointers.",
      code: "def countAndSay(n):\n    cur = '1'\n    for _ in range(n - 1):\n        nxt = []\n        i = 0\n        while i < len(cur):\n            j = i\n            while j < len(cur) and cur[j] == cur[i]:\n                j += 1\n            nxt.append(str(j - i))\n            nxt.append(cur[i])\n            i = j\n        cur = ''.join(nxt)\n    return cur",
      code_cpp: "class Solution {\npublic:\n    string countAndSay(int n) {\n        string cur = \"1\";\n        for (int step = 1; step < n; ++step) {\n            string nxt;\n            size_t i = 0;\n            while (i < cur.size()) {\n                size_t j = i;\n                while (j < cur.size() && cur[j] == cur[i]) {\n                    ++j;\n                }\n                nxt += to_string(j - i);\n                nxt += cur[i];\n                i = j;\n            }\n            cur = move(nxt);\n        }\n        return cur;\n    }\n};",
      time_complexity: "O(N * L) — L is term length (grows exponentially up to ~1.3^N)",
      space_complexity: "O(L) — stores current and next string"
    }
  },
  {
    id: 165,
    title: "Compare Version Numbers",
    concept: "Strings",
    subtopic: "String manipulation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/compare-version-numbers/",
    description_summary: "Compare two dot-separated version strings ignoring leading zeros and treating missing trailing revisions as 0.",
    solution: {
      intuition: "Walk both version strings simultaneously with two cursors, parsing one dot-delimited integer chunk at a time. If one string ends early, treat its remaining chunks as 0.",
      approach: "Splitting allocates string arrays; two-pointer chunk parsing runs in O(1) extra space.",
      code: "def compareVersion(version1, version2):\n    i = j = 0\n    n1, n2 = len(version1), len(version2)\n    while i < n1 or j < n2:\n        v1 = v2 = 0\n        while i < n1 and version1[i] != '.':\n            v1 = v1 * 10 + int(version1[i])\n            i += 1\n        while j < n2 and version2[j] != '.':\n            v2 = v2 * 10 + int(version2[j])\n            j += 1\n        if v1 != v2:\n            return 1 if v1 > v2 else -1\n        i += 1\n        j += 1\n    return 0",
      code_cpp: "class Solution {\npublic:\n    int compareVersion(string version1, string version2) {\n        size_t i = 0, j = 0;\n        size_t n1 = version1.size(), n2 = version2.size();\n        while (i < n1 || j < n2) {\n            long long v1 = 0, v2 = 0;\n            while (i < n1 && version1[i] != '.') {\n                v1 = v1 * 10 + (version1[i] - '0');\n                ++i;\n            }\n            while (j < n2 && version2[j] != '.') {\n                v2 = v2 * 10 + (version2[j] - '0');\n                ++j;\n            }\n            if (v1 != v2) {\n                return v1 > v2 ? 1 : -1;\n            }\n            ++i;\n            ++j;\n        }\n        return 0;\n    }\n};",
      time_complexity: "O(N + M) — single scan of both strings",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 271,
    title: "Encode and Decode Strings",
    concept: "Strings",
    subtopic: "String manipulation",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/encode-and-decode-strings/",
    description_summary: "Design an algorithm to encode a list of strings to a single string and decode it back losslessly for any characters.",
    solution: {
      intuition: "Any delimiter like '#' or ',' can appear inside user strings. Length-prefix framing ('5#hello') tells the decoder the exact byte count to read next, making internal characters irrelevant.",
      approach: "Prefix each string with '<len>#' during encode; parse length up to '#' and slice exact count during decode.",
      code: "class Codec:\n    def encode(self, strs):\n        return ''.join(f'{len(s)}#{s}' for s in strs)\n\n    def decode(self, s):\n        res = []\n        i = 0\n        while i < len(s):\n            j = s.find('#', i)\n            length = int(s[i:j])\n            start = j + 1\n            res.append(s[start:start + length])\n            i = start + length\n        return res",
      code_cpp: "class Codec {\npublic:\n    string encode(vector<string>& strs) {\n        string out;\n        for (const string& s : strs) {\n            out += to_string(s.size()) + '#' + s;\n        }\n        return out;\n    }\n\n    vector<string> decode(string s) {\n        vector<string> res;\n        size_t i = 0;\n        while (i < s.size()) {\n            size_t j = s.find('#', i);\n            size_t length = stoul(s.substr(i, j - i));\n            size_t start = j + 1;\n            res.push_back(s.substr(start, length));\n            i = start + length;\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — total characters across all strings",
      space_complexity: "O(N) — encoded/decoded buffers"
    }
  },
  {
    id: 68,
    title: "Text Justification",
    concept: "Strings",
    subtopic: "String manipulation",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/text-justification/",
    description_summary: "Format words into lines of exact width maxWidth with evenly distributed spaces (left-biased extras) and left-aligned final line.",
    solution: {
      intuition: "Pack as many words greedily into a line as fit with at least one space between them. Then distribute leftover spaces across the gaps using divmod—giving the first (remainder) gaps one extra space.",
      approach: "Greedy line packing + clean gap-space math; handle single-word lines and the final line with left justification.",
      code: "def fullJustify(words, maxWidth):\n    res, line, length = [], [], 0\n    for w in words:\n        if length + len(line) + len(w) > maxWidth:\n            gaps = len(line) - 1\n            if gaps == 0:\n                res.append(line[0] + ' ' * (maxWidth - length))\n            else:\n                spaces, extra = divmod(maxWidth - length, gaps)\n                row = []\n                for i, word in enumerate(line[:-1]):\n                    row.append(word + ' ' * (spaces + (1 if i < extra else 0)))\n                row.append(line[-1])\n                res.append(''.join(row))\n            line, length = [], 0\n        line.append(w)\n        length += len(w)\n    last = ' '.join(line)\n    res.append(last + ' ' * (maxWidth - len(last)))\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<string> fullJustify(vector<string>& words, int maxWidth) {\n        vector<string> res;\n        vector<string> line;\n        int length = 0;\n        for (const string& w : words) {\n            if (length + (int)line.size() + (int)w.size() > maxWidth) {\n                int gaps = (int)line.size() - 1;\n                if (gaps == 0) {\n                    res.push_back(line[0] + string(maxWidth - length, ' '));\n                } else {\n                    int spaces = (maxWidth - length) / gaps;\n                    int extra = (maxWidth - length) % gaps;\n                    string row;\n                    for (int i = 0; i < gaps; ++i) {\n                        row += line[i];\n                        row.append(spaces + (i < extra ? 1 : 0), ' ');\n                    }\n                    row += line.back();\n                    res.push_back(move(row));\n                }\n                line.clear();\n                length = 0;\n            }\n            line.push_back(w);\n            length += (int)w.size();\n        }\n        string last;\n        for (size_t i = 0; i < line.size(); ++i) {\n            if (i > 0) last += ' ';\n            last += line[i];\n        }\n        last.append(maxWidth - last.size(), ' ');\n        res.push_back(move(last));\n        return res;\n    }\n};",
      time_complexity: "O(N * maxWidth) — total characters output",
      space_complexity: "O(maxWidth) — line construction buffer"
    }
  }
);
