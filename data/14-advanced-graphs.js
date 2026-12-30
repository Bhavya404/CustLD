window.DSA_PROBLEMS.push(
  {
    id: 207,
    title: "Course Schedule",
    concept: "Advanced Graphs",
    subtopic: "Topological sort",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/course-schedule/",
    description_summary: "Given prerequisites [a, b] (take b before a), determine if it is possible to finish all numCourses courses.",
    solution: {
      intuition: "You can finish all courses iff the prerequisite graph is a DAG (has zero cycles). Kahn's algorithm starts from courses with 0 prerequisites (indegree 0) and peels edges outward—if all N nodes get peeled, no cycle exists.",
      approach: "Kahn's BFS topological sort in O(V + E) time.",
      code: "from collections import deque\n\ndef canFinish(numCourses, prerequisites):\n    adj = [[] for _ in range(numCourses)]\n    indeg = [0] * numCourses\n    for a, b in prerequisites:\n        adj[b].append(a)\n        indeg[a] += 1\n    q = deque(i for i in range(numCourses) if indeg[i] == 0)\n    taken = 0\n    while q:\n        u = q.popleft()\n        taken += 1\n        for v in adj[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0:\n                q.append(v)\n    return taken == numCourses",
      code_cpp: "class Solution {\npublic:\n    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {\n        vector<vector<int>> adj(numCourses);\n        vector<int> indeg(numCourses, 0);\n        for (const auto& p : prerequisites) {\n            adj[p[1]].push_back(p[0]);\n            ++indeg[p[0]];\n        }\n        queue<int> q;\n        for (int i = 0; i < numCourses; ++i) {\n            if (indeg[i] == 0) q.push(i);\n        }\n        int taken = 0;\n        while (!q.empty()) {\n            int u = q.front();\n            q.pop();\n            ++taken;\n            for (int v : adj[u]) {\n                if (--indeg[v] == 0) {\n                    q.push(v);\n                }\n            }\n        }\n        return taken == numCourses;\n    }\n};",
      time_complexity: "O(V + E) — visits every vertex and edge once",
      space_complexity: "O(V + E) — adjacency list and queue"
    }
  },
  {
    id: 210,
    title: "Course Schedule II",
    concept: "Advanced Graphs",
    subtopic: "Topological sort",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/course-schedule-ii/",
    description_summary: "Return any valid topological ordering of courses to finish all numCourses, or [] if a cycle prevents completion.",
    solution: {
      intuition: "Collect the exact order in which Kahn's algorithm pops nodes with indegree 0. If the collected list has length numCourses, return it; otherwise a cycle blocked the remaining nodes.",
      approach: "Kahn's BFS topological ordering in O(V + E).",
      code: "from collections import deque\n\ndef findOrder(numCourses, prerequisites):\n    adj = [[] for _ in range(numCourses)]\n    indeg = [0] * numCourses\n    for a, b in prerequisites:\n        adj[b].append(a)\n        indeg[a] += 1\n    q = deque(i for i in range(numCourses) if indeg[i] == 0)\n    order = []\n    while q:\n        u = q.popleft()\n        order.append(u)\n        for v in adj[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0:\n                q.append(v)\n    return order if len(order) == numCourses else []",
      code_cpp: "class Solution {\npublic:\n    vector<int> findOrder(int numCourses, vector<vector<int>>& prerequisites) {\n        vector<vector<int>> adj(numCourses);\n        vector<int> indeg(numCourses, 0);\n        for (const auto& p : prerequisites) {\n            adj[p[1]].push_back(p[0]);\n            ++indeg[p[0]];\n        }\n        queue<int> q;\n        for (int i = 0; i < numCourses; ++i) {\n            if (indeg[i] == 0) q.push(i);\n        }\n        vector<int> order;\n        order.reserve(numCourses);\n        while (!q.empty()) {\n            int u = q.front();\n            q.pop();\n            order.push_back(u);\n            for (int v : adj[u]) {\n                if (--indeg[v] == 0) {\n                    q.push(v);\n                }\n            }\n        }\n        return (int)order.size() == numCourses ? order : vector<int>{};\n    }\n};",
      time_complexity: "O(V + E) — linear topological sort",
      space_complexity: "O(V + E) — graph and output"
    }
  },
  {
    id: 269,
    title: "Alien Dictionary",
    concept: "Advanced Graphs",
    subtopic: "Topological sort",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/alien-dictionary/",
    description_summary: "Infer a valid character order for an alien language from a lexicographically sorted list of words, or return '' if invalid.",
    solution: {
      intuition: "Compare each adjacent pair of words `(w1, w2)` to find their FIRST differing character `c1 != c2`—that gives a directed edge `c1 -> c2`. Watch out for the invalid prefix trap (e.g., ['abc', 'ab'] where w1 > w2 with no mismatch)! Then run Kahn's topological sort.",
      approach: "Adjacent-word edge extraction + Kahn's topological sort.",
      code: "from collections import defaultdict, deque\n\ndef alienOrder(words):\n    adj = {ch: set() for w in words for ch in w}\n    indeg = {ch: 0 for ch in adj}\n    for w1, w2 in zip(words, words[1:]):\n        if len(w1) > len(w2) and w1.startswith(w2):\n            return \"\"\n        for a, b in zip(w1, w2):\n            if a != b:\n                if b not in adj[a]:\n                    adj[a].add(b)\n                    indeg[b] += 1\n                break\n    q = deque(ch for ch, d in indeg.items() if d == 0)\n    res = []\n    while q:\n        u = q.popleft()\n        res.append(u)\n        for v in adj[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0:\n                q.append(v)\n    return ''.join(res) if len(res) == len(indeg) else \"\"",
      code_cpp: "class Solution {\npublic:\n    string alienOrder(vector<string>& words) {\n        unordered_map<char, unordered_set<char>> adj;\n        unordered_map<char, int> indeg;\n        for (const string& w : words) {\n            for (char ch : w) {\n                adj[ch];\n                indeg[ch];\n            }\n        }\n        for (int i = 0; i + 1 < (int)words.size(); ++i) {\n            const string& w1 = words[i];\n            const string& w2 = words[i + 1];\n            int minLen = min(w1.size(), w2.size());\n            if (w1.size() > w2.size() && w1.compare(0, minLen, w2) == 0) {\n                return \"\";\n            }\n            for (int j = 0; j < minLen; ++j) {\n                if (w1[j] != w2[j]) {\n                    if (adj[w1[j]].insert(w2[j]).second) {\n                        ++indeg[w2[j]];\n                    }\n                    break;\n                }\n            }\n        }\n        queue<char> q;\n        for (const auto& [ch, d] : indeg) {\n            if (d == 0) q.push(ch);\n        }\n        string res;\n        while (!q.empty()) {\n            char u = q.front();\n            q.pop();\n            res.push_back(u);\n            for (char v : adj[u]) {\n                if (--indeg[v] == 0) {\n                    q.push(v);\n                }\n            }\n        }\n        return res.size() == indeg.size() ? res : \"\";\n    }\n};",
      time_complexity: "O(C) — C is total characters across all words",
      space_complexity: "O(1) — alphabet bounded to 26 letters"
    }
  },
  {
    id: 310,
    title: "Minimum Height Trees",
    concept: "Advanced Graphs",
    subtopic: "Topological sort",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-height-trees/",
    description_summary: "Given an undirected tree, find all root labels that minimize the tree's height.",
    solution: {
      intuition: "The minimum-height roots are the CENTERS of the tree (at most 2 nodes)! Peel off leaves (degree 1) layer by layer—like reverse topological sort—until <= 2 centroids remain.",
      approach: "Iterative leaf-peeling BFS in O(N) time.",
      code: "from collections import deque\n\ndef findMinHeightTrees(n, edges):\n    if n <= 2:\n        return list(range(n))\n    adj = [set() for _ in range(n)]\n    for u, v in edges:\n        adj[u].add(v)\n        adj[v].add(u)\n    leaves = deque(i for i in range(n) if len(adj[i]) == 1)\n    rem = n\n    while rem > 2:\n        rem -= len(leaves)\n        for _ in range(len(leaves)):\n            leaf = leaves.popleft()\n            nbr = adj[leaf].pop()\n            adj[nbr].remove(leaf)\n            if len(adj[nbr]) == 1:\n                leaves.append(nbr)\n    return list(leaves)",
      code_cpp: "class Solution {\npublic:\n    vector<int> findMinHeightTrees(int n, vector<vector<int>>& edges) {\n        if (n <= 2) {\n            vector<int> res(n);\n            iota(res.begin(), res.end(), 0);\n            return res;\n        }\n        vector<unordered_set<int>> adj(n);\n        for (const auto& e : edges) {\n            adj[e[0]].insert(e[1]);\n            adj[e[1]].insert(e[0]);\n        }\n        queue<int> leaves;\n        for (int i = 0; i < n; ++i) {\n            if (adj[i].size() == 1) leaves.push(i);\n        }\n        int rem = n;\n        while (rem > 2) {\n            int sz = leaves.size();\n            rem -= sz;\n            while (sz--) {\n                int leaf = leaves.front();\n                leaves.pop();\n                int nbr = *adj[leaf].begin();\n                adj[nbr].erase(leaf);\n                if (adj[nbr].size() == 1) {\n                    leaves.push(nbr);\n                }\n            }\n        }\n        vector<int> res;\n        while (!leaves.empty()) {\n            res.push_back(leaves.front());\n            leaves.pop();\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N) — every node and edge peeled once",
      space_complexity: "O(N) — adjacency sets and queue"
    }
  },
  {
    id: 329,
    title: "Longest Increasing Path in a Matrix",
    concept: "Advanced Graphs",
    subtopic: "Topological sort",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/",
    description_summary: "Return the length of the longest strictly increasing 4-directional path in an m x n integer matrix.",
    solution: {
      intuition: "Strictly increasing edges (`matrix[nr][nc] > matrix[r][c]`) guarantee the graph is a DAG! Compute longest path per cell with memoized DFS (or Kahn's topological layering from local minima).",
      approach: "DAG longest-path memoized DFS in O(R * C) time.",
      code: "def longestIncreasingPath(matrix):\n    m, n = len(matrix), len(matrix[0])\n    memo = [[0] * n for _ in range(m)]\n    def dfs(r, c):\n        if memo[r][c]:\n            return memo[r][c]\n        best = 1\n        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < m and 0 <= nc < n and matrix[nr][nc] > matrix[r][c]:\n                best = max(best, 1 + dfs(nr, nc))\n        memo[r][c] = best\n        return best\n    return max(dfs(r, c) for r in range(m) for c in range(n))",
      code_cpp: "class Solution {\npublic:\n    int longestIncreasingPath(vector<vector<int>>& matrix) {\n        int m = matrix.size(), n = matrix[0].size();\n        vector<vector<int>> memo(m, vector<int>(n, 0));\n        const int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        function<int(int, int)> dfs = [&](int r, int c) -> int {\n            if (memo[r][c] != 0) return memo[r][c];\n            int best = 1;\n            for (auto& d : dirs) {\n                int nr = r + d[0], nc = c + d[1];\n                if (nr >= 0 && nr < m && nc >= 0 && nc < n && matrix[nr][nc] > matrix[r][c]) {\n                    best = max(best, 1 + dfs(nr, nc));\n                }\n            }\n            return memo[r][c] = best;\n        };\n\n        int ans = 0;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                ans = max(ans, dfs(r, c));\n            }\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(R * C) — each cell memoized once",
      space_complexity: "O(R * C) — memo table and recursion stack"
    }
  },
  {
    id: 1857,
    title: "Largest Color Value in a Directed Graph",
    concept: "Advanced Graphs",
    subtopic: "Topological sort",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/largest-color-value-in-a-directed-graph/",
    description_summary: "Return the maximum frequency of any single color along any directed path in a graph, or -1 if a cycle exists.",
    solution: {
      intuition: "Run Kahn's topological sort while propagating a 26-letter DP array `cnt[u][c]` along edges! Whenever edge `u -> v` relaxes, update `cnt[v][c] = max(cnt[v][c], cnt[u][c])` for all 26 colors. If fewer than N nodes are processed, return -1.",
      approach: "Kahn's topological DP over 26 colors in O(26 * (V + E)).",
      code: "from collections import deque\n\ndef largestPathValue(colors, edges):\n    n = len(colors)\n    adj = [[] for _ in range(n)]\n    indeg = [0] * n\n    for u, v in edges:\n        adj[u].append(v)\n        indeg[v] += 1\n    dp = [[0] * 26 for _ in range(n)]\n    q = deque()\n    for i in range(n):\n        if indeg[i] == 0:\n            q.append(i)\n    seen = 0\n    best = 0\n    while q:\n        u = q.popleft()\n        seen += 1\n        c_idx = ord(colors[u]) - 97\n        dp[u][c_idx] += 1\n        best = max(best, dp[u][c_idx])\n        for v in adj[u]:\n            for k in range(26):\n                if dp[u][k] > dp[v][k]:\n                    dp[v][k] = dp[u][k]\n            indeg[v] -= 1\n            if indeg[v] == 0:\n                q.append(v)\n    return best if seen == n else -1",
      code_cpp: "class Solution {\npublic:\n    int largestPathValue(string colors, vector<vector<int>>& edges) {\n        int n = colors.size();\n        vector<vector<int>> adj(n);\n        vector<int> indeg(n, 0);\n        for (const auto& e : edges) {\n            adj[e[0]].push_back(e[1]);\n            ++indeg[e[1]];\n        }\n        vector<array<int, 26>> dp(n);\n        for (auto& row : dp) row.fill(0);\n        queue<int> q;\n        for (int i = 0; i < n; ++i) {\n            if (indeg[i] == 0) q.push(i);\n        }\n        int seen = 0, best = 0;\n        while (!q.empty()) {\n            int u = q.front();\n            q.pop();\n            ++seen;\n            int cIdx = colors[u] - 'a';\n            best = max(best, ++dp[u][cIdx]);\n            for (int v : adj[u]) {\n                for (int k = 0; k < 26; ++k) {\n                    dp[v][k] = max(dp[v][k], dp[u][k]);\n                }\n                if (--indeg[v] == 0) {\n                    q.push(v);\n                }\n            }\n        }\n        return seen == n ? best : -1;\n    }\n};",
      time_complexity: "O(26 * (V + E)) — topological DP",
      space_complexity: "O(26 * V + E) — DP table and adjacency list"
    }
  },
  {
    id: 743,
    title: "Network Delay Time",
    concept: "Advanced Graphs",
    subtopic: "Dijkstra",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/network-delay-time/",
    description_summary: "Send a signal from node k in a weighted directed graph; return the time for all n nodes to receive it, or -1.",
    solution: {
      intuition: "Standard single-source shortest path with non-negative edge weights = Dijkstra! Pop the closest unvisited node from a min-heap, relax its neighbors, and return max(dist) if all n nodes are reached.",
      approach: "Min-heap Dijkstra in O(E log V) time.",
      code: "import heapq\n\ndef networkDelayTime(times, n, k):\n    adj = [[] for _ in range(n + 1)]\n    for u, v, w in times:\n        adj[u].append((v, w))\n    dist = {k: 0}\n    heap = [(0, k)]\n    while heap:\n        d, u = heapq.heappop(heap)\n        if d > dist[u]:\n            continue\n        for v, w in adj[u]:\n            nd = d + w\n            if nd < dist.get(v, float('inf')):\n                dist[v] = nd\n                heapq.heappush(heap, (nd, v))\n    return max(dist.values()) if len(dist) == n else -1",
      code_cpp: "class Solution {\npublic:\n    int networkDelayTime(vector<vector<int>>& times, int n, int k) {\n        vector<vector<pair<int, int>>> adj(n + 1);\n        for (const auto& t : times) {\n            adj[t[0]].push_back({t[1], t[2]});\n        }\n        vector<int> dist(n + 1, INT_MAX);\n        dist[k] = 0;\n        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;\n        pq.push({0, k});\n        while (!pq.empty()) {\n            auto [d, u] = pq.top();\n            pq.pop();\n            if (d > dist[u]) continue;\n            for (auto [v, w] : adj[u]) {\n                if (d + w < dist[v]) {\n                    dist[v] = d + w;\n                    pq.push({dist[v], v});\n                }\n            }\n        }\n        int ans = 0;\n        for (int i = 1; i <= n; ++i) {\n            if (dist[i] == INT_MAX) return -1;\n            ans = max(ans, dist[i]);\n        }\n        return ans;\n    }\n};",
      time_complexity: "O(E log V) — Dijkstra with min-heap",
      space_complexity: "O(V + E) — graph and distance map"
    }
  },
  {
    id: 1631,
    title: "Path With Minimum Effort",
    concept: "Advanced Graphs",
    subtopic: "Dijkstra",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/path-with-minimum-effort/",
    description_summary: "Find a path from top-left to bottom-right minimizing the maximum absolute height difference between adjacent cells.",
    solution: {
      intuition: "Instead of summing edge weights, Dijkstra can minimize `max(effort_so_far, |h[cur] - h[nxt]|)` because the max-edge bottleneck is still monotonically non-decreasing along any path!",
      approach: "Modified Dijkstra minimizing bottleneck edge difference in O(R * C log(R * C)).",
      code: "import heapq\n\ndef minimumEffortPath(heights):\n    m, n = len(heights), len(heights[0])\n    effort = [[float('inf')] * n for _ in range(m)]\n    effort[0][0] = 0\n    heap = [(0, 0, 0)]\n    while heap:\n        e, r, c = heapq.heappop(heap)\n        if r == m - 1 and c == n - 1:\n            return e\n        if e > effort[r][c]:\n            continue\n        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < m and 0 <= nc < n:\n                ne = max(e, abs(heights[r][c] - heights[nr][nc]))\n                if ne < effort[nr][nc]:\n                    effort[nr][nc] = ne\n                    heapq.heappush(heap, (ne, nr, nc))\n    return 0",
      code_cpp: "class Solution {\npublic:\n    int minimumEffortPath(vector<vector<int>>& heights) {\n        int m = heights.size(), n = heights[0].size();\n        vector<vector<int>> effort(m, vector<int>(n, INT_MAX));\n        effort[0][0] = 0;\n        using T = tuple<int, int, int>;\n        priority_queue<T, vector<T>, greater<T>> pq;\n        pq.push({0, 0, 0});\n        const int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!pq.empty()) {\n            auto [e, r, c] = pq.top();\n            pq.pop();\n            if (r == m - 1 && c == n - 1) return e;\n            if (e > effort[r][c]) continue;\n            for (auto& d : dirs) {\n                int nr = r + d[0], nc = c + d[1];\n                if (nr >= 0 && nr < m && nc >= 0 && nc < n) {\n                    int ne = max(e, abs(heights[r][c] - heights[nr][nc]));\n                    if (ne < effort[nr][nc]) {\n                        effort[nr][nc] = ne;\n                        pq.push({ne, nr, nc});\n                    }\n                }\n            }\n        }\n        return 0;\n    }\n};",
      time_complexity: "O(R * C log(R * C)) — Dijkstra over grid",
      space_complexity: "O(R * C) — effort matrix and heap"
    }
  },
  {
    id: 778,
    title: "Swim in Rising Water",
    concept: "Advanced Graphs",
    subtopic: "Dijkstra",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/swim-in-rising-water/",
    description_summary: "Return the minimum time t when you can swim from (0, 0) to (n - 1, n - 1) staying on cells with elevation <= t.",
    solution: {
      intuition: "Always step into the lowest-elevation unvisited boundary cell first! Running Dijkstra minimizing max(elevation along path) pops (n - 1, n - 1) at the exact minimum water level needed.",
      approach: "Min-heap Dijkstra minimizing peak cell elevation in O(N^2 log N).",
      code: "import heapq\n\ndef swimInWater(grid):\n    n = len(grid)\n    seen = {(0, 0)}\n    heap = [(grid[0][0], 0, 0)]\n    while heap:\n        t, r, c = heapq.heappop(heap)\n        if r == n - 1 and c == n - 1:\n            return t\n        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in seen:\n                seen.add((nr, nc))\n                heapq.heappush(heap, (max(t, grid[nr][nc]), nr, nc))",
      code_cpp: "class Solution {\npublic:\n    int swimInWater(vector<vector<int>>& grid) {\n        int n = grid.size();\n        vector<vector<bool>> seen(n, vector<bool>(n, false));\n        seen[0][0] = true;\n        using T = tuple<int, int, int>;\n        priority_queue<T, vector<T>, greater<T>> pq;\n        pq.push({grid[0][0], 0, 0});\n        const int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!pq.empty()) {\n            auto [t, r, c] = pq.top();\n            pq.pop();\n            if (r == n - 1 && c == n - 1) return t;\n            for (auto& d : dirs) {\n                int nr = r + d[0], nc = c + d[1];\n                if (nr >= 0 && nr < n && nc >= 0 && nc < n && !seen[nr][nc]) {\n                    seen[nr][nc] = true;\n                    pq.push({max(t, grid[nr][nc]), nr, nc});\n                }\n            }\n        }\n        return 0;\n    }\n};",
      time_complexity: "O(N^2 log N) — grid Dijkstra",
      space_complexity: "O(N^2) — seen set and heap"
    }
  },
  {
    id: 1514,
    title: "Path with Maximum Probability",
    concept: "Advanced Graphs",
    subtopic: "Dijkstra",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/path-with-maximum-probability/",
    description_summary: "Find the path from start_node to end_node with the maximum success probability (product of edge probabilities in [0, 1]).",
    solution: {
      intuition: "Because edge probabilities are in [0, 1], multiplying along a path only shrinks or preserves probability—making max-heap Dijkstra valid! Relax neighbors whenever cur_prob * edge_prob > best[v].",
      approach: "Max-heap Dijkstra maximizing probability product in O(E log V).",
      code: "import heapq\n\ndef maxProbability(n, edges, succProb, start_node, end_node):\n    adj = [[] for _ in range(n)]\n    for (u, v), p in zip(edges, succProb):\n        adj[u].append((v, p))\n        adj[v].append((u, p))\n    best = [0.0] * n\n    best[start_node] = 1.0\n    heap = [(-1.0, start_node)]\n    while heap:\n        neg_p, u = heapq.heappop(heap)\n        p = -neg_p\n        if u == end_node:\n            return p\n        if p < best[u]:\n            continue\n        for v, ep in adj[u]:\n            np = p * ep\n            if np > best[v]:\n                best[v] = np\n                heapq.heappush(heap, (-np, v))\n    return 0.0",
      code_cpp: "class Solution {\npublic:\n    double maxProbability(int n, vector<vector<int>>& edges, vector<double>& succProb, int start_node, int end_node) {\n        vector<vector<pair<int, double>>> adj(n);\n        for (int i = 0; i < (int)edges.size(); ++i) {\n            adj[edges[i][0]].push_back({edges[i][1], succProb[i]});\n            adj[edges[i][1]].push_back({edges[i][0], succProb[i]});\n        }\n        vector<double> best(n, 0.0);\n        best[start_node] = 1.0;\n        priority_queue<pair<double, int>> pq;\n        pq.push({1.0, start_node});\n        while (!pq.empty()) {\n            auto [p, u] = pq.top();\n            pq.pop();\n            if (u == end_node) return p;\n            if (p < best[u]) continue;\n            for (auto [v, ep] : adj[u]) {\n                double np = p * ep;\n                if (np > best[v]) {\n                    best[v] = np;\n                    pq.push({np, v});\n                }\n            }\n        }\n        return 0.0;\n    }\n};",
      time_complexity: "O(E log V) — max-heap Dijkstra",
      space_complexity: "O(V + E) — graph and probability array"
    }
  },
  {
    id: 1976,
    title: "Number of Ways to Arrive at Destination",
    concept: "Advanced Graphs",
    subtopic: "Dijkstra",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/",
    description_summary: "Count the number of shortest-time paths from intersection 0 to intersection n - 1 modulo 10^9 + 7.",
    solution: {
      intuition: "Maintain BOTH `dist[u]` and `ways[u]` inside Dijkstra! When a strictly shorter path to v is found, overwrite `dist[v]` and reset `ways[v] = ways[u]`. When an EQUAL shortest path is found, add `ways[v] += ways[u]`!",
      approach: "Dijkstra path-counting DP in O((V + E) log V).",
      code: "import heapq\n\ndef countPaths(n, roads):\n    MOD = 10**9 + 7\n    adj = [[] for _ in range(n)]\n    for u, v, t in roads:\n        adj[u].append((v, t))\n        adj[v].append((u, t))\n    dist = [float('inf')] * n\n    ways = [0] * n\n    dist[0], ways[0] = 0, 1\n    heap = [(0, 0)]\n    while heap:\n        d, u = heapq.heappop(heap)\n        if d > dist[u]:\n            continue\n        for v, w in adj[u]:\n            nd = d + w\n            if nd < dist[v]:\n                dist[v] = nd\n                ways[v] = ways[u]\n                heapq.heappush(heap, (nd, v))\n            elif nd == dist[v]:\n                ways[v] = (ways[v] + ways[u]) % MOD\n    return ways[n - 1]",
      code_cpp: "class Solution {\npublic:\n    int countPaths(int n, vector<vector<int>>& roads) {\n        const int MOD = 1e9 + 7;\n        vector<vector<pair<int, int>>> adj(n);\n        for (const auto& r : roads) {\n            adj[r[0]].push_back({r[1], r[2]});\n            adj[r[1]].push_back({r[0], r[2]});\n        }\n        vector<long long> dist(n, LLONG_MAX);\n        vector<int> ways(n, 0);\n        dist[0] = 0;\n        ways[0] = 1;\n        using P = pair<long long, int>;\n        priority_queue<P, vector<P>, greater<P>> pq;\n        pq.push({0, 0});\n        while (!pq.empty()) {\n            auto [d, u] = pq.top();\n            pq.pop();\n            if (d > dist[u]) continue;\n            for (auto [v, w] : adj[u]) {\n                long long nd = d + w;\n                if (nd < dist[v]) {\n                    dist[v] = nd;\n                    ways[v] = ways[u];\n                    pq.push({nd, v});\n                } else if (nd == dist[v]) {\n                    ways[v] = (ways[v] + ways[u]) % MOD;\n                }\n            }\n        }\n        return ways[n - 1];\n    }\n};",
      time_complexity: "O((V + E) log V) — Dijkstra",
      space_complexity: "O(V + E) — graph, dist, ways"
    }
  },
  {
    id: 1368,
    title: "Minimum Cost to Make at Least One Valid Path in a Grid",
    concept: "Advanced Graphs",
    subtopic: "Dijkstra",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/",
    description_summary: "Each grid cell has an arrow (1=R, 2=L, 3=D, 4=U). Moving along the arrow costs 0; modifying a cell's arrow costs 1. Find min cost from (0,0) to (m-1,n-1).",
    solution: {
      intuition: "Every edge has weight 0 (follow arrow) or 1 (change direction)! 0-1 BFS with a deque pushes 0-cost moves to the FRONT and 1-cost moves to the BACK—finding the shortest path in O(R * C) without a heap!",
      approach: "0-1 BFS deque in O(R * C) time.",
      code: "from collections import deque\n\ndef minCost(grid):\n    m, n = len(grid), len(grid[0])\n    dirs = ((0, 1), (0, -1), (1, 0), (-1, 0))\n    dist = [[float('inf')] * n for _ in range(m)]\n    dist[0][0] = 0\n    dq = deque([(0, 0)])\n    while dq:\n        r, c = dq.popleft()\n        for idx, (dr, dc) in enumerate(dirs, 1):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < m and 0 <= nc < n:\n                cost = 0 if grid[r][c] == idx else 1\n                if dist[r][c] + cost < dist[nr][nc]:\n                    dist[nr][nc] = dist[r][c] + cost\n                    if cost == 0: dq.appendleft((nr, nc))\n                    else: dq.append((nr, nc))\n    return dist[m - 1][n - 1]",
      code_cpp: "class Solution {\npublic:\n    int minCost(vector<vector<int>>& grid) {\n        int m = grid.size(), n = grid[0].size();\n        const int dirs[4][2] = {{0, 1}, {0, -1}, {1, 0}, {-1, 0}};\n        vector<vector<int>> dist(m, vector<int>(n, INT_MAX));\n        dist[0][0] = 0;\n        deque<pair<int, int>> dq;\n        dq.push_back({0, 0});\n        while (!dq.empty()) {\n            auto [r, c] = dq.front();\n            dq.pop_front();\n            for (int idx = 0; idx < 4; ++idx) {\n                int nr = r + dirs[idx][0], nc = c + dirs[idx][1];\n                if (nr >= 0 && nr < m && nc >= 0 && nc < n) {\n                    int cost = (grid[r][c] == idx + 1) ? 0 : 1;\n                    if (dist[r][c] + cost < dist[nr][nc]) {\n                        dist[nr][nc] = dist[r][c] + cost;\n                        if (cost == 0) dq.push_front({nr, nc});\n                        else dq.push_back({nr, nc});\n                    }\n                }\n            }\n        }\n        return dist[m - 1][n - 1];\n    }\n};",
      time_complexity: "O(R * C) — 0-1 BFS",
      space_complexity: "O(R * C) — distance grid and deque"
    }
  },
  {
    id: 787,
    title: "Cheapest Flights Within K Stops",
    concept: "Advanced Graphs",
    subtopic: "Bellman-Ford",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
    description_summary: "Find the cheapest price from src to dst with at most k intermediate stops, or -1 if unreachable.",
    solution: {
      intuition: "Bellman-Ford naturally enforces hop limits! Run exactly (k + 1) relaxation rounds, using a snapshot `prev_dist` from the previous round so each round extends paths by at most ONE flight edge.",
      approach: "K+1 round Bellman-Ford with snapshot array in O(K * E) time.",
      code: "def findCheapestPrice(n, flights, src, dst, k):\n    dist = [float('inf')] * n\n    dist[src] = 0\n    for _ in range(k + 1):\n        nxt = dist[:]\n        for u, v, w in flights:\n            if dist[u] != float('inf') and dist[u] + w < nxt[v]:\n                nxt[v] = dist[u] + w\n        dist = nxt\n    return -1 if dist[dst] == float('inf') else dist[dst]",
      code_cpp: "class Solution {\npublic:\n    int findCheapestPrice(int n, vector<vector<int>>& flights, int src, int dst, int k) {\n        const int INF = 1e9;\n        vector<int> dist(n, INF);\n        dist[src] = 0;\n        for (int round = 0; round <= k; ++round) {\n            vector<int> nxt = dist;\n            for (const auto& f : flights) {\n                int u = f[0], v = f[1], w = f[2];\n                if (dist[u] != INF && dist[u] + w < nxt[v]) {\n                    nxt[v] = dist[u] + w;\n                }\n            }\n            dist = move(nxt);\n        }\n        return dist[dst] == INF ? -1 : dist[dst];\n    }\n};",
      time_complexity: "O(K * E) — K + 1 relaxation rounds over E edges",
      space_complexity: "O(V) — distance snapshots"
    }
  },
  {
    id: 1334,
    title: "Find the City With the Smallest Number of Neighbors at a Threshold Distance",
    concept: "Advanced Graphs",
    subtopic: "Bellman-Ford",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/",
    description_summary: "Find the city with the fewest reachable neighbors within distanceThreshold (break ties by largest city ID).",
    solution: {
      intuition: "With N <= 100 and all-pairs shortest distances needed, Floyd-Warshall is 5 lines of clean triple-loop relaxation `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`!",
      approach: "Floyd-Warshall all-pairs shortest paths in O(N^3).",
      code: "def findTheCity(n, edges, distanceThreshold):\n    INF = float('inf')\n    dist = [[INF] * n for _ in range(n)]\n    for i in range(n):\n        dist[i][i] = 0\n    for u, v, w in edges:\n        dist[u][v] = dist[v][u] = w\n    for k in range(n):\n        for i in range(n):\n            for j in range(n):\n                if dist[i][k] + dist[k][j] < dist[i][j]:\n                    dist[i][j] = dist[i][k] + dist[k][j]\n    best_city, best_cnt = -1, n + 1\n    for i in range(n):\n        cnt = sum(1 for j in range(n) if i != j and dist[i][j] <= distanceThreshold)\n        if cnt <= best_cnt:\n            best_cnt = cnt\n            best_city = i\n    return best_city",
      code_cpp: "class Solution {\npublic:\n    int findTheCity(int n, vector<vector<int>>& edges, int distanceThreshold) {\n        const int INF = 1e9;\n        vector<vector<int>> dist(n, vector<int>(n, INF));\n        for (int i = 0; i < n; ++i) dist[i][i] = 0;\n        for (const auto& e : edges) {\n            dist[e[0]][e[1]] = dist[e[1]][e[0]] = e[2];\n        }\n        for (int k = 0; k < n; ++k) {\n            for (int i = 0; i < n; ++i) {\n                for (int j = 0; j < n; ++j) {\n                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);\n                }\n            }\n        }\n        int bestCity = -1, bestCnt = n + 1;\n        for (int i = 0; i < n; ++i) {\n            int cnt = 0;\n            for (int j = 0; j < n; ++j) {\n                if (i != j && dist[i][j] <= distanceThreshold) ++cnt;\n            }\n            if (cnt <= bestCnt) {\n                bestCnt = cnt;\n                bestCity = i;\n            }\n        }\n        return bestCity;\n    }\n};",
      time_complexity: "O(N^3) — Floyd-Warshall",
      space_complexity: "O(N^2) — distance matrix"
    }
  },
  {
    id: 1462,
    title: "Course Schedule IV",
    concept: "Advanced Graphs",
    subtopic: "Bellman-Ford",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/course-schedule-iv/",
    description_summary: "Answer queries asking whether course u is a direct or indirect prerequisite of course v.",
    solution: {
      intuition: "Transitive closure! Floyd-Warshall boolean reachability `reach[i][j] |= reach[i][k] and reach[k][j]` precomputes every indirect prerequisite pair in O(N^3) so every query answers in O(1).",
      approach: "Floyd-Warshall transitive closure.",
      code: "def checkIfPrerequisite(numCourses, prerequisites, queries):\n    reach = [[False] * numCourses for _ in range(numCourses)]\n    for u, v in prerequisites:\n        reach[u][v] = True\n    for k in range(numCourses):\n        for i in range(numCourses):\n            if not reach[i][k]:\n                continue\n            for j in range(numCourses):\n                if reach[k][j]:\n                    reach[i][j] = True\n    return [reach[u][v] for u, v in queries]",
      code_cpp: "class Solution {\npublic:\n    vector<bool> checkIfPrerequisite(int numCourses, vector<vector<int>>& prerequisites, vector<vector<int>>& queries) {\n        vector<vector<bool>> reach(numCourses, vector<bool>(numCourses, false));\n        for (const auto& p : prerequisites) {\n            reach[p[0]][p[1]] = true;\n        }\n        for (int k = 0; k < numCourses; ++k) {\n            for (int i = 0; i < numCourses; ++i) {\n                if (!reach[i][k]) continue;\n                for (int j = 0; j < numCourses; ++j) {\n                    if (reach[k][j]) reach[i][j] = true;\n                }\n            }\n        }\n        vector<bool> res;\n        res.reserve(queries.size());\n        for (const auto& q : queries) {\n            res.push_back(reach[q[0]][q[1]]);\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N^3 + Q) — transitive closure plus O(1) queries",
      space_complexity: "O(N^2) — reachability matrix"
    }
  },
  {
    id: 1584,
    title: "Min Cost to Connect All Points",
    concept: "Advanced Graphs",
    subtopic: "MST",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/min-cost-to-connect-all-points/",
    description_summary: "Return the minimum Manhattan-distance cost to connect all 2D points into a single spanning tree.",
    solution: {
      intuition: "Dense complete graph of N <= 1000 points! Prim's MST without a heap (tracking `min_dist[i]` to the growing tree) avoids building O(N^2) edges in memory and finishes in clean O(N^2) time and O(N) space.",
      approach: "O(N^2) array-based Prim's MST algorithm.",
      code: "def minCostConnectPoints(points):\n    n = len(points)\n    in_mst = [False] * n\n    min_d = [float('inf')] * n\n    min_d[0] = 0\n    total = 0\n    for _ in range(n):\n        u = -1\n        for i in range(n):\n            if not in_mst[i] and (u == -1 or min_d[i] < min_d[u]):\n                u = i\n        in_mst[u] = True\n        total += min_d[u]\n        x1, y1 = points[u]\n        for v in range(n):\n            if not in_mst[v]:\n                d = abs(x1 - points[v][0]) + abs(y1 - points[v][1])\n                if d < min_d[v]:\n                    min_d[v] = d\n    return total",
      code_cpp: "class Solution {\npublic:\n    int minCostConnectPoints(vector<vector<int>>& points) {\n        int n = points.size();\n        vector<bool> inMst(n, false);\n        vector<int> minD(n, INT_MAX);\n        minD[0] = 0;\n        int total = 0;\n        for (int step = 0; step < n; ++step) {\n            int u = -1;\n            for (int i = 0; i < n; ++i) {\n                if (!inMst[i] && (u == -1 || minD[i] < minD[u])) {\n                    u = i;\n                }\n            }\n            inMst[u] = true;\n            total += minD[u];\n            int x1 = points[u][0], y1 = points[u][1];\n            for (int v = 0; v < n; ++v) {\n                if (!inMst[v]) {\n                    int d = abs(x1 - points[v][0]) + abs(y1 - points[v][1]);\n                    if (d < minD[v]) minD[v] = d;\n                }\n            }\n        }\n        return total;\n    }\n};",
      time_complexity: "O(N^2) — optimal for dense complete graph",
      space_complexity: "O(N) — min_d and visited arrays"
    }
  },
  {
    id: 1489,
    title: "Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree",
    concept: "Advanced Graphs",
    subtopic: "MST",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/",
    description_summary: "Classify MST edges into critical (removing increases MST weight) and pseudo-critical (appears in some but not all MSTs).",
    solution: {
      intuition: "First compute `base_mst` weight via Kruskal's. For each edge e: (1) run Kruskal's SKIPPING e—if MST weight rises or disconnects, e is CRITICAL! (2) Otherwise, run Kruskal's FORCING e first—if MST weight still equals `base_mst`, e is PSEUDO-CRITICAL!",
      approach: "Kruskal's MST sensitivity test per edge using DSU.",
      code: "def findCriticalAndPseudoCriticalEdges(n, edges):\n    indexed = sorted((w, u, v, i) for i, (u, v, w) in enumerate(edges))\n    def kruskal(skip=-1, force=-1):\n        parent = list(range(n))\n        def find(x):\n            while parent[x] != x:\n                parent[x] = parent[parent[x]]\n                x = parent[x]\n            return x\n        cost = used = 0\n        if force != -1:\n            w, u, v, _ = indexed[force]\n            parent[find(u)] = find(v)\n            cost += w; used += 1\n        for idx, (w, u, v, _) in enumerate(indexed):\n            if idx == skip:\n                continue\n            ru, rv = find(u), find(v)\n            if ru != rv:\n                parent[ru] = rv\n                cost += w; used += 1\n        return cost if used == n - 1 else float('inf')\n\n    base = kruskal()\n    crit, pseudo = [], []\n    for idx, (_, _, _, orig_i) in enumerate(indexed):\n        if kruskal(skip=idx) > base:\n            crit.append(orig_i)\n        elif kruskal(force=idx) == base:\n            pseudo.append(orig_i)\n    return [crit, pseudo]",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> findCriticalAndPseudoCriticalEdges(int n, vector<vector<int>>& edges) {\n        int m = edges.size();\n        vector<array<int, 4>> indexed;\n        indexed.reserve(m);\n        for (int i = 0; i < m; ++i) {\n            indexed.push_back({edges[i][2], edges[i][0], edges[i][1], i});\n        }\n        sort(indexed.begin(), indexed.end());\n\n        auto kruskal = [&](int skip, int force) -> int {\n            vector<int> parent(n);\n            iota(parent.begin(), parent.end(), 0);\n            auto find = [&](int x) {\n                while (parent[x] != x) {\n                    parent[x] = parent[parent[x]];\n                    x = parent[x];\n                }\n                return x;\n            };\n            int cost = 0, used = 0;\n            if (force != -1) {\n                auto [w, u, v, _] = indexed[force];\n                parent[find(u)] = find(v);\n                cost += w;\n                ++used;\n            }\n            for (int idx = 0; idx < m; ++idx) {\n                if (idx == skip) continue;\n                auto [w, u, v, _] = indexed[idx];\n                int ru = find(u), rv = find(v);\n                if (ru != rv) {\n                    parent[ru] = rv;\n                    cost += w;\n                    ++used;\n                }\n            }\n            return used == n - 1 ? cost : INT_MAX;\n        };\n\n        int base = kruskal(-1, -1);\n        vector<int> crit, pseudo;\n        for (int idx = 0; idx < m; ++idx) {\n            int origIdx = indexed[idx][3];\n            if (kruskal(idx, -1) > base) {\n                crit.push_back(origIdx);\n            } else if (kruskal(-1, idx) == base) {\n                pseudo.push_back(origIdx);\n            }\n        }\n        return {crit, pseudo};\n    }\n};",
      time_complexity: "O(E^2 * alpha(N)) — Kruskal run per edge",
      space_complexity: "O(N + E) — DSU and indexed edges"
    }
  },
  {
    id: 1579,
    title: "Remove Max Number of Edges to Keep Graph Fully Traversable",
    concept: "Advanced Graphs",
    subtopic: "MST",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/",
    description_summary: "Remove the maximum number of edges (type 1=Alice, 2=Bob, 3=Both) while keeping the graph fully connected for both Alice and Bob.",
    solution: {
      intuition: "Type-3 shared edges do double duty, so prioritize them FIRST like Kruskal's! Maintain two DSU instances (Alice and Bob), greedily union type-3 edges into both first, then type-1 for Alice and type-2 for Bob, counting useful edges.",
      approach: "Dual DSU greedy spanning tree prioritizing shared edges.",
      code: "def maxNumEdgesToRemove(n, edges):\n    class DSU:\n        def __init__(self, sz):\n            self.p = list(range(sz + 1))\n            self.comps = sz\n        def find(self, x):\n            while self.p[x] != x:\n                self.p[x] = self.p[self.p[x]]\n                x = self.p[x]\n            return x\n        def union(self, a, b):\n            ra, rb = self.find(a), self.find(b)\n            if ra == rb:\n                return False\n            self.p[ra] = rb\n            self.comps -= 1\n            return True\n\n    alice, bob = DSU(n), DSU(n)\n    kept = 0\n    for t, u, v in edges:\n        if t == 3 and (alice.union(u, v) | bob.union(u, v)):\n            kept += 1\n    for t, u, v in edges:\n        if t == 1 and alice.union(u, v):\n            kept += 1\n        elif t == 2 and bob.union(u, v):\n            kept += 1\n    if alice.comps == 1 and bob.comps == 1:\n        return len(edges) - kept\n    return -1",
      code_cpp: "class Solution {\n    struct DSU {\n        vector<int> p;\n        int comps;\n        DSU(int n) : p(n + 1), comps(n) {\n            iota(p.begin(), p.end(), 0);\n        }\n        int find(int x) {\n            while (p[x] != x) {\n                p[x] = p[p[x]];\n                x = p[x];\n            }\n            return x;\n        }\n        bool unite(int a, int b) {\n            int ra = find(a), rb = find(b);\n            if (ra == rb) return false;\n            p[ra] = rb;\n            --comps;\n            return true;\n        }\n    };\npublic:\n    int maxNumEdgesToRemove(int n, vector<vector<int>>& edges) {\n        DSU alice(n), bob(n);\n        int kept = 0;\n        for (const auto& e : edges) {\n            if (e[0] == 3) {\n                bool a = alice.unite(e[1], e[2]);\n                bool b = bob.unite(e[1], e[2]);\n                if (a || b) ++kept;\n            }\n        }\n        for (const auto& e : edges) {\n            if (e[0] == 1 && alice.unite(e[1], e[2])) ++kept;\n            else if (e[0] == 2 && bob.unite(e[1], e[2])) ++kept;\n        }\n        if (alice.comps == 1 && bob.comps == 1) {\n            return (int)edges.size() - kept;\n        }\n        return -1;\n    }\n};",
      time_complexity: "O(E * alpha(N)) — two linear edge passes",
      space_complexity: "O(N) — two DSU parent arrays"
    }
  },
  {
    id: 1697,
    title: "Checking Existence of Edge Length Limited Paths",
    concept: "Advanced Graphs",
    subtopic: "MST",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths/",
    description_summary: "For each query [p, q, limit], check if a path exists between p and q using only edges with weight strictly < limit.",
    solution: {
      intuition: "Offline Kruskal trick! Sort BOTH edgeList by weight ascending AND queries by limit ascending (preserving original query indices). As you answer each query, union all edges lighter than `limit`, then simply check `find(p) == find(q)`!",
      approach: "Offline sorted queries + Kruskal DSU in O((E + Q) log(E + Q)).",
      code: "def distanceLimitedPathsExist(n, edgeList, queries):\n    edgeList.sort(key=lambda e: e[2])\n    q_sorted = sorted((lim, p, q, i) for i, (p, q, lim) in enumerate(queries))\n    parent = list(range(n))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n\n    res = [False] * len(queries)\n    ei = 0\n    for lim, p, q, qi in q_sorted:\n        while ei < len(edgeList) and edgeList[ei][2] < lim:\n            u, v, _ = edgeList[ei]\n            ru, rv = find(u), find(v)\n            if ru != rv:\n                parent[ru] = rv\n            ei += 1\n        res[qi] = find(p) == find(q)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<bool> distanceLimitedPathsExist(int n, vector<vector<int>>& edgeList, vector<vector<int>>& queries) {\n        sort(edgeList.begin(), edgeList.end(), [](const auto& a, const auto& b) {\n            return a[2] < b[2];\n        });\n        int qLen = queries.size();\n        vector<array<int, 4>> qSorted;\n        qSorted.reserve(qLen);\n        for (int i = 0; i < qLen; ++i) {\n            qSorted.push_back({queries[i][2], queries[i][0], queries[i][1], i});\n        }\n        sort(qSorted.begin(), qSorted.end());\n\n        vector<int> parent(n);\n        iota(parent.begin(), parent.end(), 0);\n        auto find = [&](int x) {\n            while (parent[x] != x) {\n                parent[x] = parent[parent[x]];\n                x = parent[x];\n            }\n            return x;\n        };\n\n        vector<bool> res(qLen, false);\n        int ei = 0, m = edgeList.size();\n        for (const auto& [lim, p, q, qi] : qSorted) {\n            while (ei < m && edgeList[ei][2] < lim) {\n                int ru = find(edgeList[ei][0]);\n                int rv = find(edgeList[ei][1]);\n                if (ru != rv) parent[ru] = rv;\n                ++ei;\n            }\n            res[qi] = (find(p) == find(q));\n        }\n        return res;\n    }\n};",
      time_complexity: "O(E log E + Q log Q + (E + Q) alpha(N)) — offline sorting + DSU",
      space_complexity: "O(N + Q) — DSU and sorted queries"
    }
  },
  {
    id: 684,
    title: "Redundant Connection",
    concept: "Advanced Graphs",
    subtopic: "DSU",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/redundant-connection/",
    description_summary: "In a tree of n nodes with 1 extra edge added, return the last edge in edges that can be removed to restore a tree.",
    solution: {
      intuition: "Walk edges in order using Union-Find (DSU). The very first edge whose two endpoints ALREADY share the same root closes the unique cycle—making it the redundant edge!",
      approach: "Union-Find cycle detection in O(N * alpha(N)).",
      code: "def findRedundantConnection(edges):\n    n = len(edges)\n    parent = list(range(n + 1))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n    for u, v in edges:\n        ru, rv = find(u), find(v)\n        if ru == rv:\n            return [u, v]\n        parent[ru] = rv\n    return []",
      code_cpp: "class Solution {\npublic:\n    vector<int> findRedundantConnection(vector<vector<int>>& edges) {\n        int n = edges.size();\n        vector<int> parent(n + 1);\n        iota(parent.begin(), parent.end(), 0);\n        auto find = [&](int x) {\n            while (parent[x] != x) {\n                parent[x] = parent[parent[x]];\n                x = parent[x];\n            }\n            return x;\n        };\n        for (const auto& e : edges) {\n            int ru = find(e[0]), rv = find(e[1]);\n            if (ru == rv) return e;\n            parent[ru] = rv;\n        }\n        return {};\n    }\n};",
      time_complexity: "O(N * alpha(N)) — nearly linear",
      space_complexity: "O(N) — parent array"
    }
  },
  {
    id: 685,
    title: "Redundant Connection II",
    concept: "Advanced Graphs",
    subtopic: "DSU",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/redundant-connection-ii/",
    description_summary: "In a rooted directed tree with 1 extra directed edge added, return the edge to remove to restore a valid rooted tree.",
    solution: {
      intuition: "Adding one directed edge to a rooted tree creates either: (1) a node with TWO parents (cand1, cand2), (2) a directed cycle, or (3) both! First find any 2-parent node, then run DSU skipping cand2: if no cycle appears, return cand2; if a cycle still appears, return cand1 (or the cycle-closing edge if no 2-parent node existed).",
      approach: "In-degree 2 check + DSU directed cycle detection.",
      code: "def findRedundantDirectedConnection(edges):\n    n = len(edges)\n    parent_of = [0] * (n + 1)\n    cand1 = cand2 = None\n    for u, v in edges:\n        if parent_of[v] != 0:\n            cand1 = [parent_of[v], v]\n            cand2 = [u, v]\n        else:\n            parent_of[v] = u\n\n    dsu = list(range(n + 1))\n    def find(x):\n        while dsu[x] != x:\n            dsu[x] = dsu[dsu[x]]\n            x = dsu[x]\n        return x\n\n    for u, v in edges:\n        if [u, v] == cand2:\n            continue\n        ru, rv = find(u), find(v)\n        if ru == rv:\n            return cand1 if cand1 else [u, v]\n        dsu[rv] = ru\n    return cand2",
      code_cpp: "class Solution {\npublic:\n    vector<int> findRedundantDirectedConnection(vector<vector<int>>& edges) {\n        int n = edges.size();\n        vector<int> parentOf(n + 1, 0);\n        vector<int> cand1, cand2;\n        for (const auto& e : edges) {\n            int u = e[0], v = e[1];\n            if (parentOf[v] != 0) {\n                cand1 = {parentOf[v], v};\n                cand2 = {u, v};\n            } else {\n                parentOf[v] = u;\n            }\n        }\n\n        vector<int> dsu(n + 1);\n        iota(dsu.begin(), dsu.end(), 0);\n        auto find = [&](int x) {\n            while (dsu[x] != x) {\n                dsu[x] = dsu[dsu[x]];\n                x = dsu[x];\n            }\n            return x;\n        };\n\n        for (const auto& e : edges) {\n            if (!cand2.empty() && e[0] == cand2[0] && e[1] == cand2[1]) continue;\n            int ru = find(e[0]), rv = find(e[1]);\n            if (ru == rv) {\n                return !cand1.empty() ? cand1 : e;\n            }\n            dsu[rv] = ru;\n        }\n        return cand2;\n    }\n};",
      time_complexity: "O(N * alpha(N)) — two linear passes",
      space_complexity: "O(N) — parent and DSU arrays"
    }
  },
  {
    id: 721,
    title: "Accounts Merge",
    concept: "Advanced Graphs",
    subtopic: "DSU",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/accounts-merge/",
    description_summary: "Merge user accounts that share at least one email address and return each merged account with sorted emails.",
    solution: {
      intuition: "Map each email to the first account index that owns it. Whenever an email already appeared in an earlier account, union the two account indices in DSU! Finally group emails by `find(account_idx)` and sort.",
      approach: "Email-to-account-ID index + DSU unioning in O(N log N).",
      code: "from collections import defaultdict\n\ndef accountsMerge(accounts):\n    n = len(accounts)\n    parent = list(range(n))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n\n    email_to_acc = {}\n    for i, acc in enumerate(accounts):\n        for email in acc[1:]:\n            if email in email_to_acc:\n                ri, rj = find(i), find(email_to_acc[email])\n                if ri != rj:\n                    parent[ri] = rj\n            else:\n                email_to_acc[email] = i\n\n    merged = defaultdict(list)\n    for email, idx in email_to_acc.items():\n        merged[find(idx)].append(email)\n    return [[accounts[idx][0]] + sorted(emails) for idx, emails in merged.items()]",
      code_cpp: "class Solution {\npublic:\n    vector<vector<string>> accountsMerge(vector<vector<string>>& accounts) {\n        int n = accounts.size();\n        vector<int> parent(n);\n        iota(parent.begin(), parent.end(), 0);\n        auto find = [&](int x) {\n            while (parent[x] != x) {\n                parent[x] = parent[parent[x]];\n                x = parent[x];\n            }\n            return x;\n        };\n\n        unordered_map<string, int> emailToAcc;\n        for (int i = 0; i < n; ++i) {\n            for (int j = 1; j < (int)accounts[i].size(); ++j) {\n                const string& email = accounts[i][j];\n                auto it = emailToAcc.find(email);\n                if (it != emailToAcc.end()) {\n                    int ri = find(i), rj = find(it->second);\n                    if (ri != rj) parent[ri] = rj;\n                } else {\n                    emailToAcc[email] = i;\n                }\n            }\n        }\n\n        unordered_map<int, vector<string>> merged;\n        for (const auto& [email, idx] : emailToAcc) {\n            merged[find(idx)].push_back(email);\n        }\n\n        vector<vector<string>> res;\n        res.reserve(merged.size());\n        for (auto& [idx, emails] : merged) {\n            sort(emails.begin(), emails.end());\n            vector<string> acc;\n            acc.reserve(1 + emails.size());\n            acc.push_back(accounts[idx][0]);\n            acc.insert(acc.end(), make_move_iterator(emails.begin()), make_move_iterator(emails.end()));\n            res.push_back(move(acc));\n        }\n        return res;\n    }\n};",
      time_complexity: "O(E log E) — E total emails sorted per group",
      space_complexity: "O(E) — email map and DSU"
    }
  },
  {
    id: 947,
    title: "Most Stones Removed with Same Row or Column",
    concept: "Advanced Graphs",
    subtopic: "DSU",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/",
    description_summary: "Remove as many stones as possible when a stone can be removed only if another stone remains in its row or column.",
    solution: {
      intuition: "Every connected component of stones sharing rows/columns can always be reduced down to 1 final stone! Therefore max_removed = total_stones - num_components. Union each stone's row `r` with its column `~c` (bitwise NOT avoids row/col ID collisions) in DSU!",
      approach: "Row-to-column DSU unioning counts components in O(N * alpha(N)).",
      code: "def removeStones(stones):\n    parent = {}\n    def find(x):\n        if x not in parent:\n            parent[x] = x\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n    for r, c in stones:\n        ra, rb = find(r), find(~c)\n        if ra != rb:\n            parent[ra] = rb\n    roots = {find(r) for r, _ in stones}\n    return len(stones) - len(roots)",
      code_cpp: "class Solution {\npublic:\n    int removeStones(vector<vector<int>>& stones) {\n        unordered_map<int, int> parent;\n        auto find = [&](int x) {\n            if (!parent.count(x)) parent[x] = x;\n            while (parent[x] != x) {\n                parent[x] = parent[parent[x]];\n                x = parent[x];\n            }\n            return x;\n        };\n        for (const auto& s : stones) {\n            int ra = find(s[0]), rb = find(~s[1]);\n            if (ra != rb) parent[ra] = rb;\n        }\n        unordered_set<int> roots;\n        for (const auto& s : stones) {\n            roots.insert(find(s[0]));\n        }\n        return (int)stones.size() - (int)roots.size();\n    }\n};",
      time_complexity: "O(N * alpha(N)) — single pass over stones",
      space_complexity: "O(N) — DSU map"
    }
  },
  {
    id: 990,
    title: "Satisfiability of Equality Equations",
    concept: "Advanced Graphs",
    subtopic: "DSU",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/satisfiability-of-equality-equations/",
    description_summary: "Determine if a list of 'a==b' and 'a!=b' variable equations is simultaneously satisfiable.",
    solution: {
      intuition: "Process all '==' equations first by unioning the two variables in a 26-letter DSU. Then scan all '!=' equations—if any unequal pair shares the same DSU root, return False!",
      approach: "Two-pass 26-node DSU (equalities first, inequalities check second).",
      code: "def equationsPossible(equations):\n    parent = list(range(26))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n    for eq in equations:\n        if eq[1] == '=':\n            parent[find(ord(eq[0]) - 97)] = find(ord(eq[3]) - 97)\n    for eq in equations:\n        if eq[1] == '!' and find(ord(eq[0]) - 97) == find(ord(eq[3]) - 97):\n            return False\n    return True",
      code_cpp: "class Solution {\npublic:\n    bool equationsPossible(vector<string>& equations) {\n        vector<int> parent(26);\n        iota(parent.begin(), parent.end(), 0);\n        auto find = [&](int x) {\n            while (parent[x] != x) {\n                parent[x] = parent[parent[x]];\n                x = parent[x];\n            }\n            return x;\n        };\n        for (const string& eq : equations) {\n            if (eq[1] == '=') {\n                parent[find(eq[0] - 'a')] = find(eq[3] - 'a');\n            }\n        }\n        for (const string& eq : equations) {\n            if (eq[1] == '!' && find(eq[0] - 'a') == find(eq[3] - 'a')) {\n                return false;\n            }\n        }\n        return true;\n    }\n};",
      time_complexity: "O(N) — 26-node DSU operations are O(1)",
      space_complexity: "O(1) — fixed 26-element array"
    }
  },
  {
    id: 959,
    title: "Regions Cut By Slashes",
    concept: "Advanced Graphs",
    subtopic: "DSU",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/regions-cut-by-slashes/",
    description_summary: "Count the number of contiguous regions inside an n x n grid divided by '/', '\\', and ' ' characters.",
    solution: {
      intuition: "Subdivide every 1x1 cell into 4 triangles (0=Top, 1=Right, 2=Bottom, 3=Left). Inside a cell: ' ' merges all 4; '/' merges (0,3) and (1,2); '\\' merges (0,1) and (2,3). Across adjacent cells, always merge touching borders (Right with neighbor's Left, Bottom with neighbor's Top)!",
      approach: "4-triangle cell decomposition + DSU component counting in O(N^2 * alpha(N)).",
      code: "def regionsBySlashes(grid):\n    n = len(grid)\n    parent = list(range(4 * n * n))\n    comps = 4 * n * n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n    def union(a, b):\n        nonlocal comps\n        ra, rb = find(a), find(b)\n        if ra != rb:\n            parent[ra] = rb\n            comps -= 1\n\n    for r in range(n):\n        for c in range(n):\n            base = 4 * (r * n + c)\n            ch = grid[r][c]\n            if ch != '/':\n                union(base + 0, base + 1)\n                union(base + 2, base + 3)\n            if ch != '\\\\':\n                union(base + 0, base + 3)\n                union(base + 1, base + 2)\n            if r + 1 < n:\n                union(base + 2, 4 * ((r + 1) * n + c) + 0)\n            if c + 1 < n:\n                union(base + 1, 4 * (r * n + c + 1) + 3)\n    return comps",
      code_cpp: "class Solution {\npublic:\n    int regionsBySlashes(vector<string>& grid) {\n        int n = grid.size();\n        int comps = 4 * n * n;\n        vector<int> parent(comps);\n        iota(parent.begin(), parent.end(), 0);\n        auto find = [&](int x) {\n            while (parent[x] != x) {\n                parent[x] = parent[parent[x]];\n                x = parent[x];\n            }\n            return x;\n        };\n        auto unite = [&](int a, int b) {\n            int ra = find(a), rb = find(b);\n            if (ra != rb) {\n                parent[ra] = rb;\n                --comps;\n            }\n        };\n\n        for (int r = 0; r < n; ++r) {\n            for (int c = 0; c < n; ++c) {\n                int base = 4 * (r * n + c);\n                char ch = grid[r][c];\n                if (ch != '/') {\n                    unite(base + 0, base + 1);\n                    unite(base + 2, base + 3);\n                }\n                if (ch != '\\\\') {\n                    unite(base + 0, base + 3);\n                    unite(base + 1, base + 2);\n                }\n                if (r + 1 < n) {\n                    unite(base + 2, 4 * ((r + 1) * n + c) + 0);\n                }\n                if (c + 1 < n) {\n                    unite(base + 1, 4 * (r * n + c + 1) + 3);\n                }\n            }\n        }\n        return comps;\n    }\n};",
      time_complexity: "O(N^2 * alpha(N)) — linear in grid cells",
      space_complexity: "O(N^2) — 4N^2 DSU nodes"
    }
  }
);
