window.DSA_PROBLEMS.push(
  {
    id: 104,
    title: "Maximum Depth of Binary Tree",
    concept: "Trees & BST",
    subtopic: "DFS",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
    description_summary: "Return the maximum depth (number of nodes along the longest root-to-leaf path) of a binary tree.",
    solution: {
      intuition: "A tree's height is simply 1 (for the root) plus the deeper of its left and right subtrees. An empty node contributes 0.",
      approach: "Bottom-up recursive DFS in O(N) time and O(H) stack space.",
      code: "def maxDepth(root):\n    if not root:\n        return 0\n    return 1 + max(maxDepth(root.left), maxDepth(root.right))",
      code_cpp: "class Solution {\npublic:\n    int maxDepth(TreeNode* root) {\n        if (!root) return 0;\n        return 1 + max(maxDepth(root->left), maxDepth(root->right));\n    }\n};",
      time_complexity: "O(N) — visits every node once",
      space_complexity: "O(H) — tree height recursion stack"
    }
  },
  {
    id: 111,
    title: "Minimum Depth of Binary Tree",
    concept: "Trees & BST",
    subtopic: "DFS",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/minimum-depth-of-binary-tree/",
    description_summary: "Find the shortest path length from the root node down to the nearest leaf node.",
    solution: {
      intuition: "Careful: a node with only ONE child is NOT a leaf! If one side is None, you cannot take min(0, other); you must follow the non-empty child. BFS finds the first leaf even faster.",
      approach: "BFS stops at the very first leaf encountered without exploring deeper levels.",
      code: "from collections import deque\n\ndef minDepth(root):\n    if not root:\n        return 0\n    q = deque([(root, 1)])\n    while q:\n        node, d = q.popleft()\n        if not node.left and not node.right:\n            return d\n        if node.left:\n            q.append((node.left, d + 1))\n        if node.right:\n            q.append((node.right, d + 1))\n    return 0",
      code_cpp: "class Solution {\npublic:\n    int minDepth(TreeNode* root) {\n        if (!root) return 0;\n        queue<pair<TreeNode*, int>> q;\n        q.push({root, 1});\n        while (!q.empty()) {\n            auto [node, d] = q.front();\n            q.pop();\n            if (!node->left && !node->right) return d;\n            if (node->left) q.push({node->left, d + 1});\n            if (node->right) q.push({node->right, d + 1});\n        }\n        return 0;\n    }\n};",
      time_complexity: "O(N) — early exit on shallowest leaf",
      space_complexity: "O(N) — BFS queue"
    }
  },
  {
    id: 100,
    title: "Same Tree",
    concept: "Trees & BST",
    subtopic: "DFS",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/same-tree/",
    description_summary: "Check if two binary trees are structurally identical and have matching node values.",
    solution: {
      intuition: "Two trees match iff both are None, or both exist with equal values AND matching left subtrees AND matching right subtrees.",
      approach: "Simultaneous recursive DFS over both roots.",
      code: "def isSameTree(p, q):\n    if not p and not q:\n        return True\n    if not p or not q or p.val != q.val:\n        return False\n    return isSameTree(p.left, q.left) and isSameTree(p.right, q.right)",
      code_cpp: "class Solution {\npublic:\n    bool isSameTree(TreeNode* p, TreeNode* q) {\n        if (!p && !q) return true;\n        if (!p || !q || p->val != q->val) return false;\n        return isSameTree(p->left, q->left) && isSameTree(p->right, q->right);\n    }\n};",
      time_complexity: "O(N) — proportional to smaller tree size",
      space_complexity: "O(H) — recursion depth"
    }
  },
  {
    id: 101,
    title: "Symmetric Tree",
    concept: "Trees & BST",
    subtopic: "DFS",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/symmetric-tree/",
    description_summary: "Determine whether a binary tree is a mirror reflection of itself around its center.",
    solution: {
      intuition: "Two subtrees mirror each other when their roots match, left.left mirrors right.right (outer pair), and left.right mirrors right.left (inner pair).",
      approach: "Recursive mirror DFS comparing (left, right) pairs.",
      code: "def isSymmetric(root):\n    def mirror(a, b):\n        if not a and not b:\n            return True\n        if not a or not b or a.val != b.val:\n            return False\n        return mirror(a.left, b.right) and mirror(a.right, b.left)\n    return mirror(root.left, root.right)",
      code_cpp: "class Solution {\npublic:\n    bool isSymmetric(TreeNode* root) {\n        if (!root) return true;\n        return mirror(root->left, root->right);\n    }\nprivate:\n    bool mirror(TreeNode* a, TreeNode* b) {\n        if (!a && !b) return true;\n        if (!a || !b || a->val != b->val) return false;\n        return mirror(a->left, b->right) && mirror(a->right, b->left);\n    }\n};",
      time_complexity: "O(N) — each node visited once",
      space_complexity: "O(H) — recursion stack"
    }
  },
  {
    id: 226,
    title: "Invert Binary Tree",
    concept: "Trees & BST",
    subtopic: "DFS",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/invert-binary-tree/",
    description_summary: "Mirror a binary tree by swapping the left and right children of every node.",
    solution: {
      intuition: "Swap left and right pointers at the current node, then recursively invert both children.",
      approach: "Pre-order DFS pointer swap.",
      code: "def invertTree(root):\n    if not root:\n        return None\n    root.left, root.right = invertTree(root.right), invertTree(root.left)\n    return root",
      code_cpp: "class Solution {\npublic:\n    TreeNode* invertTree(TreeNode* root) {\n        if (!root) return nullptr;\n        TreeNode* left = invertTree(root->right);\n        TreeNode* right = invertTree(root->left);\n        root->left = left;\n        root->right = right;\n        return root;\n    }\n};",
      time_complexity: "O(N) — visits all nodes",
      space_complexity: "O(H) — recursion depth"
    }
  },
  {
    id: 572,
    title: "Subtree of Another Tree",
    concept: "Trees & BST",
    subtopic: "DFS",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/subtree-of-another-tree/",
    description_summary: "Return true if subRoot is an exact subtree of root.",
    solution: {
      intuition: "Walk root via DFS; at each node check if the subtree rooted there is identical to subRoot (reusing Same Tree), or recurse into left/right children.",
      approach: "DFS checking Same Tree at each node (or O(N + M) via serialized KMP).",
      code: "def isSubtree(root, subRoot):\n    def same(a, b):\n        if not a and not b:\n            return True\n        if not a or not b or a.val != b.val:\n            return False\n        return same(a.left, b.left) and same(a.right, b.right)\n\n    if not root:\n        return False\n    if same(root, subRoot):\n        return True\n    return isSubtree(root.left, subRoot) or isSubtree(root.right, subRoot)",
      code_cpp: "class Solution {\npublic:\n    bool isSubtree(TreeNode* root, TreeNode* subRoot) {\n        if (!root) return false;\n        if (same(root, subRoot)) return true;\n        return isSubtree(root->left, subRoot) || isSubtree(root->right, subRoot);\n    }\nprivate:\n    bool same(TreeNode* a, TreeNode* b) {\n        if (!a && !b) return true;\n        if (!a || !b || a->val != b->val) return false;\n        return same(a->left, b->left) && same(a->right, b->right);\n    }\n};",
      time_complexity: "O(N * M) worst case",
      space_complexity: "O(H) — recursion stack"
    }
  },
  {
    id: 112,
    title: "Path Sum",
    concept: "Trees & BST",
    subtopic: "DFS",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/path-sum/",
    description_summary: "Return true if the tree has a root-to-leaf path whose node values sum to targetSum.",
    solution: {
      intuition: "Subtract node.val from targetSum as you step down. At a leaf node (no left and no right), check if the remaining sum equals node.val.",
      approach: "Top-down DFS carrying remaining target.",
      code: "def hasPathSum(root, targetSum):\n    if not root:\n        return False\n    if not root.left and not root.right:\n        return targetSum == root.val\n    rem = targetSum - root.val\n    return hasPathSum(root.left, rem) or hasPathSum(root.right, rem)",
      code_cpp: "class Solution {\npublic:\n    bool hasPathSum(TreeNode* root, int targetSum) {\n        if (!root) return false;\n        if (!root->left && !root->right) return targetSum == root->val;\n        int rem = targetSum - root->val;\n        return hasPathSum(root->left, rem) || hasPathSum(root->right, rem);\n    }\n};",
      time_complexity: "O(N) — visits each node at most once",
      space_complexity: "O(H) — recursion depth"
    }
  },
  {
    id: 113,
    title: "Path Sum II",
    concept: "Trees & BST",
    subtopic: "DFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/path-sum-ii/",
    description_summary: "Return all root-to-leaf paths where each path's sum equals targetSum.",
    solution: {
      intuition: "Maintain one shared path list while traversing top-down. When a leaf hits remaining == 0, snapshot a copy of path; always pop on backtrack so no extra path copies are made mid-way.",
      approach: "Backtracking DFS over root-to-leaf paths.",
      code: "def pathSum(root, targetSum):\n    res, path = [], []\n    def dfs(node, rem):\n        if not node:\n            return\n        path.append(node.val)\n        rem -= node.val\n        if not node.left and not node.right and rem == 0:\n            res.append(path[:])\n        dfs(node.left, rem)\n        dfs(node.right, rem)\n        path.pop()\n    dfs(root, targetSum)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> pathSum(TreeNode* root, int targetSum) {\n        vector<vector<int>> res;\n        vector<int> path;\n        dfs(root, targetSum, path, res);\n        return res;\n    }\nprivate:\n    void dfs(TreeNode* node, int rem, vector<int>& path, vector<vector<int>>& res) {\n        if (!node) return;\n        path.push_back(node->val);\n        rem -= node->val;\n        if (!node->left && !node->right && rem == 0) res.push_back(path);\n        dfs(node->left, rem, path, res);\n        dfs(node->right, rem, path, res);\n        path.pop_back();\n    }\n};",
      time_complexity: "O(N^2) worst case copying O(N) paths",
      space_complexity: "O(H) — recursion and current path"
    }
  },
  {
    id: 437,
    title: "Path Sum III",
    concept: "Trees & BST",
    subtopic: "DFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/path-sum-iii/",
    description_summary: "Count the number of downward paths (starting and ending at any nodes) whose values sum to targetSum.",
    solution: {
      intuition: "Apply Subarray Sum Equals K (LC 560) along every root-to-node branch! Store prefix sums on the active path in a hash map; add pref[cur - target] at each node and decrement pref[cur] when backtracking out of the subtree.",
      approach: "Prefix-sum frequency map + backtracking DFS solves in O(N) instead of O(N^2).",
      code: "from collections import defaultdict\n\ndef pathSum(root, targetSum):\n    pref = defaultdict(int)\n    pref[0] = 1\n    def dfs(node, cur):\n        if not node:\n            return 0\n        cur += node.val\n        cnt = pref[cur - targetSum]\n        pref[cur] += 1\n        cnt += dfs(node.left, cur) + dfs(node.right, cur)\n        pref[cur] -= 1\n        return cnt\n    return dfs(root, 0)",
      code_cpp: "class Solution {\npublic:\n    int pathSum(TreeNode* root, int targetSum) {\n        unordered_map<long long, int> pref;\n        pref[0] = 1;\n        return dfs(root, 0, targetSum, pref);\n    }\nprivate:\n    int dfs(TreeNode* node, long long cur, int target, unordered_map<long long, int>& pref) {\n        if (!node) return 0;\n        cur += node->val;\n        int cnt = pref.count(cur - target) ? pref[cur - target] : 0;\n        ++pref[cur];\n        cnt += dfs(node->left, cur, target, pref) + dfs(node->right, cur, target, pref);\n        --pref[cur];\n        return cnt;\n    }\n};",
      time_complexity: "O(N) — single tree traversal",
      space_complexity: "O(H) — prefix map along active branch"
    }
  },
  {
    id: 129,
    title: "Sum Root to Leaf Numbers",
    concept: "Trees & BST",
    subtopic: "DFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/sum-root-to-leaf-numbers/",
    description_summary: "Each root-to-leaf path forms a base-10 integer from its digits; return the total sum of all root-to-leaf numbers.",
    solution: {
      intuition: "Carry the accumulated integer down: new_val = cur * 10 + node.val. Return new_val at leaves and sum the left and right totals.",
      approach: "Top-down DFS with base-10 prefix accumulation.",
      code: "def sumNumbers(root):\n    def dfs(node, cur):\n        if not node:\n            return 0\n        cur = cur * 10 + node.val\n        if not node.left and not node.right:\n            return cur\n        return dfs(node.left, cur) + dfs(node.right, cur)\n    return dfs(root, 0)",
      code_cpp: "class Solution {\npublic:\n    int sumNumbers(TreeNode* root) {\n        return dfs(root, 0);\n    }\nprivate:\n    int dfs(TreeNode* node, int cur) {\n        if (!node) return 0;\n        cur = cur * 10 + node->val;\n        if (!node->left && !node->right) return cur;\n        return dfs(node->left, cur) + dfs(node->right, cur);\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(H) — recursion depth"
    }
  },
  {
    id: 1448,
    title: "Count Good Nodes in Binary Tree",
    concept: "Trees & BST",
    subtopic: "DFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/count-good-nodes-in-binary-tree/",
    description_summary: "Count nodes X where no node along the path from root to X has a value strictly greater than X.val.",
    solution: {
      intuition: "Pass the maximum value seen so far along the current root-to-node path. A node is 'good' iff node.val >= max_so_far.",
      approach: "Top-down DFS tracking path maximum.",
      code: "def goodNodes(root):\n    def dfs(node, max_so_far):\n        if not node:\n            return 0\n        good = 1 if node.val >= max_so_far else 0\n        nxt_max = max(max_so_far, node.val)\n        return good + dfs(node.left, nxt_max) + dfs(node.right, nxt_max)\n    return dfs(root, root.val)",
      code_cpp: "class Solution {\npublic:\n    int goodNodes(TreeNode* root) {\n        return dfs(root, root->val);\n    }\nprivate:\n    int dfs(TreeNode* node, int maxSoFar) {\n        if (!node) return 0;\n        int good = node->val >= maxSoFar ? 1 : 0;\n        int nxtMax = max(maxSoFar, node->val);\n        return good + dfs(node->left, nxtMax) + dfs(node->right, nxtMax);\n    }\n};",
      time_complexity: "O(N) — visits every node once",
      space_complexity: "O(H) — recursion depth"
    }
  },
  {
    id: 297,
    title: "Serialize and Deserialize Binary Tree",
    concept: "Trees & BST",
    subtopic: "DFS",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
    description_summary: "Design algorithms to serialize a binary tree into a string and reconstruct the exact tree back.",
    solution: {
      intuition: "Preorder traversal WITH explicit null markers ('#') uniquely determines any binary tree! During deserialization, read tokens sequentially from an iterator: build root, then recursively build left, then right.",
      approach: "Preorder DFS with '#' null markers.",
      code: "class Codec:\n    def serialize(self, root):\n        out = []\n        def dfs(node):\n            if not node:\n                out.append('#')\n                return\n            out.append(str(node.val))\n            dfs(node.left)\n            dfs(node.right)\n        dfs(root)\n        return ','.join(out)\n\n    def deserialize(self, data):\n        it = iter(data.split(','))\n        def build():\n            val = next(it)\n            if val == '#':\n                return None\n            node = TreeNode(int(val))\n            node.left = build()\n            node.right = build()\n            return node\n        return build()",
      code_cpp: "class Codec {\npublic:\n    string serialize(TreeNode* root) {\n        string out;\n        dfs(root, out);\n        return out;\n    }\n\n    TreeNode* deserialize(string data) {\n        stringstream ss(data);\n        return build(ss);\n    }\nprivate:\n    void dfs(TreeNode* node, string& out) {\n        if (!node) {\n            out += \"#,\";\n            return;\n        }\n        out += to_string(node->val) + \",\";\n        dfs(node->left, out);\n        dfs(node->right, out);\n    }\n\n    TreeNode* build(stringstream& ss) {\n        string token;\n        getline(ss, token, ',');\n        if (token == \"#\") return nullptr;\n        TreeNode* node = new TreeNode(stoi(token));\n        node->left = build(ss);\n        node->right = build(ss);\n        return node;\n    }\n};",
      time_complexity: "O(N) serialize and deserialize",
      space_complexity: "O(N) — serialized tokens and recursion stack"
    }
  },
  {
    id: 114,
    title: "Flatten Binary Tree to Linked List",
    concept: "Trees & BST",
    subtopic: "DFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/",
    description_summary: "Flatten a binary tree in-place into a right-skewed linked list matching its preorder traversal.",
    solution: {
      intuition: "Morris-style rewiring: for every node with a left subtree, find the rightmost node of that left subtree, attach node.right onto it, then move node.left to node.right and clear node.left!",
      approach: "Iterative Morris rewiring achieves O(N) time and O(1) space.",
      code: "def flatten(root):\n    cur = root\n    while cur:\n        if cur.left:\n            pred = cur.left\n            while pred.right:\n                pred = pred.right\n            pred.right = cur.right\n            cur.right = cur.left\n            cur.left = None\n        cur = cur.right",
      code_cpp: "class Solution {\npublic:\n    void flatten(TreeNode* root) {\n        TreeNode* cur = root;\n        while (cur) {\n            if (cur->left) {\n                TreeNode* pred = cur->left;\n                while (pred->right) pred = pred->right;\n                pred->right = cur->right;\n                cur->right = cur->left;\n                cur->left = nullptr;\n            }\n            cur = cur->right;\n        }\n    }\n};",
      time_complexity: "O(N) — each edge traversed at most twice",
      space_complexity: "O(1) — in-place pointer rewiring"
    }
  },
  {
    id: 968,
    title: "Binary Tree Cameras",
    concept: "Trees & BST",
    subtopic: "DFS",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/binary-tree-cameras/",
    description_summary: "Place the minimum number of cameras on tree nodes so every node is monitored by itself, its parent, or a child.",
    solution: {
      intuition: "Greedy post-order DFS! Never put a camera on a leaf if its parent can cover it. Each node reports 3 states upward: 0 (uncovered—needs parent camera), 1 (has camera), 2 (covered without camera).",
      approach: "Bottom-up greedy post-order DFS with 3 states in O(N) time.",
      code: "def minCameraCover(root):\n    cams = 0\n    def dfs(node):\n        nonlocal cams\n        if not node:\n            return 2\n        l, r = dfs(node.left), dfs(node.right)\n        if l == 0 or r == 0:\n            cams += 1\n            return 1\n        if l == 1 or r == 1:\n            return 2\n        return 0\n    if dfs(root) == 0:\n        cams += 1\n    return cams",
      code_cpp: "class Solution {\npublic:\n    int minCameraCover(TreeNode* root) {\n        int cams = 0;\n        if (dfs(root, cams) == 0) ++cams;\n        return cams;\n    }\nprivate:\n    int dfs(TreeNode* node, int& cams) {\n        if (!node) return 2;\n        int l = dfs(node->left, cams);\n        int r = dfs(node->right, cams);\n        if (l == 0 || r == 0) {\n            ++cams;\n            return 1;\n        }\n        if (l == 1 || r == 1) return 2;\n        return 0;\n    }\n};",
      time_complexity: "O(N) — single post-order traversal",
      space_complexity: "O(H) — recursion stack"
    }
  },
  {
    id: 102,
    title: "Binary Tree Level Order Traversal",
    concept: "Trees & BST",
    subtopic: "BFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    description_summary: "Return the level-by-level left-to-right traversal of a binary tree as a list of lists.",
    solution: {
      intuition: "Use a FIFO queue. Before draining each level, snapshot len(queue) so you process strictly the nodes belonging to the current depth before advancing to the next.",
      approach: "Standard BFS level-snapshot loop in O(N).",
      code: "from collections import deque\n\ndef levelOrder(root):\n    if not root:\n        return []\n    res = []\n    q = deque([root])\n    while q:\n        level = []\n        for _ in range(len(q)):\n            node = q.popleft()\n            level.append(node.val)\n            if node.left: q.append(node.left)\n            if node.right: q.append(node.right)\n        res.append(level)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> levelOrder(TreeNode* root) {\n        if (!root) return {};\n        vector<vector<int>> res;\n        queue<TreeNode*> q;\n        q.push(root);\n        while (!q.empty()) {\n            int sz = q.size();\n            vector<int> level;\n            level.reserve(sz);\n            for (int i = 0; i < sz; ++i) {\n                TreeNode* node = q.front();\n                q.pop();\n                level.push_back(node->val);\n                if (node->left) q.push(node->left);\n                if (node->right) q.push(node->right);\n            }\n            res.push_back(move(level));\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — visits each node once",
      space_complexity: "O(N) — max level width in queue"
    }
  },
  {
    id: 107,
    title: "Binary Tree Level Order Traversal II",
    concept: "Trees & BST",
    subtopic: "BFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/binary-tree-level-order-traversal-ii/",
    description_summary: "Return the bottom-up level order traversal (from leaves up to root).",
    solution: {
      intuition: "Collect levels top-down via BFS, then reverse the outer list of levels at the end.",
      approach: "Standard BFS + O(H) outer list reversal.",
      code: "from collections import deque\n\ndef levelOrderBottom(root):\n    if not root:\n        return []\n    res = []\n    q = deque([root])\n    while q:\n        level = []\n        for _ in range(len(q)):\n            node = q.popleft()\n            level.append(node.val)\n            if node.left: q.append(node.left)\n            if node.right: q.append(node.right)\n        res.append(level)\n    return res[::-1]",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> levelOrderBottom(TreeNode* root) {\n        if (!root) return {};\n        vector<vector<int>> res;\n        queue<TreeNode*> q;\n        q.push(root);\n        while (!q.empty()) {\n            int sz = q.size();\n            vector<int> level;\n            level.reserve(sz);\n            for (int i = 0; i < sz; ++i) {\n                TreeNode* node = q.front();\n                q.pop();\n                level.push_back(node->val);\n                if (node->left) q.push(node->left);\n                if (node->right) q.push(node->right);\n            }\n            res.push_back(move(level));\n        }\n        reverse(res.begin(), res.end());\n        return res;\n    }\n};",
      time_complexity: "O(N) — BFS plus reversal",
      space_complexity: "O(N) — queue and output"
    }
  },
  {
    id: 103,
    title: "Binary Tree Zigzag Level Order Traversal",
    concept: "Trees & BST",
    subtopic: "BFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/",
    description_summary: "Traverse a binary tree level by level alternating left-to-right and right-to-left.",
    solution: {
      intuition: "Run standard BFS, filling each level's fixed-size array either from 0..k-1 or k-1..0 depending on a boolean left_to_right flag.",
      approach: "BFS with alternating index placement.",
      code: "from collections import deque\n\ndef zigzagLevelOrder(root):\n    if not root:\n        return []\n    res = []\n    q = deque([root])\n    ltr = True\n    while q:\n        n = len(q)\n        level = [0] * n\n        for i in range(n):\n            node = q.popleft()\n            idx = i if ltr else n - 1 - i\n            level[idx] = node.val\n            if node.left: q.append(node.left)\n            if node.right: q.append(node.right)\n        res.append(level)\n        ltr = not ltr\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> zigzagLevelOrder(TreeNode* root) {\n        if (!root) return {};\n        vector<vector<int>> res;\n        queue<TreeNode*> q;\n        q.push(root);\n        bool ltr = true;\n        while (!q.empty()) {\n            int n = q.size();\n            vector<int> level(n);\n            for (int i = 0; i < n; ++i) {\n                TreeNode* node = q.front();\n                q.pop();\n                int idx = ltr ? i : n - 1 - i;\n                level[idx] = node->val;\n                if (node->left) q.push(node->left);\n                if (node->right) q.push(node->right);\n            }\n            res.push_back(move(level));\n            ltr = !ltr;\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — visits each node once",
      space_complexity: "O(N) — queue and output"
    }
  },
  {
    id: 199,
    title: "Binary Tree Right Side View",
    concept: "Trees & BST",
    subtopic: "BFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/binary-tree-right-side-view/",
    description_summary: "Return the values of the nodes visible when standing on the right side of the binary tree (top to bottom).",
    solution: {
      intuition: "Every depth contributes exactly ONE visible node: the rightmost node at that level. Using BFS, that is simply the last node popped at each level!",
      approach: "BFS emitting the final node of each level (or right-first DFS emitting first node per depth).",
      code: "from collections import deque\n\ndef rightSideView(root):\n    if not root:\n        return []\n    res = []\n    q = deque([root])\n    while q:\n        size = len(q)\n        for i in range(size):\n            node = q.popleft()\n            if i == size - 1:\n                res.append(node.val)\n            if node.left: q.append(node.left)\n            if node.right: q.append(node.right)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> rightSideView(TreeNode* root) {\n        if (!root) return {};\n        vector<int> res;\n        queue<TreeNode*> q;\n        q.push(root);\n        while (!q.empty()) {\n            int size = q.size();\n            for (int i = 0; i < size; ++i) {\n                TreeNode* node = q.front();\n                q.pop();\n                if (i == size - 1) res.push_back(node->val);\n                if (node->left) q.push(node->left);\n                if (node->right) q.push(node->right);\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — single BFS",
      space_complexity: "O(N) — queue"
    }
  },
  {
    id: 637,
    title: "Average of Levels in Binary Tree",
    concept: "Trees & BST",
    subtopic: "BFS",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/average-of-levels-in-binary-tree/",
    description_summary: "Return an array of the average value of nodes on each level.",
    solution: {
      intuition: "Sum node values across each BFS level snapshot and divide by the level count.",
      approach: "Level-order BFS averaging.",
      code: "from collections import deque\n\ndef averageOfLevels(root):\n    res = []\n    q = deque([root])\n    while q:\n        n = len(q)\n        total = 0\n        for _ in range(n):\n            node = q.popleft()\n            total += node.val\n            if node.left: q.append(node.left)\n            if node.right: q.append(node.right)\n        res.append(total / n)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<double> averageOfLevels(TreeNode* root) {\n        vector<double> res;\n        queue<TreeNode*> q;\n        q.push(root);\n        while (!q.empty()) {\n            int n = q.size();\n            double total = 0;\n            for (int i = 0; i < n; ++i) {\n                TreeNode* node = q.front();\n                q.pop();\n                total += node->val;\n                if (node->left) q.push(node->left);\n                if (node->right) q.push(node->right);\n            }\n            res.push_back(total / n);\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — single traversal",
      space_complexity: "O(N) — BFS queue"
    }
  },
  {
    id: 515,
    title: "Find Largest Value in Each Tree Row",
    concept: "Trees & BST",
    subtopic: "BFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/find-largest-value-in-each-tree-row/",
    description_summary: "Return an array of the largest value in each row of a binary tree.",
    solution: {
      intuition: "Track the running maximum across all nodes popped in each BFS level snapshot.",
      approach: "Standard BFS level-max scan.",
      code: "from collections import deque\n\ndef largestValues(root):\n    if not root:\n        return []\n    res = []\n    q = deque([root])\n    while q:\n        best = float('-inf')\n        for _ in range(len(q)):\n            node = q.popleft()\n            if node.val > best:\n                best = node.val\n            if node.left: q.append(node.left)\n            if node.right: q.append(node.right)\n        res.append(best)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> largestValues(TreeNode* root) {\n        if (!root) return {};\n        vector<int> res;\n        queue<TreeNode*> q;\n        q.push(root);\n        while (!q.empty()) {\n            int sz = q.size();\n            int best = INT_MIN;\n            for (int i = 0; i < sz; ++i) {\n                TreeNode* node = q.front();\n                q.pop();\n                best = max(best, node->val);\n                if (node->left) q.push(node->left);\n                if (node->right) q.push(node->right);\n            }\n            res.push_back(best);\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — visits all nodes",
      space_complexity: "O(N) — queue"
    }
  },
  {
    id: 662,
    title: "Maximum Width of Binary Tree",
    concept: "Trees & BST",
    subtopic: "BFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximum-width-of-binary-tree/",
    description_summary: "Return the maximum width among all levels of a binary tree, including null gaps between leftmost and rightmost non-null nodes.",
    solution: {
      intuition: "Assign heap-style indices: left child gets 2*i and right child gets 2*i + 1. To avoid integer explosion in deep skewed trees, normalize each level's indices by subtracting the level's first index!",
      approach: "BFS tracking normalized (node, index) pairs per level.",
      code: "from collections import deque\n\ndef widthOfBinaryTree(root):\n    if not root:\n        return 0\n    q = deque([(root, 0)])\n    best = 0\n    while q:\n        base = q[0][1]\n        size = len(q)\n        first = last = 0\n        for k in range(size):\n            node, idx = q.popleft()\n            idx -= base\n            if k == 0: first = idx\n            if k == size - 1: last = idx\n            if node.left: q.append((node.left, 2 * idx))\n            if node.right: q.append((node.right, 2 * idx + 1))\n        best = max(best, last - first + 1)\n    return best",
      code_cpp: "class Solution {\npublic:\n    int widthOfBinaryTree(TreeNode* root) {\n        if (!root) return 0;\n        queue<pair<TreeNode*, unsigned long long>> q;\n        q.push({root, 0});\n        unsigned long long best = 0;\n        while (!q.empty()) {\n            unsigned long long base = q.front().second;\n            int size = q.size();\n            unsigned long long first = 0, last = 0;\n            for (int k = 0; k < size; ++k) {\n                auto [node, idx] = q.front();\n                q.pop();\n                idx -= base;\n                if (k == 0) first = idx;\n                if (k == size - 1) last = idx;\n                if (node->left) q.push({node->left, 2 * idx});\n                if (node->right) q.push({node->right, 2 * idx + 1});\n            }\n            best = max(best, last - first + 1);\n        }\n        return (int)best;\n    }\n};",
      time_complexity: "O(N) — single BFS",
      space_complexity: "O(N) — BFS queue"
    }
  },
  {
    id: 116,
    title: "Populating Next Right Pointers in Each Node",
    concept: "Trees & BST",
    subtopic: "BFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/populating-next-right-pointers-in-each-node/",
    description_summary: "Connect each node's next pointer to its right neighbor on the same level in a perfect binary tree using O(1) extra space.",
    solution: {
      intuition: "Use the already-linked `next` pointers on the current level as your BFS queue! Walk across `head`, wiring `cur.left.next = cur.right` and `cur.right.next = cur.next.left`, then step down to `head.left`.",
      approach: "O(1)-space level-by-level pointer stitching.",
      code: "def connect(root):\n    leftmost = root\n    while leftmost and leftmost.left:\n        cur = leftmost\n        while cur:\n            cur.left.next = cur.right\n            if cur.next:\n                cur.right.next = cur.next.left\n            cur = cur.next\n        leftmost = leftmost.left\n    return root",
      code_cpp: "class Solution {\npublic:\n    Node* connect(Node* root) {\n        Node* leftmost = root;\n        while (leftmost && leftmost->left) {\n            Node* cur = leftmost;\n            while (cur) {\n                cur->left->next = cur->right;\n                if (cur->next) cur->right->next = cur->next->left;\n                cur = cur->next;\n            }\n            leftmost = leftmost->left;\n        }\n        return root;\n    }\n};",
      time_complexity: "O(N) — visits each node once",
      space_complexity: "O(1) — no explicit queue"
    }
  },
  {
    id: 863,
    title: "All Nodes Distance K in Binary Tree",
    concept: "Trees & BST",
    subtopic: "BFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/",
    description_summary: "Return the values of all nodes that have distance k from a given target node.",
    solution: {
      intuition: "A tree only points downward, blocking paths through parents. First record every node's parent pointer via DFS, then run a standard undirected BFS outward from target for exactly k hops!",
      approach: "Parent-map annotation + k-layer BFS.",
      code: "from collections import deque\n\ndef distanceK(root, target, k):\n    parent = {}\n    def mark_parent(node, p=None):\n        if not node:\n            return\n        parent[node] = p\n        mark_parent(node.left, node)\n        mark_parent(node.right, node)\n    mark_parent(root)\n\n    q = deque([target])\n    seen = {target}\n    dist = 0\n    while q and dist < k:\n        for _ in range(len(q)):\n            cur = q.popleft()\n            for nxt in (cur.left, cur.right, parent[cur]):\n                if nxt and nxt not in seen:\n                    seen.add(nxt)\n                    q.append(nxt)\n        dist += 1\n    return [node.val for node in q]",
      code_cpp: "class Solution {\npublic:\n    vector<int> distanceK(TreeNode* root, TreeNode* target, int k) {\n        unordered_map<TreeNode*, TreeNode*> parent;\n        markParent(root, nullptr, parent);\n        queue<TreeNode*> q;\n        unordered_set<TreeNode*> seen;\n        q.push(target);\n        seen.insert(target);\n        int dist = 0;\n        while (!q.empty() && dist < k) {\n            int sz = q.size();\n            for (int i = 0; i < sz; ++i) {\n                TreeNode* cur = q.front();\n                q.pop();\n                TreeNode* neighbors[3] = {cur->left, cur->right, parent[cur]};\n                for (TreeNode* nxt : neighbors) {\n                    if (nxt && !seen.count(nxt)) {\n                        seen.insert(nxt);\n                        q.push(nxt);\n                    }\n                }\n            }\n            ++dist;\n        }\n        vector<int> res;\n        while (!q.empty()) {\n            res.push_back(q.front()->val);\n            q.pop();\n        }\n        return res;\n    }\nprivate:\n    void markParent(TreeNode* node, TreeNode* p, unordered_map<TreeNode*, TreeNode*>& parent) {\n        if (!node) return;\n        parent[node] = p;\n        markParent(node->left, node, parent);\n        markParent(node->right, node, parent);\n    }\n};",
      time_complexity: "O(N) — DFS plus BFS",
      space_complexity: "O(N) — parent map, seen set, queue"
    }
  },
  {
    id: 94,
    title: "Binary Tree Inorder Traversal",
    concept: "Trees & BST",
    subtopic: "Traversals",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    description_summary: "Return the inorder traversal (Left -> Root -> Right) of a binary tree's values.",
    solution: {
      intuition: "Iteratively simulate recursion with an explicit stack: dive as far left as possible pushing nodes, pop to visit, then step right.",
      approach: "Iterative explicit stack in O(N) time and O(H) space.",
      code: "def inorderTraversal(root):\n    res, stack = [], []\n    cur = root\n    while cur or stack:\n        while cur:\n            stack.append(cur)\n            cur = cur.left\n        cur = stack.pop()\n        res.append(cur.val)\n        cur = cur.right\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> inorderTraversal(TreeNode* root) {\n        vector<int> res;\n        stack<TreeNode*> st;\n        TreeNode* cur = root;\n        while (cur || !st.empty()) {\n            while (cur) {\n                st.push(cur);\n                cur = cur->left;\n            }\n            cur = st.top();\n            st.pop();\n            res.push_back(cur->val);\n            cur = cur->right;\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — each node pushed and popped once",
      space_complexity: "O(H) — explicit stack"
    }
  },
  {
    id: 144,
    title: "Binary Tree Preorder Traversal",
    concept: "Trees & BST",
    subtopic: "Traversals",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/binary-tree-preorder-traversal/",
    description_summary: "Return the preorder traversal (Root -> Left -> Right) of a binary tree's values.",
    solution: {
      intuition: "Push root onto a stack. Pop node, record its value, then push RIGHT child before LEFT child so LIFO pops left first.",
      approach: "Iterative stack preorder in O(N).",
      code: "def preorderTraversal(root):\n    if not root:\n        return []\n    res, stack = [], [root]\n    while stack:\n        node = stack.pop()\n        res.append(node.val)\n        if node.right: stack.append(node.right)\n        if node.left: stack.append(node.left)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> preorderTraversal(TreeNode* root) {\n        if (!root) return {};\n        vector<int> res;\n        stack<TreeNode*> st;\n        st.push(root);\n        while (!st.empty()) {\n            TreeNode* node = st.top();\n            st.pop();\n            res.push_back(node->val);\n            if (node->right) st.push(node->right);\n            if (node->left) st.push(node->left);\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — visits each node once",
      space_complexity: "O(H) — stack"
    }
  },
  {
    id: 145,
    title: "Binary Tree Postorder Traversal",
    concept: "Trees & BST",
    subtopic: "Traversals",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/binary-tree-postorder-traversal/",
    description_summary: "Return the postorder traversal (Left -> Right -> Root) of a binary tree's values.",
    solution: {
      intuition: "Postorder (Left -> Right -> Root) is the exact reverse of (Root -> Right -> Left)! Run modified preorder pushing left then right, and reverse the output.",
      approach: "Iterative modified-preorder stack + reversal.",
      code: "def postorderTraversal(root):\n    if not root:\n        return []\n    res, stack = [], [root]\n    while stack:\n        node = stack.pop()\n        res.append(node.val)\n        if node.left: stack.append(node.left)\n        if node.right: stack.append(node.right)\n    return res[::-1]",
      code_cpp: "class Solution {\npublic:\n    vector<int> postorderTraversal(TreeNode* root) {\n        if (!root) return {};\n        vector<int> res;\n        stack<TreeNode*> st;\n        st.push(root);\n        while (!st.empty()) {\n            TreeNode* node = st.top();\n            st.pop();\n            res.push_back(node->val);\n            if (node->left) st.push(node->left);\n            if (node->right) st.push(node->right);\n        }\n        reverse(res.begin(), res.end());\n        return res;\n    }\n};",
      time_complexity: "O(N) — single traversal plus reverse",
      space_complexity: "O(H) — stack"
    }
  },
  {
    id: 987,
    title: "Vertical Order Traversal of a Binary Tree",
    concept: "Trees & BST",
    subtopic: "Traversals",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/",
    description_summary: "Group tree nodes by vertical column (left-to-right), ordered by row top-to-bottom and breaking same-(row, col) ties by node value.",
    solution: {
      intuition: "Tag every node with coordinates (col, row, node.val) during traversal: left child gets (col - 1, row + 1), right gets (col + 1, row + 1). Sort all tuples—Python naturally orders by col, then row, then value!",
      approach: "Coordinate tagging + tuple sort + column grouping.",
      code: "from collections import defaultdict\n\ndef verticalTraversal(root):\n    nodes = []\n    def dfs(node, row, col):\n        if not node:\n            return\n        nodes.append((col, row, node.val))\n        dfs(node.left, row + 1, col - 1)\n        dfs(node.right, row + 1, col + 1)\n    dfs(root, 0, 0)\n    nodes.sort()\n    cols = defaultdict(list)\n    for col, _, val in nodes:\n        cols[col].append(val)\n    return list(cols.values())",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> verticalTraversal(TreeNode* root) {\n        vector<tuple<int, int, int>> nodes;\n        dfs(root, 0, 0, nodes);\n        sort(nodes.begin(), nodes.end());\n        vector<vector<int>> res;\n        int prevCol = INT_MIN;\n        for (auto [col, row, val] : nodes) {\n            if (col != prevCol) {\n                res.emplace_back();\n                prevCol = col;\n            }\n            res.back().push_back(val);\n        }\n        return res;\n    }\nprivate:\n    void dfs(TreeNode* node, int row, int col, vector<tuple<int, int, int>>& nodes) {\n        if (!node) return;\n        nodes.emplace_back(col, row, node->val);\n        dfs(node->left, row + 1, col - 1, nodes);\n        dfs(node->right, row + 1, col + 1, nodes);\n    }\n};",
      time_complexity: "O(N log N) — coordinate sorting",
      space_complexity: "O(N) — node tuple list"
    }
  },
  {
    id: 105,
    title: "Construct Binary Tree from Preorder and Inorder Traversal",
    concept: "Trees & BST",
    subtopic: "Traversals",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
    description_summary: "Reconstruct a unique binary tree from its preorder and inorder traversal arrays.",
    solution: {
      intuition: "Preorder always gives the next root first. Finding that root in Inorder splits the inorder array into its exact left subtree and right subtree! Index Inorder values in a hash map so splits take O(1).",
      approach: "Hash-indexed Inorder boundaries + advancing preorder pointer in O(N) time.",
      code: "def buildTree(preorder, inorder):\n    in_idx = {v: i for i, v in enumerate(inorder)}\n    pre_i = 0\n    def build(lo, hi):\n        nonlocal pre_i\n        if lo > hi:\n            return None\n        val = preorder[pre_i]\n        pre_i += 1\n        root = TreeNode(val)\n        mid = in_idx[val]\n        root.left = build(lo, mid - 1)\n        root.right = build(mid + 1, hi)\n        return root\n    return build(0, len(inorder) - 1)",
      code_cpp: "class Solution {\npublic:\n    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {\n        unordered_map<int, int> inIdx;\n        for (int i = 0; i < (int)inorder.size(); ++i) inIdx[inorder[i]] = i;\n        int preI = 0;\n        return build(preorder, inIdx, preI, 0, (int)inorder.size() - 1);\n    }\nprivate:\n    TreeNode* build(const vector<int>& preorder, unordered_map<int, int>& inIdx,\n                    int& preI, int lo, int hi) {\n        if (lo > hi) return nullptr;\n        int val = preorder[preI++];\n        TreeNode* root = new TreeNode(val);\n        int mid = inIdx[val];\n        root->left = build(preorder, inIdx, preI, lo, mid - 1);\n        root->right = build(preorder, inIdx, preI, mid + 1, hi);\n        return root;\n    }\n};",
      time_complexity: "O(N) — each node built once with O(1) lookup",
      space_complexity: "O(N) — inorder index map and recursion stack"
    }
  },
  {
    id: 106,
    title: "Construct Binary Tree from Inorder and Postorder Traversal",
    concept: "Trees & BST",
    subtopic: "Traversals",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/",
    description_summary: "Reconstruct a binary tree from its inorder and postorder traversal arrays.",
    solution: {
      intuition: "Postorder read BACKWARDS gives Root, then RIGHT subtree, then LEFT subtree! Pop from the end of postorder and recursively build right before left.",
      approach: "Hash-indexed Inorder map + reverse postorder cursor in O(N).",
      code: "def buildTree(inorder, postorder):\n    in_idx = {v: i for i, v in enumerate(inorder)}\n    post_i = len(postorder) - 1\n    def build(lo, hi):\n        nonlocal post_i\n        if lo > hi:\n            return None\n        val = postorder[post_i]\n        post_i -= 1\n        root = TreeNode(val)\n        mid = in_idx[val]\n        root.right = build(mid + 1, hi)\n        root.left = build(lo, mid - 1)\n        return root\n    return build(0, len(inorder) - 1)",
      code_cpp: "class Solution {\npublic:\n    TreeNode* buildTree(vector<int>& inorder, vector<int>& postorder) {\n        unordered_map<int, int> inIdx;\n        for (int i = 0; i < (int)inorder.size(); ++i) inIdx[inorder[i]] = i;\n        int postI = (int)postorder.size() - 1;\n        return build(postorder, inIdx, postI, 0, (int)inorder.size() - 1);\n    }\nprivate:\n    TreeNode* build(const vector<int>& postorder, unordered_map<int, int>& inIdx,\n                    int& postI, int lo, int hi) {\n        if (lo > hi) return nullptr;\n        int val = postorder[postI--];\n        TreeNode* root = new TreeNode(val);\n        int mid = inIdx[val];\n        root->right = build(postorder, inIdx, postI, mid + 1, hi);\n        root->left = build(postorder, inIdx, postI, lo, mid - 1);\n        return root;\n    }\n};",
      time_complexity: "O(N) — linear construction",
      space_complexity: "O(N) — inorder index map"
    }
  },
  {
    id: 98,
    title: "Validate Binary Search Tree",
    concept: "Trees & BST",
    subtopic: "Traversals",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/validate-binary-search-tree/",
    description_summary: "Determine if a binary tree is a valid Binary Search Tree (strictly ordered subtrees).",
    solution: {
      intuition: "Checking only node.left < node < node.right fails for deep descendants! Pass an allowed open interval (low, high) down the tree: going left tightens high = node.val, going right tightens low = node.val.",
      approach: "Top-down range validation DFS (or strict inorder ascending check).",
      code: "def isValidBST(root):\n    def valid(node, lo, hi):\n        if not node:\n            return True\n        if not (lo < node.val < hi):\n            return False\n        return valid(node.left, lo, node.val) and valid(node.right, node.val, hi)\n    return valid(root, float('-inf'), float('inf'))",
      code_cpp: "class Solution {\npublic:\n    bool isValidBST(TreeNode* root) {\n        return valid(root, LLONG_MIN, LLONG_MAX);\n    }\nprivate:\n    bool valid(TreeNode* node, long long lo, long long hi) {\n        if (!node) return true;\n        if (node->val <= lo || node->val >= hi) return false;\n        return valid(node->left, lo, node->val) && valid(node->right, node->val, hi);\n    }\n};",
      time_complexity: "O(N) — visits each node once",
      space_complexity: "O(H) — recursion depth"
    }
  },
  {
    id: 230,
    title: "Kth Smallest Element in a BST",
    concept: "Trees & BST",
    subtopic: "Traversals",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
    description_summary: "Find the kth smallest value (1-indexed) inside a Binary Search Tree.",
    solution: {
      intuition: "Inorder traversal of a BST visits values in strictly sorted ascending order. Walk inorder iteratively with a stack and return the kth popped element immediately.",
      approach: "Iterative early-exit inorder traversal runs in O(H + k) time.",
      code: "def kthSmallest(root, k):\n    stack = []\n    cur = root\n    while cur or stack:\n        while cur:\n            stack.append(cur)\n            cur = cur.left\n        cur = stack.pop()\n        k -= 1\n        if k == 0:\n            return cur.val\n        cur = cur.right\n    return -1",
      code_cpp: "class Solution {\npublic:\n    int kthSmallest(TreeNode* root, int k) {\n        stack<TreeNode*> st;\n        TreeNode* cur = root;\n        while (cur || !st.empty()) {\n            while (cur) {\n                st.push(cur);\n                cur = cur->left;\n            }\n            cur = st.top();\n            st.pop();\n            if (--k == 0) return cur->val;\n            cur = cur->right;\n        }\n        return -1;\n    }\n};",
      time_complexity: "O(H + k) — stops at kth smallest",
      space_complexity: "O(H) — stack"
    }
  },
  {
    id: 99,
    title: "Recover Binary Search Tree",
    concept: "Trees & BST",
    subtopic: "Traversals",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/recover-binary-search-tree/",
    description_summary: "Two nodes of a BST were swapped by mistake; restore the BST without changing its structure.",
    solution: {
      intuition: "During inorder traversal, a valid BST is sorted. Swapping two nodes creates either 1 inversion (adjacent in inorder) or 2 inversions (non-adjacent). Record the first node of the first inversion and the second node of the last inversion, then swap their values!",
      approach: "Inorder traversal tracking prev, first, and second anomaly nodes.",
      code: "def recoverTree(root):\n    first = second = prev = None\n    stack = []\n    cur = root\n    while cur or stack:\n        while cur:\n            stack.append(cur)\n            cur = cur.left\n        cur = stack.pop()\n        if prev and prev.val > cur.val:\n            if not first:\n                first = prev\n            second = cur\n        prev = cur\n        cur = cur.right\n    first.val, second.val = second.val, first.val",
      code_cpp: "class Solution {\npublic:\n    void recoverTree(TreeNode* root) {\n        TreeNode *first = nullptr, *second = nullptr, *prev = nullptr;\n        stack<TreeNode*> st;\n        TreeNode* cur = root;\n        while (cur || !st.empty()) {\n            while (cur) {\n                st.push(cur);\n                cur = cur->left;\n            }\n            cur = st.top();\n            st.pop();\n            if (prev && prev->val > cur->val) {\n                if (!first) first = prev;\n                second = cur;\n            }\n            prev = cur;\n            cur = cur->right;\n        }\n        swap(first->val, second->val);\n    }\n};",
      time_complexity: "O(N) — single inorder pass",
      space_complexity: "O(H) — stack (O(1) with Morris traversal)"
    }
  },
  {
    id: 173,
    title: "Binary Search Tree Iterator",
    concept: "Trees & BST",
    subtopic: "Traversals",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/binary-search-tree-iterator/",
    description_summary: "Implement an inorder BST iterator supporting next() and hasNext() in average O(1) time and O(H) memory.",
    solution: {
      intuition: "Pause the iterative inorder traversal inside a controlled stack! Push the left spine on init; each next() pops the smallest node and pushes the left spine of its right child.",
      approach: "Controlled incremental inorder stack uses O(H) space and O(1) amortized next().",
      code: "class BSTIterator:\n    def __init__(self, root):\n        self.stack = []\n        self._push_left(root)\n\n    def _push_left(self, node):\n        while node:\n            self.stack.append(node)\n            node = node.left\n\n    def next(self) -> int:\n        node = self.stack.pop()\n        self._push_left(node.right)\n        return node.val\n\n    def hasNext(self) -> bool:\n        return len(self.stack) > 0",
      code_cpp: "class BSTIterator {\n    stack<TreeNode*> st;\n    void pushLeft(TreeNode* node) {\n        while (node) {\n            st.push(node);\n            node = node->left;\n        }\n    }\npublic:\n    BSTIterator(TreeNode* root) {\n        pushLeft(root);\n    }\n\n    int next() {\n        TreeNode* node = st.top();\n        st.pop();\n        pushLeft(node->right);\n        return node->val;\n    }\n\n    bool hasNext() {\n        return !st.empty();\n    }\n};",
      time_complexity: "O(1) amortized next(), O(1) hasNext()",
      space_complexity: "O(H) — stack holds at most height H nodes"
    }
  },
  {
    id: 450,
    title: "Delete Node in a BST",
    concept: "Trees & BST",
    subtopic: "Traversals",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/delete-node-in-a-bst/",
    description_summary: "Delete the node with value key from a BST and return the updated root.",
    solution: {
      intuition: "Search down the BST for key. If found with 0 or 1 child, replace it with that child. If it has 2 children, replace its value with its inorder successor (leftmost node of right subtree) and recursively delete that successor!",
      approach: "Recursive BST deletion preserving sorted BST property in O(H) time.",
      code: "def deleteNode(root, key):\n    if not root:\n        return None\n    if key < root.val:\n        root.left = deleteNode(root.left, key)\n    elif key > root.val:\n        root.right = deleteNode(root.right, key)\n    else:\n        if not root.left:\n            return root.right\n        if not root.right:\n            return root.left\n        succ = root.right\n        while succ.left:\n            succ = succ.left\n        root.val = succ.val\n        root.right = deleteNode(root.right, succ.val)\n    return root",
      code_cpp: "class Solution {\npublic:\n    TreeNode* deleteNode(TreeNode* root, int key) {\n        if (!root) return nullptr;\n        if (key < root->val) {\n            root->left = deleteNode(root->left, key);\n        } else if (key > root->val) {\n            root->right = deleteNode(root->right, key);\n        } else {\n            if (!root->left) return root->right;\n            if (!root->right) return root->left;\n            TreeNode* succ = root->right;\n            while (succ->left) succ = succ->left;\n            root->val = succ->val;\n            root->right = deleteNode(root->right, succ->val);\n        }\n        return root;\n    }\n};",
      time_complexity: "O(H) — height of the BST",
      space_complexity: "O(H) — recursion stack"
    }
  },
  {
    id: 701,
    title: "Insert into a Binary Search Tree",
    concept: "Trees & BST",
    subtopic: "Traversals",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/insert-into-a-binary-search-tree/",
    description_summary: "Insert a new value into a BST and return the root while preserving the BST invariant.",
    solution: {
      intuition: "Every new unique key can simply be attached as a leaf! Walk left or right comparing val against cur.val until you hit an empty None slot.",
      approach: "Iterative leaf insertion in O(H) time and O(1) space.",
      code: "def insertIntoBST(root, val):\n    if not root:\n        return TreeNode(val)\n    cur = root\n    while True:\n        if val < cur.val:\n            if not cur.left:\n                cur.left = TreeNode(val)\n                break\n            cur = cur.left\n        else:\n            if not cur.right:\n                cur.right = TreeNode(val)\n                break\n            cur = cur.right\n    return root",
      code_cpp: "class Solution {\npublic:\n    TreeNode* insertIntoBST(TreeNode* root, int val) {\n        if (!root) return new TreeNode(val);\n        TreeNode* cur = root;\n        while (true) {\n            if (val < cur->val) {\n                if (!cur->left) {\n                    cur->left = new TreeNode(val);\n                    break;\n                }\n                cur = cur->left;\n            } else {\n                if (!cur->right) {\n                    cur->right = new TreeNode(val);\n                    break;\n                }\n                cur = cur->right;\n            }\n        }\n        return root;\n    }\n};",
      time_complexity: "O(H) — root-to-leaf walk",
      space_complexity: "O(1) — iterative"
    }
  },
  {
    id: 543,
    title: "Diameter of Binary Tree",
    concept: "Trees & BST",
    subtopic: "Diameter",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/diameter-of-binary-tree/",
    description_summary: "Return the length (number of edges) of the longest path between any two nodes in a binary tree.",
    solution: {
      intuition: "Every path has a highest turning-point node where it bends from left subtree to right subtree! At every node, update global diameter = max(diameter, left_height + right_height) while returning height = 1 + max(left, right) to the parent.",
      approach: "Single bottom-up post-order DFS computes height and diameter together in O(N).",
      code: "def diameterOfBinaryTree(root):\n    best = 0\n    def height(node):\n        nonlocal best\n        if not node:\n            return 0\n        lh = height(node.left)\n        rh = height(node.right)\n        best = max(best, lh + rh)\n        return 1 + max(lh, rh)\n    height(root)\n    return best",
      code_cpp: "class Solution {\npublic:\n    int diameterOfBinaryTree(TreeNode* root) {\n        int best = 0;\n        height(root, best);\n        return best;\n    }\nprivate:\n    int height(TreeNode* node, int& best) {\n        if (!node) return 0;\n        int lh = height(node->left, best);\n        int rh = height(node->right, best);\n        best = max(best, lh + rh);\n        return 1 + max(lh, rh);\n    }\n};",
      time_complexity: "O(N) — single traversal",
      space_complexity: "O(H) — recursion stack"
    }
  },
  {
    id: 110,
    title: "Balanced Binary Tree",
    concept: "Trees & BST",
    subtopic: "Diameter",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/balanced-binary-tree/",
    description_summary: "Determine if a binary tree is height-balanced (every node's left and right subtree heights differ by at most 1).",
    solution: {
      intuition: "Use -1 as an early-abort sentinel height! Compute left and right heights bottom-up; if either subtree returned -1 or |lh - rh| > 1, immediately bubble -1 straight back up.",
      approach: "Single O(N) post-order DFS instead of O(N^2) top-down height calls.",
      code: "def isBalanced(root):\n    def height(node):\n        if not node:\n            return 0\n        lh = height(node.left)\n        if lh == -1: return -1\n        rh = height(node.right)\n        if rh == -1 or abs(lh - rh) > 1: return -1\n        return 1 + max(lh, rh)\n    return height(root) != -1",
      code_cpp: "class Solution {\npublic:\n    bool isBalanced(TreeNode* root) {\n        return height(root) != -1;\n    }\nprivate:\n    int height(TreeNode* node) {\n        if (!node) return 0;\n        int lh = height(node->left);\n        if (lh == -1) return -1;\n        int rh = height(node->right);\n        if (rh == -1 || abs(lh - rh) > 1) return -1;\n        return 1 + max(lh, rh);\n    }\n};",
      time_complexity: "O(N) — visits each node at most once",
      space_complexity: "O(H) — recursion depth"
    }
  },
  {
    id: 124,
    title: "Binary Tree Maximum Path Sum",
    concept: "Trees & BST",
    subtopic: "Diameter",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    description_summary: "Find the maximum path sum along any non-empty sequence of connected nodes in a binary tree.",
    solution: {
      intuition: "Same turning-point pattern as Diameter! Clamp negative child gains to 0 (never take a harmful branch). Update global best with (node.val + left_gain + right_gain) as an arch, but return ONLY one side (node.val + max(left_gain, right_gain)) to the parent.",
      approach: "Bottom-up post-order DFS separating arch gain from single-branch gain.",
      code: "def maxPathSum(root):\n    best = float('-inf')\n    def gain(node):\n        nonlocal best\n        if not node:\n            return 0\n        lg = max(0, gain(node.left))\n        rg = max(0, gain(node.right))\n        best = max(best, node.val + lg + rg)\n        return node.val + max(lg, rg)\n    gain(root)\n    return best",
      code_cpp: "class Solution {\npublic:\n    int maxPathSum(TreeNode* root) {\n        int best = INT_MIN;\n        gain(root, best);\n        return best;\n    }\nprivate:\n    int gain(TreeNode* node, int& best) {\n        if (!node) return 0;\n        int lg = max(0, gain(node->left, best));\n        int rg = max(0, gain(node->right, best));\n        best = max(best, node->val + lg + rg);\n        return node->val + max(lg, rg);\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(H) — recursion stack"
    }
  },
  {
    id: 687,
    title: "Longest Univalue Path",
    concept: "Trees & BST",
    subtopic: "Diameter",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/longest-univalue-path/",
    description_summary: "Return the length (number of edges) of the longest path in a binary tree where every node has the same value.",
    solution: {
      intuition: "Compute the longest single-arm same-value path downward from each child. Only extend a child's arm if child.val == node.val; update global diameter with left_arm + right_arm and return max(left_arm, right_arm) upward.",
      approach: "Post-order diameter DFS conditioned on matching node values.",
      code: "def longestUnivaluePath(root):\n    best = 0\n    def dfs(node):\n        nonlocal best\n        if not node:\n            return 0\n        l = dfs(node.left)\n        r = dfs(node.right)\n        l_arm = l + 1 if node.left and node.left.val == node.val else 0\n        r_arm = r + 1 if node.right and node.right.val == node.val else 0\n        best = max(best, l_arm + r_arm)\n        return max(l_arm, r_arm)\n    dfs(root)\n    return best",
      code_cpp: "class Solution {\npublic:\n    int longestUnivaluePath(TreeNode* root) {\n        int best = 0;\n        dfs(root, best);\n        return best;\n    }\nprivate:\n    int dfs(TreeNode* node, int& best) {\n        if (!node) return 0;\n        int l = dfs(node->left, best);\n        int r = dfs(node->right, best);\n        int lArm = (node->left && node->left->val == node->val) ? l + 1 : 0;\n        int rArm = (node->right && node->right->val == node->val) ? r + 1 : 0;\n        best = max(best, lArm + rArm);\n        return max(lArm, rArm);\n    }\n};",
      time_complexity: "O(N) — single traversal",
      space_complexity: "O(H) — recursion depth"
    }
  },
  {
    id: 1372,
    title: "Longest ZigZag Path in a Binary Tree",
    concept: "Trees & BST",
    subtopic: "Diameter",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/longest-zigzag-path-in-a-binary-tree/",
    description_summary: "Return the longest ZigZag path (alternating left/right child steps) anywhere in a binary tree.",
    solution: {
      intuition: "At any node arriving from the left, you can continue right with length + 1 OR reset a brand new path going left with length 1! Carry (go_left, go_right) counts top-down and record the global max.",
      approach: "Top-down DFS tracking alternating direction streak lengths.",
      code: "def longestZigZag(root):\n    best = 0\n    def dfs(node, go_left, steps):\n        nonlocal best\n        if not node:\n            return\n        best = max(best, steps)\n        if go_left:\n            dfs(node.left, False, steps + 1)\n            dfs(node.right, True, 1)\n        else:\n            dfs(node.right, True, steps + 1)\n            dfs(node.left, False, 1)\n    dfs(root, True, 0)\n    dfs(root, False, 0)\n    return best",
      code_cpp: "class Solution {\npublic:\n    int longestZigZag(TreeNode* root) {\n        int best = 0;\n        dfs(root, true, 0, best);\n        dfs(root, false, 0, best);\n        return best;\n    }\nprivate:\n    void dfs(TreeNode* node, bool goLeft, int steps, int& best) {\n        if (!node) return;\n        best = max(best, steps);\n        if (goLeft) {\n            dfs(node->left, false, steps + 1, best);\n            dfs(node->right, true, 1, best);\n        } else {\n            dfs(node->right, true, steps + 1, best);\n            dfs(node->left, false, 1, best);\n        }\n    }\n};",
      time_complexity: "O(N) — visits each node constant times",
      space_complexity: "O(H) — recursion stack"
    }
  },
  {
    id: 236,
    title: "Lowest Common Ancestor of a Binary Tree",
    concept: "Trees & BST",
    subtopic: "LCA",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
    description_summary: "Find the lowest common ancestor (deepest shared ancestor) of two given nodes p and q in a binary tree.",
    solution: {
      intuition: "If the current node is None, p, or q, return it directly. Recurse left and right: if BOTH sides return non-None, p and q split across this node, making THIS node the LCA! Otherwise bubble up whichever side found something.",
      approach: "Bottom-up recursive LCA in O(N) time.",
      code: "def lowestCommonAncestor(root, p, q):\n    if not root or root == p or root == q:\n        return root\n    left = lowestCommonAncestor(root.left, p, q)\n    right = lowestCommonAncestor(root.right, p, q)\n    if left and right:\n        return root\n    return left or right",
      code_cpp: "class Solution {\npublic:\n    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {\n        if (!root || root == p || root == q) return root;\n        TreeNode* left = lowestCommonAncestor(root->left, p, q);\n        TreeNode* right = lowestCommonAncestor(root->right, p, q);\n        if (left && right) return root;\n        return left ? left : right;\n    }\n};",
      time_complexity: "O(N) — single traversal",
      space_complexity: "O(H) — recursion stack"
    }
  },
  {
    id: 235,
    title: "Lowest Common Ancestor of a Binary Search Tree",
    concept: "Trees & BST",
    subtopic: "LCA",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
    description_summary: "Find the lowest common ancestor of two nodes p and q in a Binary Search Tree.",
    solution: {
      intuition: "In a BST, you do not need to search both sides! Walk down from root: if both p and q are smaller, step left; if both are larger, step right; the very first node where they split (or match one) is the LCA.",
      approach: "Iterative BST split-point walk in O(H) time and O(1) space.",
      code: "def lowestCommonAncestor(root, p, q):\n    cur = root\n    while cur:\n        if p.val < cur.val and q.val < cur.val:\n            cur = cur.left\n        elif p.val > cur.val and q.val > cur.val:\n            cur = cur.right\n        else:\n            return cur\n    return None",
      code_cpp: "class Solution {\npublic:\n    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {\n        TreeNode* cur = root;\n        while (cur) {\n            if (p->val < cur->val && q->val < cur->val) cur = cur->left;\n            else if (p->val > cur->val && q->val > cur->val) cur = cur->right;\n            else return cur;\n        }\n        return nullptr;\n    }\n};",
      time_complexity: "O(H) — proportional to tree height",
      space_complexity: "O(1) — iterative"
    }
  },
  {
    id: 1123,
    title: "Lowest Common Ancestor of Deepest Leaves",
    concept: "Trees & BST",
    subtopic: "LCA",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/",
    description_summary: "Return the lowest common ancestor of a binary tree's deepest leaves.",
    solution: {
      intuition: "Ask every subtree for (max_depth, lca_of_deepest). If left_depth > right_depth, the deepest leaves all live on the left (return left's LCA); if right_depth > left_depth, return right's LCA; if equal, THIS node is the LCA!",
      approach: "Single bottom-up post-order pass returning (depth, lca_node).",
      code: "def lcaDeepestLeaves(root):\n    def dfs(node):\n        if not node:\n            return (0, None)\n        ld, l_lca = dfs(node.left)\n        rd, r_lca = dfs(node.right)\n        if ld > rd:\n            return (ld + 1, l_lca)\n        if rd > ld:\n            return (rd + 1, r_lca)\n        return (ld + 1, node)\n    return dfs(root)[1]",
      code_cpp: "class Solution {\npublic:\n    TreeNode* lcaDeepestLeaves(TreeNode* root) {\n        return dfs(root).second;\n    }\nprivate:\n    pair<int, TreeNode*> dfs(TreeNode* node) {\n        if (!node) return {0, nullptr};\n        auto [ld, lLca] = dfs(node->left);\n        auto [rd, rLca] = dfs(node->right);\n        if (ld > rd) return {ld + 1, lLca};\n        if (rd > ld) return {rd + 1, rLca};\n        return {ld + 1, node};\n    }\n};",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(H) — recursion depth"
    }
  },
  {
    id: 2096,
    title: "Step-By-Step Directions From a Binary Tree Node to Another",
    concept: "Trees & BST",
    subtopic: "LCA",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/step-by-step-directions-from-a-binary-tree-node-to-another/",
    description_summary: "Find the shortest path string ('U', 'L', 'R') from node startValue to node destValue in a binary tree.",
    solution: {
      intuition: "Find the root-to-start path and root-to-dest path as 'L'/'R' strings. Strip their longest common prefix (which ends right at their LCA!), turn every remaining step in start's suffix into 'U' (climbing up to LCA), and append dest's suffix!",
      approach: "Root-to-node DFS paths + LCA prefix stripping in O(N) time.",
      code: "def getDirections(root, startValue, destValue):\n    def find_path(node, target, path):\n        if not node:\n            return False\n        if node.val == target:\n            return True\n        path.append('L')\n        if find_path(node.left, target, path):\n            return True\n        path.pop()\n        path.append('R')\n        if find_path(node.right, target, path):\n            return True\n        path.pop()\n        return False\n\n    p1, p2 = [], []\n    find_path(root, startValue, p1)\n    find_path(root, destValue, p2)\n    i = 0\n    while i < len(p1) and i < len(p2) and p1[i] == p2[i]:\n        i += 1\n    return 'U' * (len(p1) - i) + ''.join(p2[i:])",
      code_cpp: "class Solution {\npublic:\n    string getDirections(TreeNode* root, int startValue, int destValue) {\n        string p1, p2;\n        findPath(root, startValue, p1);\n        findPath(root, destValue, p2);\n        int i = 0;\n        while (i < (int)p1.size() && i < (int)p2.size() && p1[i] == p2[i]) ++i;\n        return string(p1.size() - i, 'U') + p2.substr(i);\n    }\nprivate:\n    bool findPath(TreeNode* node, int target, string& path) {\n        if (!node) return false;\n        if (node->val == target) return true;\n        path.push_back('L');\n        if (findPath(node->left, target, path)) return true;\n        path.pop_back();\n        path.push_back('R');\n        if (findPath(node->right, target, path)) return true;\n        path.pop_back();\n        return false;\n    }\n};",
      time_complexity: "O(N) — two DFS traversals",
      space_complexity: "O(N) — path lists and recursion stack"
    }
  },
  {
    id: 1026,
    title: "Maximum Difference Between Node and Ancestor",
    concept: "Trees & BST",
    subtopic: "LCA",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximum-difference-between-node-and-ancestor/",
    description_summary: "Find the maximum |a.val - b.val| where node a is an ancestor of node b.",
    solution: {
      intuition: "Instead of comparing every pair along an ancestor path, notice that the largest absolute difference on any root-to-leaf path is simply (max_on_path - min_on_path)! Pass cur_min and cur_max top-down and return max - min at every leaf.",
      approach: "Top-down DFS carrying path (min, max) bounds in O(N).",
      code: "def maxAncestorDiff(root):\n    def dfs(node, lo, hi):\n        if not node:\n            return hi - lo\n        lo = min(lo, node.val)\n        hi = max(hi, node.val)\n        return max(dfs(node.left, lo, hi), dfs(node.right, lo, hi))\n    return dfs(root, root.val, root.val)",
      code_cpp: "class Solution {\npublic:\n    int maxAncestorDiff(TreeNode* root) {\n        return dfs(root, root->val, root->val);\n    }\nprivate:\n    int dfs(TreeNode* node, int lo, int hi) {\n        if (!node) return hi - lo;\n        lo = min(lo, node->val);\n        hi = max(hi, node->val);\n        return max(dfs(node->left, lo, hi), dfs(node->right, lo, hi));\n    }\n};",
      time_complexity: "O(N) — single DFS pass",
      space_complexity: "O(H) — recursion depth"
    }
  }
);
