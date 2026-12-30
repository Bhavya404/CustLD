window.DSA_PROBLEMS.push(
  {
    id: 994,
    title: "Rotting Oranges",
    concept: "Graphs",
    subtopic: "BFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/rotting-oranges/",
    description_summary: "Return the minimum minutes until no fresh orange remains (rotten oranges rot adjacent fresh ones each minute), or -1 if impossible.",
    solution: {
      intuition: "All initial rotten oranges spread rot simultaneously in waves! Seed a multi-source BFS queue with ALL rotten cells at minute 0 and count fresh oranges; each BFS level is 1 minute.",
      approach: "Multi-source BFS over grid cells in O(R * C) time.",
      code: "from collections import deque\n\ndef orangesRotting(grid):\n    m, n = len(grid), len(grid[0])\n    q = deque()\n    fresh = 0\n    for r in range(m):\n        for c in range(n):\n            if grid[r][c] == 2: q.append((r, c))\n            elif grid[r][c] == 1: fresh += 1\n    mins = 0\n    while q and fresh > 0:\n        for _ in range(len(q)):\n            r, c = q.popleft()\n            for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):\n                nr, nc = r + dr, c + dc\n                if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == 1:\n                    grid[nr][nc] = 2\n                    fresh -= 1\n                    q.append((nr, nc))\n        mins += 1\n    return mins if fresh == 0 else -1",
      code_cpp: "class Solution {\npublic:\n    int orangesRotting(vector<vector<int>>& grid) {\n        int m = grid.size(), n = grid[0].size();\n        queue<pair<int, int>> q;\n        int fresh = 0;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (grid[r][c] == 2) q.push({r, c});\n                else if (grid[r][c] == 1) ++fresh;\n            }\n        }\n        int mins = 0;\n        const int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.empty() && fresh > 0) {\n            int sz = q.size();\n            while (sz--) {\n                auto [r, c] = q.front();\n                q.pop();\n                for (auto& d : dirs) {\n                    int nr = r + d[0], nc = c + d[1];\n                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {\n                        grid[nr][nc] = 2;\n                        --fresh;\n                        q.push({nr, nc});\n                    }\n                }\n            }\n            ++mins;\n        }\n        return fresh == 0 ? mins : -1;\n    }\n};",
      time_complexity: "O(R * C) — each cell enqueued at most once",
      space_complexity: "O(R * C) — BFS queue"
    }
  },
  {
    id: 542,
    title: "01 Matrix",
    concept: "Graphs",
    subtopic: "BFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/01-matrix/",
    description_summary: "Return a matrix where each cell holds the shortest distance to the nearest 0 cell.",
    solution: {
      intuition: "Running BFS from every 1 is slow. Flip it: enqueue ALL 0 cells at once with distance 0 and ripple outward to unvisited 1 cells!",
      approach: "Multi-source BFS starting from all zero cells in O(R * C).",
      code: "from collections import deque\n\ndef updateMatrix(mat):\n    m, n = len(mat), len(mat[0])\n    q = deque()\n    for r in range(m):\n        for c in range(n):\n            if mat[r][c] == 0: q.append((r, c))\n            else: mat[r][c] = -1\n    while q:\n        r, c = q.popleft()\n        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < m and 0 <= nc < n and mat[nr][nc] == -1:\n                mat[nr][nc] = mat[r][c] + 1\n                q.append((nr, nc))\n    return mat",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> updateMatrix(vector<vector<int>>& mat) {\n        int m = mat.size(), n = mat[0].size();\n        queue<pair<int, int>> q;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (mat[r][c] == 0) q.push({r, c});\n                else mat[r][c] = -1;\n            }\n        }\n        const int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.empty()) {\n            auto [r, c] = q.front();\n            q.pop();\n            for (auto& d : dirs) {\n                int nr = r + d[0], nc = c + d[1];\n                if (nr >= 0 && nr < m && nc >= 0 && nc < n && mat[nr][nc] == -1) {\n                    mat[nr][nc] = mat[r][c] + 1;\n                    q.push({nr, nc});\n                }\n            }\n        }\n        return mat;\n    }\n};",
      time_complexity: "O(R * C) — single multi-source BFS",
      space_complexity: "O(R * C) — BFS queue"
    }
  },
  {
    id: 1091,
    title: "Shortest Path in Binary Matrix",
    concept: "Graphs",
    subtopic: "BFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/shortest-path-in-binary-matrix/",
    description_summary: "Find the shortest 8-directional clear path (0s only) from top-left (0, 0) to bottom-right (n - 1, n - 1), or -1.",
    solution: {
      intuition: "Unweighted shortest path in a grid = BFS! Guard start/end blocked cells, mark visited cells in-place as 1, and explore all 8 neighbors layer by layer.",
      approach: "8-directional BFS in O(N^2) time.",
      code: "from collections import deque\n\ndef shortestPathBinaryMatrix(grid):\n    n = len(grid)\n    if grid[0][0] == 1 or grid[n - 1][n - 1] == 1:\n        return -1\n    q = deque([(0, 0, 1)])\n    grid[0][0] = 1\n    while q:\n        r, c, d = q.popleft()\n        if r == n - 1 and c == n - 1:\n            return d\n        for dr in (-1, 0, 1):\n            for dc in (-1, 0, 1):\n                if dr == 0 and dc == 0: continue\n                nr, nc = r + dr, c + dc\n                if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 0:\n                    grid[nr][nc] = 1\n                    q.append((nr, nc, d + 1))\n    return -1",
      code_cpp: "class Solution {\npublic:\n    int shortestPathBinaryMatrix(vector<vector<int>>& grid) {\n        int n = grid.size();\n        if (grid[0][0] == 1 || grid[n - 1][n - 1] == 1) {\n            return -1;\n        }\n        queue<tuple<int, int, int>> q;\n        q.push({0, 0, 1});\n        grid[0][0] = 1;\n        while (!q.empty()) {\n            auto [r, c, d] = q.front();\n            q.pop();\n            if (r == n - 1 && c == n - 1) {\n                return d;\n            }\n            for (int dr = -1; dr <= 1; ++dr) {\n                for (int dc = -1; dc <= 1; ++dc) {\n                    if (dr == 0 && dc == 0) continue;\n                    int nr = r + dr, nc = c + dc;\n                    if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 0) {\n                        grid[nr][nc] = 1;\n                        q.push({nr, nc, d + 1});\n                    }\n                }\n            }\n        }\n        return -1;\n    }\n};",
      time_complexity: "O(N^2) — each cell visited once",
      space_complexity: "O(N^2) — queue"
    }
  },
  {
    id: 127,
    title: "Word Ladder",
    concept: "Graphs",
    subtopic: "BFS",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/word-ladder/",
    description_summary: "Find the length of the shortest word transformation sequence from beginWord to endWord changing one letter at a time through wordList.",
    solution: {
      intuition: "Model words as graph nodes connected when they differ by 1 letter. Instead of comparing all pairs O(N^2 * L), generate wildcard buckets like 'h*t' (or try 26 letters per position) in BFS for shortest hops!",
      approach: "BFS over wildcard pattern adjacency (or 26-char substitution) in O(N * L^2).",
      code: "from collections import deque, defaultdict\n\ndef ladderLength(beginWord, endWord, wordList):\n    word_set = set(wordList)\n    if endWord not in word_set:\n        return 0\n    patterns = defaultdict(list)\n    for w in word_set:\n        for i in range(len(w)):\n            patterns[w[:i] + '*' + w[i+1:]].append(w)\n    q = deque([(beginWord, 1)])\n    seen = {beginWord}\n    while q:\n        w, steps = q.popleft()\n        if w == endWord:\n            return steps\n        for i in range(len(w)):\n            pat = w[:i] + '*' + w[i+1:]\n            for nxt in patterns[pat]:\n                if nxt not in seen:\n                    seen.add(nxt)\n                    q.append((nxt, steps + 1))\n            patterns[pat] = []\n    return 0",
      code_cpp: "class Solution {\npublic:\n    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {\n        unordered_set<string> wordSet(wordList.begin(), wordList.end());\n        if (!wordSet.count(endWord)) {\n            return 0;\n        }\n        unordered_map<string, vector<string>> patterns;\n        for (const string& w : wordSet) {\n            for (int i = 0; i < (int)w.size(); ++i) {\n                string pat = w;\n                pat[i] = '*';\n                patterns[pat].push_back(w);\n            }\n        }\n        queue<pair<string, int>> q;\n        q.push({beginWord, 1});\n        unordered_set<string> seen = {beginWord};\n        while (!q.empty()) {\n            auto [w, steps] = q.front();\n            q.pop();\n            if (w == endWord) {\n                return steps;\n            }\n            for (int i = 0; i < (int)w.size(); ++i) {\n                string pat = w;\n                pat[i] = '*';\n                auto it = patterns.find(pat);\n                if (it == patterns.end()) continue;\n                for (const string& nxt : it->second) {\n                    if (seen.insert(nxt).second) {\n                        q.push({nxt, steps + 1});\n                    }\n                }\n                it->second.clear();\n            }\n        }\n        return 0;\n    }\n};",
      time_complexity: "O(N * L^2) — N words of length L",
      space_complexity: "O(N * L^2) — pattern map"
    }
  },
  {
    id: 126,
    title: "Word Ladder II",
    concept: "Graphs",
    subtopic: "BFS",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/word-ladder-ii/",
    description_summary: "Return all shortest transformation sequences from beginWord to endWord.",
    solution: {
      intuition: "First run BFS level by level ONLY up to endWord, recording a `parents` DAG (shortest-path predecessor list) so we never expand longer detours. Then backtrack backwards from endWord to beginWord along `parents`!",
      approach: "Level-order BFS DAG construction + reverse DFS path reconstruction.",
      code: "from collections import defaultdict\n\ndef findLadders(beginWord, endWord, wordList):\n    words = set(wordList)\n    if endWord not in words:\n        return []\n    parents = defaultdict(list)\n    layer = {beginWord}\n    words.discard(beginWord)\n    found = False\n    while layer and not found:\n        next_layer = set()\n        for w in layer:\n            for i in range(len(w)):\n                for c in 'abcdefghijklmnopqrstuvwxyz':\n                    nw = w[:i] + c + w[i+1:]\n                    if nw in words:\n                        if nw == endWord:\n                            found = True\n                        next_layer.add(nw)\n                        parents[nw].append(w)\n        words -= next_layer\n        layer = next_layer\n\n    res = []\n    def backtrack(w, path):\n        if w == beginWord:\n            res.append(path[::-1])\n            return\n        for p in parents[w]:\n            path.append(p)\n            backtrack(p, path)\n            path.pop()\n    if found:\n        backtrack(endWord, [endWord])\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<string>> findLadders(string beginWord, string endWord, vector<string>& wordList) {\n        unordered_set<string> words(wordList.begin(), wordList.end());\n        if (!words.count(endWord)) {\n            return {};\n        }\n        unordered_map<string, vector<string>> parents;\n        unordered_set<string> layer = {beginWord};\n        words.erase(beginWord);\n        bool found = false;\n\n        while (!layer.empty() && !found) {\n            unordered_set<string> nextLayer;\n            for (const string& w : layer) {\n                string nw = w;\n                for (int i = 0; i < (int)w.size(); ++i) {\n                    char orig = nw[i];\n                    for (char c = 'a'; c <= 'z'; ++c) {\n                        nw[i] = c;\n                        if (words.count(nw)) {\n                            if (nw == endWord) found = true;\n                            nextLayer.insert(nw);\n                            parents[nw].push_back(w);\n                        }\n                    }\n                    nw[i] = orig;\n                }\n            }\n            for (const string& w : nextLayer) {\n                words.erase(w);\n            }\n            layer = move(nextLayer);\n        }\n\n        vector<vector<string>> res;\n        if (!found) return res;\n        vector<string> path = {endWord};\n        function<void(const string&)> backtrack = [&](const string& w) {\n            if (w == beginWord) {\n                vector<string> seq(path.rbegin(), path.rend());\n                res.push_back(move(seq));\n                return;\n            }\n            for (const string& p : parents[w]) {\n                path.push_back(p);\n                backtrack(p);\n                path.pop_back();\n            }\n        };\n        backtrack(endWord);\n        return res;\n    }\n};",
      time_complexity: "O(N * 26 * L + P) — BFS DAG plus P shortest paths",
      space_complexity: "O(N * L) — parent DAG"
    }
  },
  {
    id: 752,
    title: "Open the Lock",
    concept: "Graphs",
    subtopic: "BFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/open-the-lock/",
    description_summary: "Find the minimum wheel turns on a 4-digit circular lock from '0000' to target while avoiding deadends.",
    solution: {
      intuition: "Each 4-digit state is a node with 8 neighbors (spinning each of the 4 dials +1 or -1 mod 10). Pre-seed `visited` with deadends and run standard BFS from '0000'.",
      approach: "State-space BFS over 10,000 lock states.",
      code: "from collections import deque\n\ndef openLock(deadends, target):\n    dead = set(deadends)\n    if '0000' in dead:\n        return -1\n    q = deque([('0000', 0)])\n    dead.add('0000')\n    while q:\n        state, steps = q.popleft()\n        if state == target:\n            return steps\n        for i in range(4):\n            d = int(state[i])\n            for delta in (-1, 1):\n                nd = (d + delta) % 10\n                nxt = state[:i] + str(nd) + state[i+1:]\n                if nxt not in dead:\n                    dead.add(nxt)\n                    q.append((nxt, steps + 1))\n    return -1",
      code_cpp: "class Solution {\npublic:\n    int openLock(vector<string>& deadends, string target) {\n        unordered_set<string> dead(deadends.begin(), deadends.end());\n        if (dead.count(\"0000\")) {\n            return -1;\n        }\n        queue<pair<string, int>> q;\n        q.push({\"0000\", 0});\n        dead.insert(\"0000\");\n        while (!q.empty()) {\n            auto [state, steps] = q.front();\n            q.pop();\n            if (state == target) {\n                return steps;\n            }\n            for (int i = 0; i < 4; ++i) {\n                char orig = state[i];\n                for (int delta : {-1, 1}) {\n                    state[i] = char('0' + ((orig - '0' + delta + 10) % 10));\n                    if (dead.insert(state).second) {\n                        q.push({state, steps + 1});\n                    }\n                }\n                state[i] = orig;\n            }\n        }\n        return -1;\n    }\n};",
      time_complexity: "O(10^4 * 8) — bounded state space",
      space_complexity: "O(10^4) — visited set and queue"
    }
  },
  {
    id: 433,
    title: "Minimum Genetic Mutation",
    concept: "Graphs",
    subtopic: "BFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/minimum-genetic-mutation/",
    description_summary: "Find the minimum single-character mutations from startGene to endGene staying inside the valid gene bank.",
    solution: {
      intuition: "Identical to Word Ladder on an 8-character ACGT alphabet! Run BFS trying all 4 nucleotide substitutions at each of the 8 positions.",
      approach: "BFS over valid bank genes.",
      code: "from collections import deque\n\ndef minMutation(startGene, endGene, bank):\n    valid = set(bank)\n    if endGene not in valid:\n        return -1\n    q = deque([(startGene, 0)])\n    seen = {startGene}\n    while q:\n        g, steps = q.popleft()\n        if g == endGene:\n            return steps\n        for i in range(8):\n            for ch in 'ACGT':\n                ng = g[:i] + ch + g[i+1:]\n                if ng in valid and ng not in seen:\n                    seen.add(ng)\n                    q.append((ng, steps + 1))\n    return -1",
      code_cpp: "class Solution {\npublic:\n    int minMutation(string startGene, string endGene, vector<string>& bank) {\n        unordered_set<string> valid(bank.begin(), bank.end());\n        if (!valid.count(endGene)) {\n            return -1;\n        }\n        queue<pair<string, int>> q;\n        q.push({startGene, 0});\n        unordered_set<string> seen = {startGene};\n        const char genes[4] = {'A', 'C', 'G', 'T'};\n        while (!q.empty()) {\n            auto [g, steps] = q.front();\n            q.pop();\n            if (g == endGene) {\n                return steps;\n            }\n            for (int i = 0; i < 8; ++i) {\n                char orig = g[i];\n                for (char ch : genes) {\n                    g[i] = ch;\n                    if (valid.count(g) && seen.insert(g).second) {\n                        q.push({g, steps + 1});\n                    }\n                }\n                g[i] = orig;\n            }\n        }\n        return -1;\n    }\n};",
      time_complexity: "O(B * 32) — B genes in bank",
      space_complexity: "O(B) — seen set and queue"
    }
  },
  {
    id: 909,
    title: "Snakes and Ladders",
    concept: "Graphs",
    subtopic: "BFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/snakes-and-ladders/",
    description_summary: "Find the minimum dice rolls (1..6) to reach square n^2 on a boustrophedon board with snakes and ladders.",
    solution: {
      intuition: "Map square number 1..n^2 to its alternating row/col coordinates, then run unweighted BFS from square 1! On each roll 1..6, follow a snake/ladder if board[r][c] != -1 before checking visited.",
      approach: "Coordinate conversion + BFS over squares 1..n^2.",
      code: "from collections import deque\n\ndef snakesAndLadders(board):\n    n = len(board)\n    def pos(sq):\n        r_from_bot, c = divmod(sq - 1, n)\n        r = n - 1 - r_from_bot\n        if r_from_bot % 2 == 1:\n            c = n - 1 - c\n        return r, c\n\n    q = deque([(1, 0)])\n    seen = {1}\n    while q:\n        sq, rolls = q.popleft()\n        if sq == n * n:\n            return rolls\n        for step in range(1, 7):\n            nxt = sq + step\n            if nxt > n * n:\n                break\n            r, c = pos(nxt)\n            dest = board[r][c] if board[r][c] != -1 else nxt\n            if dest not in seen:\n                seen.add(dest)\n                q.append((dest, rolls + 1))\n    return -1",
      code_cpp: "class Solution {\npublic:\n    int snakesAndLadders(vector<vector<int>>& board) {\n        int n = board.size();\n        auto pos = [&](int sq) -> pair<int, int> {\n            int rFromBot = (sq - 1) / n;\n            int c = (sq - 1) % n;\n            int r = n - 1 - rFromBot;\n            if (rFromBot % 2 == 1) {\n                c = n - 1 - c;\n            }\n            return {r, c};\n        };\n\n        queue<pair<int, int>> q;\n        q.push({1, 0});\n        vector<bool> seen(n * n + 1, false);\n        seen[1] = true;\n        while (!q.empty()) {\n            auto [sq, rolls] = q.front();\n            q.pop();\n            if (sq == n * n) {\n                return rolls;\n            }\n            for (int step = 1; step <= 6 && sq + step <= n * n; ++step) {\n                int nxt = sq + step;\n                auto [r, c] = pos(nxt);\n                int dest = board[r][c] != -1 ? board[r][c] : nxt;\n                if (!seen[dest]) {\n                    seen[dest] = true;\n                    q.push({dest, rolls + 1});\n                }\n            }\n        }\n        return -1;\n    }\n};",
      time_complexity: "O(N^2) — each square visited at most once",
      space_complexity: "O(N^2) — queue and visited set"
    }
  },
  {
    id: 1926,
    title: "Nearest Exit from Entrance in Maze",
    concept: "Graphs",
    subtopic: "BFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/",
    description_summary: "Find the shortest number of steps from entrance to any empty border cell (excluding entrance itself) in a maze.",
    solution: {
      intuition: "BFS from entrance! Mark entrance as wall '+' immediately, and the very first border cell popped (not equal to entrance) is guaranteed to be the shortest exit.",
      approach: "Grid BFS with in-place visited marking.",
      code: "from collections import deque\n\ndef nearestExit(maze, entrance):\n    m, n = len(maze), len(maze[0])\n    er, ec = entrance\n    maze[er][ec] = '+'\n    q = deque([(er, ec, 0)])\n    while q:\n        r, c, d = q.popleft()\n        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < m and 0 <= nc < n and maze[nr][nc] == '.':\n                if nr in (0, m - 1) or nc in (0, n - 1):\n                    return d + 1\n                maze[nr][nc] = '+'\n                q.append((nr, nc, d + 1))\n    return -1",
      code_cpp: "class Solution {\npublic:\n    int nearestExit(vector<vector<char>>& maze, vector<int>& entrance) {\n        int m = maze.size(), n = maze[0].size();\n        int er = entrance[0], ec = entrance[1];\n        maze[er][ec] = '+';\n        queue<tuple<int, int, int>> q;\n        q.push({er, ec, 0});\n        const int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.empty()) {\n            auto [r, c, d] = q.front();\n            q.pop();\n            for (auto& dir : dirs) {\n                int nr = r + dir[0], nc = c + dir[1];\n                if (nr >= 0 && nr < m && nc >= 0 && nc < n && maze[nr][nc] == '.') {\n                    if (nr == 0 || nr == m - 1 || nc == 0 || nc == n - 1) {\n                        return d + 1;\n                    }\n                    maze[nr][nc] = '+';\n                    q.push({nr, nc, d + 1});\n                }\n            }\n        }\n        return -1;\n    }\n};",
      time_complexity: "O(R * C) — single BFS",
      space_complexity: "O(R * C) — BFS queue"
    }
  },
  {
    id: 1162,
    title: "As Far from Land as Possible",
    concept: "Graphs",
    subtopic: "BFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/as-far-from-land-as-possible/",
    description_summary: "Find a water cell (0) whose Manhattan distance to the nearest land cell (1) is maximized, or -1 if all land or all water.",
    solution: {
      intuition: "Just like 01 Matrix: push ALL land cells into a queue simultaneously and expand wave by wave into water. The number of waves needed to reach the last water cell is the answer!",
      approach: "Multi-source BFS starting from all 1s.",
      code: "from collections import deque\n\ndef maxDistance(grid):\n    n = len(grid)\n    q = deque([(r, c) for r in range(n) for c in range(n) if grid[r][c] == 1])\n    if len(q) == 0 or len(q) == n * n:\n        return -1\n    dist = -1\n    while q:\n        dist += 1\n        for _ in range(len(q)):\n            r, c = q.popleft()\n            for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):\n                nr, nc = r + dr, c + dc\n                if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 0:\n                    grid[nr][nc] = 1\n                    q.append((nr, nc))\n    return dist",
      code_cpp: "class Solution {\npublic:\n    int maxDistance(vector<vector<int>>& grid) {\n        int n = grid.size();\n        queue<pair<int, int>> q;\n        for (int r = 0; r < n; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (grid[r][c] == 1) {\n                    q.push({r, c});\n                }\n            }\n        }\n        if (q.empty() || (int)q.size() == n * n) {\n            return -1;\n        }\n        int dist = -1;\n        const int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.empty()) {\n            ++dist;\n            int sz = q.size();\n            while (sz--) {\n                auto [r, c] = q.front();\n                q.pop();\n                for (auto& d : dirs) {\n                    int nr = r + d[0], nc = c + d[1];\n                    if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 0) {\n                        grid[nr][nc] = 1;\n                        q.push({nr, nc});\n                    }\n                }\n            }\n        }\n        return dist;\n    }\n};",
      time_complexity: "O(N^2) — each cell visited once",
      space_complexity: "O(N^2) — queue"
    }
  },
  {
    id: 815,
    title: "Bus Routes",
    concept: "Graphs",
    subtopic: "BFS",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/bus-routes/",
    description_summary: "Return the least number of buses you must board to travel from source stop to target stop, or -1.",
    solution: {
      intuition: "Map each bus stop to the list of bus routes serving it. BFS over STOPS (or ROUTES), marking both visited stops and visited routes so each route's stop list is iterated at most once!",
      approach: "Bipartite stop-to-route BFS with route deduplication.",
      code: "from collections import defaultdict, deque\n\ndef numBusesToDestination(routes, source, target):\n    if source == target:\n        return 0\n    stop_to_routes = defaultdict(list)\n    for r_id, stops in enumerate(routes):\n        for s in stops:\n            stop_to_routes[s].append(r_id)\n    q = deque([(source, 0)])\n    seen_stops = {source}\n    seen_routes = set()\n    while q:\n        stop, buses = q.popleft()\n        for r_id in stop_to_routes[stop]:\n            if r_id in seen_routes:\n                continue\n            seen_routes.add(r_id)\n            for nxt in routes[r_id]:\n                if nxt == target:\n                    return buses + 1\n                if nxt not in seen_stops:\n                    seen_stops.add(nxt)\n                    q.append((nxt, buses + 1))\n    return -1",
      code_cpp: "class Solution {\npublic:\n    int numBusesToDestination(vector<vector<int>>& routes, int source, int target) {\n        if (source == target) {\n            return 0;\n        }\n        unordered_map<int, vector<int>> stopToRoutes;\n        for (int rId = 0; rId < (int)routes.size(); ++rId) {\n            for (int s : routes[rId]) {\n                stopToRoutes[s].push_back(rId);\n            }\n        }\n        queue<pair<int, int>> q;\n        q.push({source, 0});\n        unordered_set<int> seenStops = {source};\n        vector<bool> seenRoutes(routes.size(), false);\n        while (!q.empty()) {\n            auto [stop, buses] = q.front();\n            q.pop();\n            for (int rId : stopToRoutes[stop]) {\n                if (seenRoutes[rId]) continue;\n                seenRoutes[rId] = true;\n                for (int nxt : routes[rId]) {\n                    if (nxt == target) {\n                        return buses + 1;\n                    }\n                    if (seenStops.insert(nxt).second) {\n                        q.push({nxt, buses + 1});\n                    }\n                }\n            }\n        }\n        return -1;\n    }\n};",
      time_complexity: "O(sum(len(route))) — each route scanned at most once",
      space_complexity: "O(sum(len(route))) — stop-to-route index"
    }
  },
  {
    id: 1293,
    title: "Shortest Path in a Grid with Obstacles Elimination",
    concept: "Graphs",
    subtopic: "BFS",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/",
    description_summary: "Find the shortest path from (0, 0) to (m - 1, n - 1) if you can eliminate up to k obstacle cells ('1').",
    solution: {
      intuition: "Expand the BFS state from (r, c) to (r, c, remaining_k)! For each cell, track the MAXIMUM `rem_k` we have arrived with so far—only revisit (r, c) if we reach it with strictly MORE remaining eliminations.",
      approach: "State-space BFS pruning dominated remaining-k visits (with k >= m + n - 3 shortcut).",
      code: "from collections import deque\n\ndef shortestPath(grid, k):\n    m, n = len(grid), len(grid[0])\n    if k >= m + n - 2:\n        return m + n - 2\n    best_k = [[-1] * n for _ in range(m)]\n    best_k[0][0] = k\n    q = deque([(0, 0, k, 0)])\n    while q:\n        r, c, rem, steps = q.popleft()\n        if r == m - 1 and c == n - 1:\n            return steps\n        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < m and 0 <= nc < n:\n                nrem = rem - grid[nr][nc]\n                if nrem > best_k[nr][nc]:\n                    best_k[nr][nc] = nrem\n                    q.append((nr, nc, nrem, steps + 1))\n    return -1",
      code_cpp: "class Solution {\npublic:\n    int shortestPath(vector<vector<int>>& grid, int k) {\n        int m = grid.size(), n = grid[0].size();\n        if (k >= m + n - 2) {\n            return m + n - 2;\n        }\n        vector<vector<int>> bestK(m, vector<int>(n, -1));\n        bestK[0][0] = k;\n        queue<tuple<int, int, int, int>> q;\n        q.push({0, 0, k, 0});\n        const int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.empty()) {\n            auto [r, c, rem, steps] = q.front();\n            q.pop();\n            if (r == m - 1 && c == n - 1) {\n                return steps;\n            }\n            for (auto& d : dirs) {\n                int nr = r + d[0], nc = c + d[1];\n                if (nr >= 0 && nr < m && nc >= 0 && nc < n) {\n                    int nrem = rem - grid[nr][nc];\n                    if (nrem > bestK[nr][nc]) {\n                        bestK[nr][nc] = nrem;\n                        q.push({nr, nc, nrem, steps + 1});\n                    }\n                }\n            }\n        }\n        return -1;\n    }\n};",
      time_complexity: "O(M * N * K) — bounded state space",
      space_complexity: "O(M * N) — best remaining k matrix plus queue"
    }
  },
  {
    id: 733,
    title: "Flood Fill",
    concept: "Graphs",
    subtopic: "DFS",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/flood-fill/",
    description_summary: "Recolor all cells connected 4-directionally to (sr, sc) that share its original color with new color.",
    solution: {
      intuition: "Guard against orig == color (otherwise DFS loops infinitely!). Then recursively paint matching neighbors with color.",
      approach: "4-directional DFS over matching-color region.",
      code: "def floodFill(image, sr, sc, color):\n    orig = image[sr][sc]\n    if orig == color:\n        return image\n    m, n = len(image), len(image[0])\n    def dfs(r, c):\n        if not (0 <= r < m and 0 <= c < n) or image[r][c] != orig:\n            return\n        image[r][c] = color\n        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1)\n    dfs(sr, sc)\n    return image",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> floodFill(vector<vector<int>>& image, int sr, int sc, int color) {\n        int orig = image[sr][sc];\n        if (orig == color) {\n            return image;\n        }\n        int m = image.size(), n = image[0].size();\n        function<void(int, int)> dfs = [&](int r, int c) {\n            if (r < 0 || r >= m || c < 0 || c >= n || image[r][c] != orig) {\n                return;\n            }\n            image[r][c] = color;\n            dfs(r + 1, c);\n            dfs(r - 1, c);\n            dfs(r, c + 1);\n            dfs(r, c - 1);\n        };\n        dfs(sr, sc);\n        return image;\n    }\n};",
      time_complexity: "O(R * C) — visits each cell at most once",
      space_complexity: "O(R * C) — recursion stack"
    }
  },
  {
    id: 133,
    title: "Clone Graph",
    concept: "Graphs",
    subtopic: "DFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/clone-graph/",
    description_summary: "Return a deep copy of a connected undirected graph.",
    solution: {
      intuition: "Keep a dictionary mapping `original_node -> cloned_node`. Before recursing into neighbors, store the newly created clone in the map immediately so cycles resolve directly to the existing clone without infinite loops!",
      approach: "DFS + old-to-new clone memoization map.",
      code: "def cloneGraph(node):\n    if not node:\n        return None\n    clones = {}\n    def dfs(cur):\n        if cur in clones:\n            return clones[cur]\n        copy = Node(cur.val)\n        clones[cur] = copy\n        for nei in cur.neighbors:\n            copy.neighbors.append(dfs(nei))\n        return copy\n    return dfs(node)",
      code_cpp: "class Solution {\npublic:\n    Node* cloneGraph(Node* node) {\n        if (!node) {\n            return nullptr;\n        }\n        unordered_map<Node*, Node*> clones;\n        function<Node*(Node*)> dfs = [&](Node* cur) -> Node* {\n            auto it = clones.find(cur);\n            if (it != clones.end()) {\n                return it->second;\n            }\n            Node* copy = new Node(cur->val);\n            clones[cur] = copy;\n            for (Node* nei : cur->neighbors) {\n                copy->neighbors.push_back(dfs(nei));\n            }\n            return copy;\n        };\n        return dfs(node);\n    }\n};",
      time_complexity: "O(V + E) — visits each vertex and edge once",
      space_complexity: "O(V) — clone map and recursion stack"
    }
  },
  {
    id: 417,
    title: "Pacific Atlantic Water Flow",
    concept: "Graphs",
    subtopic: "DFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/pacific-atlantic-water-flow/",
    description_summary: "Return all grid coordinates from which rainwater can flow downhill (<= height) to both the Pacific (top/left) and Atlantic (bottom/right) borders.",
    solution: {
      intuition: "Instead of running DFS from every inland cell, flow UPHILL (>= height) starting directly from the Pacific borders and separately from the Atlantic borders! Return the intersection of the two reachable sets.",
      approach: "Two reverse-flow border DFS sweeps in O(R * C).",
      code: "def pacificAtlantic(heights):\n    m, n = len(heights), len(heights[0])\n    def dfs(r, c, seen):\n        seen.add((r, c))\n        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < m and 0 <= nc < n and (nr, nc) not in seen and heights[nr][nc] >= heights[r][c]:\n                dfs(nr, nc, seen)\n\n    pac, atl = set(), set()\n    for r in range(m):\n        dfs(r, 0, pac)\n        dfs(r, n - 1, atl)\n    for c in range(n):\n        dfs(0, c, pac)\n        dfs(m - 1, c, atl)\n    return [[r, c] for r, c in pac & atl]",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> pacificAtlantic(vector<vector<int>>& heights) {\n        int m = heights.size(), n = heights[0].size();\n        vector<vector<bool>> pac(m, vector<bool>(n, false));\n        vector<vector<bool>> atl(m, vector<bool>(n, false));\n        const int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n\n        function<void(int, int, vector<vector<bool>>&)> dfs = [&](int r, int c, vector<vector<bool>>& seen) {\n            seen[r][c] = true;\n            for (auto& d : dirs) {\n                int nr = r + d[0], nc = c + d[1];\n                if (nr >= 0 && nr < m && nc >= 0 && nc < n && !seen[nr][nc] && heights[nr][nc] >= heights[r][c]) {\n                    dfs(nr, nc, seen);\n                }\n            }\n        };\n\n        for (int r = 0; r < m; ++r) {\n            dfs(r, 0, pac);\n            dfs(r, n - 1, atl);\n        }\n        for (int c = 0; c < n; ++c) {\n            dfs(0, c, pac);\n            dfs(m - 1, c, atl);\n        }\n\n        vector<vector<int>> res;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (pac[r][c] && atl[r][c]) {\n                    res.push_back({r, c});\n                }\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(R * C) — each cell visited at most twice",
      space_complexity: "O(R * C) — visited sets"
    }
  },
  {
    id: 130,
    title: "Surrounded Regions",
    concept: "Graphs",
    subtopic: "DFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/surrounded-regions/",
    description_summary: "Flip all 'O' regions completely surrounded by 'X' into 'X' in-place (border-connected 'O's survive).",
    solution: {
      intuition: "An 'O' escapes capture iff it connects to the outer boundary! Run DFS from every 'O' on the four borders marking safe cells as 'T'. Afterward, flip all remaining 'O' -> 'X' and restore 'T' -> 'O'.",
      approach: "Boundary-seeded DFS + linear grid relabeling.",
      code: "def solve(board):\n    m, n = len(board), len(board[0])\n    def dfs(r, c):\n        if not (0 <= r < m and 0 <= c < n) or board[r][c] != 'O':\n            return\n        board[r][c] = 'T'\n        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1)\n\n    for r in range(m):\n        dfs(r, 0); dfs(r, n - 1)\n    for c in range(n):\n        dfs(0, c); dfs(m - 1, c)\n    for r in range(m):\n        for c in range(n):\n            board[r][c] = 'O' if board[r][c] == 'T' else 'X'",
      code_cpp: "class Solution {\npublic:\n    void solve(vector<vector<char>>& board) {\n        int m = board.size(), n = board[0].size();\n        function<void(int, int)> dfs = [&](int r, int c) {\n            if (r < 0 || r >= m || c < 0 || c >= n || board[r][c] != 'O') {\n                return;\n            }\n            board[r][c] = 'T';\n            dfs(r + 1, c);\n            dfs(r - 1, c);\n            dfs(r, c + 1);\n            dfs(r, c - 1);\n        };\n\n        for (int r = 0; r < m; ++r) {\n            dfs(r, 0);\n            dfs(r, n - 1);\n        }\n        for (int c = 0; c < n; ++c) {\n            dfs(0, c);\n            dfs(m - 1, c);\n        }\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                board[r][c] = (board[r][c] == 'T') ? 'O' : 'X';\n            }\n        }\n    }\n};",
      time_complexity: "O(R * C) — visits each cell constant times",
      space_complexity: "O(R * C) — recursion stack"
    }
  },
  {
    id: 1020,
    title: "Number of Enclaves",
    concept: "Graphs",
    subtopic: "DFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/number-of-enclaves/",
    description_summary: "Count the number of land cells (1) from which you cannot walk off the grid boundary.",
    solution: {
      intuition: "Same border-flood idea as Surrounded Regions! Sink every land island touching the four edges to 0 using DFS, then count the remaining 1s inland.",
      approach: "Border-seeded DFS sinking + sum of remaining land cells.",
      code: "def numEnclaves(grid):\n    m, n = len(grid), len(grid[0])\n    def sink(r, c):\n        if not (0 <= r < m and 0 <= c < n) or grid[r][c] == 0:\n            return\n        grid[r][c] = 0\n        sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1)\n\n    for r in range(m):\n        sink(r, 0); sink(r, n - 1)\n    for c in range(n):\n        sink(0, c); sink(m - 1, c)\n    return sum(sum(row) for row in grid)",
      code_cpp: "class Solution {\npublic:\n    int numEnclaves(vector<vector<int>>& grid) {\n        int m = grid.size(), n = grid[0].size();\n        function<void(int, int)> sink = [&](int r, int c) {\n            if (r < 0 || r >= m || c < 0 || c >= n || grid[r][c] == 0) {\n                return;\n            }\n            grid[r][c] = 0;\n            sink(r + 1, c);\n            sink(r - 1, c);\n            sink(r, c + 1);\n            sink(r, c - 1);\n        };\n\n        for (int r = 0; r < m; ++r) {\n            sink(r, 0);\n            sink(r, n - 1);\n        }\n        for (int c = 0; c < n; ++c) {\n            sink(0, c);\n            sink(m - 1, c);\n        }\n        int count = 0;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                count += grid[r][c];\n            }\n        }\n        return count;\n    }\n};",
      time_complexity: "O(R * C) — linear in grid size",
      space_complexity: "O(R * C) — recursion stack"
    }
  },
  {
    id: 1254,
    title: "Number of Closed Islands",
    concept: "Graphs",
    subtopic: "DFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/number-of-closed-islands/",
    description_summary: "Count islands of 0s completely surrounded on all 4 sides by 1s (not touching the grid boundary).",
    solution: {
      intuition: "Sink all 0s connected to the border first, then count connected components of remaining 0s just like Number of Islands!",
      approach: "Border sink + interior connected-component DFS.",
      code: "def closedIsland(grid):\n    m, n = len(grid), len(grid[0])\n    def sink(r, c):\n        if not (0 <= r < m and 0 <= c < n) or grid[r][c] == 1:\n            return\n        grid[r][c] = 1\n        sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1)\n\n    for r in range(m):\n        sink(r, 0); sink(r, n - 1)\n    for c in range(n):\n        sink(0, c); sink(m - 1, c)\n    islands = 0\n    for r in range(1, m - 1):\n        for c in range(1, n - 1):\n            if grid[r][c] == 0:\n                islands += 1\n                sink(r, c)\n    return islands",
      code_cpp: "class Solution {\npublic:\n    int closedIsland(vector<vector<int>>& grid) {\n        int m = grid.size(), n = grid[0].size();\n        function<void(int, int)> sink = [&](int r, int c) {\n            if (r < 0 || r >= m || c < 0 || c >= n || grid[r][c] == 1) {\n                return;\n            }\n            grid[r][c] = 1;\n            sink(r + 1, c);\n            sink(r - 1, c);\n            sink(r, c + 1);\n            sink(r, c - 1);\n        };\n\n        for (int r = 0; r < m; ++r) {\n            sink(r, 0);\n            sink(r, n - 1);\n        }\n        for (int c = 0; c < n; ++c) {\n            sink(0, c);\n            sink(m - 1, c);\n        }\n        int islands = 0;\n        for (int r = 1; r < m - 1; ++r) {\n            for (int c = 1; c < n - 1; ++c) {\n                if (grid[r][c] == 0) {\n                    ++islands;\n                    sink(r, c);\n                }\n            }\n        }\n        return islands;\n    }\n};",
      time_complexity: "O(R * C) — linear grid traversal",
      space_complexity: "O(R * C) — recursion stack"
    }
  },
  {
    id: 841,
    title: "Keys and Rooms",
    concept: "Graphs",
    subtopic: "DFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/keys-and-rooms/",
    description_summary: "Starting unlocked in room 0, determine if all rooms 0..n-1 can be visited using keys found inside visited rooms.",
    solution: {
      intuition: "Rooms are nodes and keys are directed edges. Run DFS from node 0 tracking a `visited` set and check if len(visited) == len(rooms).",
      approach: "Directed reachability DFS from node 0.",
      code: "def canVisitAllRooms(rooms):\n    seen = {0}\n    stack = [0]\n    while stack:\n        u = stack.pop()\n        for v in rooms[u]:\n            if v not in seen:\n                seen.add(v)\n                stack.append(v)\n    return len(seen) == len(rooms)",
      code_cpp: "class Solution {\npublic:\n    bool canVisitAllRooms(vector<vector<int>>& rooms) {\n        int n = rooms.size();\n        vector<bool> seen(n, false);\n        seen[0] = true;\n        vector<int> st = {0};\n        int visitedCount = 1;\n        while (!st.empty()) {\n            int u = st.back();\n            st.pop_back();\n            for (int v : rooms[u]) {\n                if (!seen[v]) {\n                    seen[v] = true;\n                    ++visitedCount;\n                    st.push_back(v);\n                }\n            }\n        }\n        return visitedCount == n;\n    }\n};",
      time_complexity: "O(V + E) — rooms plus total keys",
      space_complexity: "O(V) — visited set and stack"
    }
  },
  {
    id: 797,
    title: "All Paths From Source to Target",
    concept: "Graphs",
    subtopic: "DFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/all-paths-from-source-to-target/",
    description_summary: "Return all possible directed paths from node 0 to node n - 1 in a DAG.",
    solution: {
      intuition: "Since the graph is acyclic (DAG), no visited set is needed—simply backtrack along outgoing edges from 0, appending a copy of path whenever node == n - 1.",
      approach: "Backtracking DFS on a DAG.",
      code: "def allPathsSourceTarget(graph):\n    target = len(graph) - 1\n    res = []\n    path = [0]\n    def dfs(u):\n        if u == target:\n            res.append(path[:])\n            return\n        for v in graph[u]:\n            path.append(v)\n            dfs(v)\n            path.pop()\n    dfs(0)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> allPathsSourceTarget(vector<vector<int>>& graph) {\n        int target = (int)graph.size() - 1;\n        vector<vector<int>> res;\n        vector<int> path = {0};\n        function<void(int)> dfs = [&](int u) {\n            if (u == target) {\n                res.push_back(path);\n                return;\n            }\n            for (int v : graph[u]) {\n                path.push_back(v);\n                dfs(v);\n                path.pop_back();\n            }\n        };\n        dfs(0);\n        return res;\n    }\n};",
      time_complexity: "O(N * 2^N) — up to 2^(N-2) paths of length N",
      space_complexity: "O(N) — recursion stack"
    }
  },
  {
    id: 399,
    title: "Evaluate Division",
    concept: "Graphs",
    subtopic: "DFS",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/evaluate-division/",
    description_summary: "Given equations A / B = k, evaluate division queries C / D (returning -1.0 if undetermined).",
    solution: {
      intuition: "Every equation A / B = k creates a weighted directed edge A -> B with weight k AND reverse edge B -> A with weight 1/k! Answering C / D is just multiplying edge weights along any DFS/BFS path from C to D.",
      approach: "Weighted bidirectional graph + DFS per query.",
      code: "from collections import defaultdict\n\ndef calcEquation(equations, values, queries):\n    adj = defaultdict(list)\n    for (a, b), val in zip(equations, values):\n        adj[a].append((b, val))\n        adj[b].append((a, 1.0 / val))\n\n    def dfs(src, dst, seen):\n        if src not in adj or dst not in adj:\n            return -1.0\n        if src == dst:\n            return 1.0\n        seen.add(src)\n        for nei, w in adj[src]:\n            if nei not in seen:\n                sub = dfs(nei, dst, seen)\n                if sub != -1.0:\n                    return w * sub\n        return -1.0\n\n    return [dfs(c, d, set()) for c, d in queries]",
      code_cpp: "class Solution {\npublic:\n    vector<double> calcEquation(vector<vector<string>>& equations, vector<double>& values, vector<vector<string>>& queries) {\n        unordered_map<string, vector<pair<string, double>>> adj;\n        for (int i = 0; i < (int)equations.size(); ++i) {\n            const string& a = equations[i][0];\n            const string& b = equations[i][1];\n            double val = values[i];\n            adj[a].push_back({b, val});\n            adj[b].push_back({a, 1.0 / val});\n        }\n\n        function<double(const string&, const string&, unordered_set<string>&)> dfs =\n            [&](const string& src, const string& dst, unordered_set<string>& seen) -> double {\n            if (!adj.count(src) || !adj.count(dst)) return -1.0;\n            if (src == dst) return 1.0;\n            seen.insert(src);\n            for (const auto& [nei, w] : adj[src]) {\n                if (!seen.count(nei)) {\n                    double sub = dfs(nei, dst, seen);\n                    if (sub != -1.0) {\n                        return w * sub;\n                    }\n                }\n            }\n            return -1.0;\n        };\n\n        vector<double> res;\n        res.reserve(queries.size());\n        for (const auto& q : queries) {\n            unordered_set<string> seen;\n            res.push_back(dfs(q[0], q[1], seen));\n        }\n        return res;\n    }\n};",
      time_complexity: "O(Q * (V + E)) — DFS per query",
      space_complexity: "O(V + E) — weighted adjacency list"
    }
  },
  {
    id: 785,
    title: "Is Graph Bipartite?",
    concept: "Graphs",
    subtopic: "Cycle detection",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/is-graph-bipartite/",
    description_summary: "Check whether an undirected graph's vertices can be 2-colored so no two adjacent nodes share a color (no odd cycles).",
    solution: {
      intuition: "Try 2-coloring every connected component with colors 0 and 1 via BFS/DFS. Whenever an edge connects two nodes with the SAME color, an odd cycle exists and bipartition is impossible.",
      approach: "Graph 2-coloring BFS across all components.",
      code: "from collections import deque\n\ndef isBipartite(graph):\n    color = {}\n    for start in range(len(graph)):\n        if start in color:\n            continue\n        color[start] = 0\n        q = deque([start])\n        while q:\n            u = q.popleft()\n            for v in graph[u]:\n                if v not in color:\n                    color[v] = 1 - color[u]\n                    q.append(v)\n                elif color[v] == color[u]:\n                    return False\n    return True",
      code_cpp: "class Solution {\npublic:\n    bool isBipartite(vector<vector<int>>& graph) {\n        int n = graph.size();\n        vector<int> color(n, -1);\n        for (int start = 0; start < n; ++start) {\n            if (color[start] != -1) continue;\n            color[start] = 0;\n            queue<int> q;\n            q.push(start);\n            while (!q.empty()) {\n                int u = q.front();\n                q.pop();\n                for (int v : graph[u]) {\n                    if (color[v] == -1) {\n                        color[v] = 1 - color[u];\n                        q.push(v);\n                    } else if (color[v] == color[u]) {\n                        return false;\n                    }\n                }\n            }\n        }\n        return true;\n    }\n};",
      time_complexity: "O(V + E) — single graph traversal",
      space_complexity: "O(V) — color map and queue"
    }
  },
  {
    id: 886,
    title: "Possible Bipartition",
    concept: "Graphs",
    subtopic: "Cycle detection",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/possible-bipartition/",
    description_summary: "Split n people into two groups such that no dislike pair [a, b] lands in the same group.",
    solution: {
      intuition: "Build an undirected graph of dislike edges and test whether it is bipartite (2-colorable without odd-cycle conflicts) exactly like LC 785.",
      approach: "Adjacency list + BFS 2-coloring.",
      code: "from collections import deque\n\ndef possibleBipartition(n, dislikes):\n    adj = [[] for _ in range(n + 1)]\n    for a, b in dislikes:\n        adj[a].append(b)\n        adj[b].append(a)\n    color = [0] * (n + 1)\n    for i in range(1, n + 1):\n        if color[i] != 0:\n            continue\n        color[i] = 1\n        q = deque([i])\n        while q:\n            u = q.popleft()\n            for v in adj[u]:\n                if color[v] == 0:\n                    color[v] = -color[u]\n                    q.append(v)\n                elif color[v] == color[u]:\n                    return False\n    return True",
      code_cpp: "class Solution {\npublic:\n    bool possibleBipartition(int n, vector<vector<int>>& dislikes) {\n        vector<vector<int>> adj(n + 1);\n        for (const auto& e : dislikes) {\n            adj[e[0]].push_back(e[1]);\n            adj[e[1]].push_back(e[0]);\n        }\n        vector<int> color(n + 1, 0);\n        for (int i = 1; i <= n; ++i) {\n            if (color[i] != 0) continue;\n            color[i] = 1;\n            queue<int> q;\n            q.push(i);\n            while (!q.empty()) {\n                int u = q.front();\n                q.pop();\n                for (int v : adj[u]) {\n                    if (color[v] == 0) {\n                        color[v] = -color[u];\n                        q.push(v);\n                    } else if (color[v] == color[u]) {\n                        return false;\n                    }\n                }\n            }\n        }\n        return true;\n    }\n};",
      time_complexity: "O(V + E) — linear traversal",
      space_complexity: "O(V + E) — graph and color array"
    }
  },
  {
    id: 802,
    title: "Find Eventual Safe States",
    concept: "Graphs",
    subtopic: "Cycle detection",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/find-eventual-safe-states/",
    description_summary: "Return all nodes in a directed graph from which every path inevitably terminates at a sink node (never enters a cycle).",
    solution: {
      intuition: "A node is safe iff it cannot reach any directed cycle! Use 3-color DFS: 0 = unvisited, 1 = visiting (currently on stack), 2 = confirmed safe. Only nodes where ALL outgoing neighbors end up state 2 become state 2.",
      approach: "3-state directed cycle detection DFS in O(V + E).",
      code: "def eventualSafeNodes(graph):\n    n = len(graph)\n    state = [0] * n  # 0=unvisited, 1=visiting, 2=safe\n    def is_safe(u):\n        if state[u] != 0:\n            return state[u] == 2\n        state[u] = 1\n        for v in graph[u]:\n            if not is_safe(v):\n                return False\n        state[u] = 2\n        return True\n    return [i for i in range(n) if is_safe(i)]",
      code_cpp: "class Solution {\npublic:\n    vector<int> eventualSafeNodes(vector<vector<int>>& graph) {\n        int n = graph.size();\n        vector<int> state(n, 0); // 0=unvisited, 1=visiting, 2=safe\n        function<bool(int)> isSafe = [&](int u) -> bool {\n            if (state[u] != 0) {\n                return state[u] == 2;\n            }\n            state[u] = 1;\n            for (int v : graph[u]) {\n                if (!isSafe(v)) {\n                    return false;\n                }\n            }\n            state[u] = 2;\n            return true;\n        };\n\n        vector<int> res;\n        for (int i = 0; i < n; ++i) {\n            if (isSafe(i)) {\n                res.push_back(i);\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(V + E) — each node and edge evaluated once",
      space_complexity: "O(V) — state array and recursion stack"
    }
  },
  {
    id: 1559,
    title: "Detect Cycles in 2D Grid",
    concept: "Graphs",
    subtopic: "Cycle detection",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/detect-cycles-in-2d-grid/",
    description_summary: "Return true if a 2D character grid contains a cycle of length >= 4 consisting of identical characters.",
    solution: {
      intuition: "In an undirected grid graph (with no self-loops or parallel edges), ANY cycle automatically has length >= 4! Run DFS carrying `(parent_r, parent_c)`: if you hit an already visited matching-letter neighbor that is NOT your immediate parent, you found a cycle.",
      approach: "Undirected grid DFS passing parent coordinates to ignore immediate backtrack edge.",
      code: "def containsCycle(grid):\n    m, n = len(grid), len(grid[0])\n    seen = [[False] * n for _ in range(m)]\n    def dfs(r, c, pr, pc):\n        seen[r][c] = True\n        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == grid[r][c]:\n                if (nr, nc) == (pr, pc):\n                    continue\n                if seen[nr][nc] or dfs(nr, nc, r, c):\n                    return True\n        return False\n\n    for r in range(m):\n        for c in range(n):\n            if not seen[r][c] and dfs(r, c, -1, -1):\n                return True\n    return False",
      code_cpp: "class Solution {\npublic:\n    bool containsCycle(vector<vector<char>>& grid) {\n        int m = grid.size(), n = grid[0].size();\n        vector<vector<bool>> seen(m, vector<bool>(n, false));\n        const int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        function<bool(int, int, int, int)> dfs = [&](int r, int c, int pr, int pc) -> bool {\n            seen[r][c] = true;\n            for (auto& d : dirs) {\n                int nr = r + d[0], nc = c + d[1];\n                if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == grid[r][c]) {\n                    if (nr == pr && nc == pc) continue;\n                    if (seen[nr][nc] || dfs(nr, nc, r, c)) {\n                        return true;\n                    }\n                }\n            }\n            return false;\n        };\n\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (!seen[r][c] && dfs(r, c, -1, -1)) {\n                    return true;\n                }\n            }\n        }\n        return false;\n    }\n};",
      time_complexity: "O(R * C) — each cell visited once",
      space_complexity: "O(R * C) — visited matrix and recursion stack"
    }
  },
  {
    id: 2360,
    title: "Longest Cycle in a Graph",
    concept: "Graphs",
    subtopic: "Cycle detection",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/longest-cycle-in-a-graph/",
    description_summary: "Given a directed graph where every node has at most one outgoing edge, return the length of the longest cycle or -1.",
    solution: {
      intuition: "Because out-degree <= 1 (functional graph), each node belongs to at most ONE cycle! Walk paths assigning increasing global timestamps `time_in[u]`. If you hit a node visited during the CURRENT walk (time_in[v] >= start_time), cycle length is (cur_time - time_in[v])!",
      approach: "Single-pass functional-graph timestamping without recursion stack overflow.",
      code: "def longestCycle(edges):\n    n = len(edges)\n    visit_time = [0] * n\n    best = -1\n    t = 1\n    for i in range(n):\n        if visit_time[i]:\n            continue\n        start_t = t\n        cur = i\n        while cur != -1 and visit_time[cur] == 0:\n            visit_time[cur] = t\n            t += 1\n            cur = edges[cur]\n        if cur != -1 and visit_time[cur] >= start_t:\n            best = max(best, t - visit_time[cur])\n    return best",
      code_cpp: "class Solution {\npublic:\n    int longestCycle(vector<int>& edges) {\n        int n = edges.size();\n        vector<int> visitTime(n, 0);\n        int best = -1, t = 1;\n        for (int i = 0; i < n; ++i) {\n            if (visitTime[i] != 0) continue;\n            int startT = t, cur = i;\n            while (cur != -1 && visitTime[cur] == 0) {\n                visitTime[cur] = t++;\n                cur = edges[cur];\n            }\n            if (cur != -1 && visitTime[cur] >= startT) {\n                best = max(best, t - visitTime[cur]);\n            }\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N) — each node visited once",
      space_complexity: "O(N) — timestamp array"
    }
  },
  {
    id: 2127,
    title: "Maximum Employees to Be Invited to a Meeting",
    concept: "Graphs",
    subtopic: "Cycle detection",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/maximum-employees-to-be-invited-to-a-meeting/",
    description_summary: "Seat employees at a round table where each sits next to their favorite[i]; maximize attendees.",
    solution: {
      intuition: "A functional graph splits into components ending in directed cycles! Cycles of length >= 3 can ONLY seat themselves (no incoming tails fit). Meanwhile, ALL 2-cycles (A <-> B) can be combined together, each carrying its longest incoming left/right chains (computed via Kahn's topological peeling)!",
      approach: "Kahn's in-degree peeling for tail depths + cycle length scan separating len==2 pairs from len>=3 cycles.",
      code: "from collections import deque\n\ndef maximumInvitations(favorite):\n    n = len(favorite)\n    indeg = [0] * n\n    for f in favorite:\n        indeg[f] += 1\n    depth = [1] * n\n    q = deque(i for i in range(n) if indeg[i] == 0)\n    while q:\n        u = q.popleft()\n        v = favorite[u]\n        depth[v] = max(depth[v], depth[u] + 1)\n        indeg[v] -= 1\n        if indeg[v] == 0:\n            q.append(v)\n    max_cycle = 0\n    two_cycle_sum = 0\n    for i in range(n):\n        if indeg[i] == 0:\n            continue\n        cyc = 0\n        cur = i\n        while indeg[cur] > 0:\n            indeg[cur] = 0\n            cyc += 1\n            cur = favorite[cur]\n        if cyc == 2:\n            two_cycle_sum += depth[i] + depth[favorite[i]]\n        else:\n            max_cycle = max(max_cycle, cyc)\n    return max(max_cycle, two_cycle_sum)",
      code_cpp: "class Solution {\npublic:\n    int maximumInvitations(vector<int>& favorite) {\n        int n = favorite.size();\n        vector<int> indeg(n, 0);\n        for (int f : favorite) {\n            ++indeg[f];\n        }\n        vector<int> depth(n, 1);\n        queue<int> q;\n        for (int i = 0; i < n; ++i) {\n            if (indeg[i] == 0) q.push(i);\n        }\n        while (!q.empty()) {\n            int u = q.front();\n            q.pop();\n            int v = favorite[u];\n            depth[v] = max(depth[v], depth[u] + 1);\n            if (--indeg[v] == 0) {\n                q.push(v);\n            }\n        }\n        int maxCycle = 0, twoCycleSum = 0;\n        for (int i = 0; i < n; ++i) {\n            if (indeg[i] == 0) continue;\n            int cyc = 0, cur = i;\n            while (indeg[cur] > 0) {\n                indeg[cur] = 0;\n                ++cyc;\n                cur = favorite[cur];\n            }\n            if (cyc == 2) {\n                twoCycleSum += depth[i] + depth[favorite[i]];\n            } else {\n                maxCycle = max(maxCycle, cyc);\n            }\n        }\n        return max(maxCycle, twoCycleSum);\n    }\n};",
      time_complexity: "O(N) — topological peel plus cycle walk",
      space_complexity: "O(N) — indegree and depth arrays"
    }
  },
  {
    id: 200,
    title: "Number of Islands",
    concept: "Graphs",
    subtopic: "Components",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/number-of-islands/",
    description_summary: "Count the number of connected '1' islands in a 2D binary grid.",
    solution: {
      intuition: "Scan the grid; whenever you hit an unvisited '1', increment island count and sink the entire connected island to '0' via DFS/BFS so it is never counted again.",
      approach: "In-place DFS connected-component sinking in O(R * C).",
      code: "def numIslands(grid):\n    m, n = len(grid), len(grid[0])\n    def sink(r, c):\n        stack = [(r, c)]\n        grid[r][c] = '0'\n        while stack:\n            cr, cc = stack.pop()\n            for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):\n                nr, nc = cr + dr, cc + dc\n                if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == '1':\n                    grid[nr][nc] = '0'\n                    stack.append((nr, nc))\n    islands = 0\n    for r in range(m):\n        for c in range(n):\n            if grid[r][c] == '1':\n                islands += 1\n                sink(r, c)\n    return islands",
      code_cpp: "class Solution {\npublic:\n    int numIslands(vector<vector<char>>& grid) {\n        int m = grid.size(), n = grid[0].size();\n        const int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        auto sink = [&](int r, int c) {\n            vector<pair<int, int>> st = {{r, c}};\n            grid[r][c] = '0';\n            while (!st.empty()) {\n                auto [cr, cc] = st.back();\n                st.pop_back();\n                for (auto& d : dirs) {\n                    int nr = cr + d[0], nc = cc + d[1];\n                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == '1') {\n                        grid[nr][nc] = '0';\n                        st.push_back({nr, nc});\n                    }\n                }\n            }\n        };\n\n        int islands = 0;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (grid[r][c] == '1') {\n                    ++islands;\n                    sink(r, c);\n                }\n            }\n        }\n        return islands;\n    }\n};",
      time_complexity: "O(R * C) — each cell visited at most once",
      space_complexity: "O(R * C) — DFS stack"
    }
  },
  {
    id: 695,
    title: "Max Area of Island",
    concept: "Graphs",
    subtopic: "Components",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/max-area-of-island/",
    description_summary: "Find the maximum area (number of 1s) of any connected island in a 2D binary grid.",
    solution: {
      intuition: "Run DFS whenever you encounter a 1, sinking visited cells to 0 and summing 1 + areas of all 4 neighbors.",
      approach: "DFS component area counting in O(R * C).",
      code: "def maxAreaOfIsland(grid):\n    m, n = len(grid), len(grid[0])\n    def area(r, c):\n        if not (0 <= r < m and 0 <= c < n) or grid[r][c] == 0:\n            return 0\n        grid[r][c] = 0\n        return 1 + area(r+1, c) + area(r-1, c) + area(r, c+1) + area(r, c-1)\n    return max((area(r, c) for r in range(m) for c in range(n)), default=0)",
      code_cpp: "class Solution {\npublic:\n    int maxAreaOfIsland(vector<vector<int>>& grid) {\n        int m = grid.size(), n = grid[0].size();\n        function<int(int, int)> area = [&](int r, int c) -> int {\n            if (r < 0 || r >= m || c < 0 || c >= n || grid[r][c] == 0) {\n                return 0;\n            }\n            grid[r][c] = 0;\n            return 1 + area(r + 1, c) + area(r - 1, c) + area(r, c + 1) + area(r, c - 1);\n        };\n\n        int best = 0;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                best = max(best, area(r, c));\n            }\n        }\n        return best;\n    }\n};",
      time_complexity: "O(R * C) — each cell visited once",
      space_complexity: "O(R * C) — recursion stack"
    }
  },
  {
    id: 547,
    title: "Number of Provinces",
    concept: "Graphs",
    subtopic: "Components",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/number-of-provinces/",
    description_summary: "Count connected components given an n x n adjacency matrix isConnected.",
    solution: {
      intuition: "Iterate cities 0..n-1; each unvisited city starts a new province and marks every reachable city in its component via DFS.",
      approach: "DFS connected-components counter over adjacency matrix.",
      code: "def findCircleNum(isConnected):\n    n = len(isConnected)\n    seen = [False] * n\n    def dfs(u):\n        seen[u] = True\n        for v in range(n):\n            if isConnected[u][v] == 1 and not seen[v]:\n                dfs(v)\n    provinces = 0\n    for i in range(n):\n        if not seen[i]:\n            provinces += 1\n            dfs(i)\n    return provinces",
      code_cpp: "class Solution {\npublic:\n    int findCircleNum(vector<vector<int>>& isConnected) {\n        int n = isConnected.size();\n        vector<bool> seen(n, false);\n        function<void(int)> dfs = [&](int u) {\n            seen[u] = true;\n            for (int v = 0; v < n; ++v) {\n                if (isConnected[u][v] == 1 && !seen[v]) {\n                    dfs(v);\n                }\n            }\n        };\n\n        int provinces = 0;\n        for (int i = 0; i < n; ++i) {\n            if (!seen[i]) {\n                ++provinces;\n                dfs(i);\n            }\n        }\n        return provinces;\n    }\n};",
      time_complexity: "O(N^2) — scans adjacency matrix",
      space_complexity: "O(N) — visited array and stack"
    }
  },
  {
    id: 1971,
    title: "Find if Path Exists in Graph",
    concept: "Graphs",
    subtopic: "Components",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/find-if-path-exists-in-graph/",
    description_summary: "Determine if there is a valid path between source and destination in an undirected graph.",
    solution: {
      intuition: "Build an adjacency list and run BFS/DFS from source, returning True the moment destination is reached.",
      approach: "Adjacency list + iterative BFS/DFS.",
      code: "from collections import deque\n\ndef validPath(n, edges, source, destination):\n    if source == destination:\n        return True\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n    seen = {source}\n    q = deque([source])\n    while q:\n        u = q.popleft()\n        for v in adj[u]:\n            if v == destination:\n                return True\n            if v not in seen:\n                seen.add(v)\n                q.append(v)\n    return False",
      code_cpp: "class Solution {\npublic:\n    bool validPath(int n, vector<vector<int>>& edges, int source, int destination) {\n        if (source == destination) {\n            return true;\n        }\n        vector<vector<int>> adj(n);\n        for (const auto& e : edges) {\n            adj[e[0]].push_back(e[1]);\n            adj[e[1]].push_back(e[0]);\n        }\n        vector<bool> seen(n, false);\n        seen[source] = true;\n        queue<int> q;\n        q.push(source);\n        while (!q.empty()) {\n            int u = q.front();\n            q.pop();\n            for (int v : adj[u]) {\n                if (v == destination) return true;\n                if (!seen[v]) {\n                    seen[v] = true;\n                    q.push(v);\n                }\n            }\n        }\n        return false;\n    }\n};",
      time_complexity: "O(V + E) — graph traversal",
      space_complexity: "O(V + E) — adjacency list and visited set"
    }
  },
  {
    id: 997,
    title: "Find the Town Judge",
    concept: "Graphs",
    subtopic: "Components",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/find-the-town-judge/",
    description_summary: "Find the person trusted by everyone else (n - 1 people) who trusts nobody, or -1.",
    solution: {
      intuition: "Compute net trust score (in_degree - out_degree) for every citizen! The town judge is the unique node whose score equals exactly n - 1.",
      approach: "Single-array net degree counting in O(N + E) time.",
      code: "def findJudge(n, trust):\n    score = [0] * (n + 1)\n    for a, b in trust:\n        score[a] -= 1\n        score[b] += 1\n    for i in range(1, n + 1):\n        if score[i] == n - 1:\n            return i\n    return -1",
      code_cpp: "class Solution {\npublic:\n    int findJudge(int n, vector<vector<int>>& trust) {\n        vector<int> score(n + 1, 0);\n        for (const auto& t : trust) {\n            --score[t[0]];\n            ++score[t[1]];\n        }\n        for (int i = 1; i <= n; ++i) {\n            if (score[i] == n - 1) {\n                return i;\n            }\n        }\n        return -1;\n    }\n};",
      time_complexity: "O(N + E) — linear pass",
      space_complexity: "O(N) — degree array"
    }
  },
  {
    id: 1319,
    title: "Number of Operations to Make Network Connected",
    concept: "Graphs",
    subtopic: "Components",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/number-of-operations-to-make-network-connected/",
    description_summary: "Return the minimum cable reconnections needed to connect all n computers, or -1 if too few cables exist.",
    solution: {
      intuition: "Connecting n computers always needs at least n - 1 cables! If len(connections) >= n - 1, any redundant edges inside components can link all C connected components using exactly (C - 1) moves.",
      approach: "Edge-count feasibility guard + DFS component counter.",
      code: "def makeConnected(n, connections):\n    if len(connections) < n - 1:\n        return -1\n    adj = [[] for _ in range(n)]\n    for u, v in connections:\n        adj[u].append(v)\n        adj[v].append(u)\n    seen = [False] * n\n    comps = 0\n    for i in range(n):\n        if not seen[i]:\n            comps += 1\n            stack = [i]\n            seen[i] = True\n            while stack:\n                u = stack.pop()\n                for v in adj[u]:\n                    if not seen[v]:\n                        seen[v] = True\n                        stack.append(v)\n    return comps - 1",
      code_cpp: "class Solution {\npublic:\n    int makeConnected(int n, vector<vector<int>>& connections) {\n        if ((int)connections.size() < n - 1) {\n            return -1;\n        }\n        vector<vector<int>> adj(n);\n        for (const auto& e : connections) {\n            adj[e[0]].push_back(e[1]);\n            adj[e[1]].push_back(e[0]);\n        }\n        vector<bool> seen(n, false);\n        int comps = 0;\n        for (int i = 0; i < n; ++i) {\n            if (!seen[i]) {\n                ++comps;\n                vector<int> st = {i};\n                seen[i] = true;\n                while (!st.empty()) {\n                    int u = st.back();\n                    st.pop_back();\n                    for (int v : adj[u]) {\n                        if (!seen[v]) {\n                            seen[v] = true;\n                            st.push_back(v);\n                        }\n                    }\n                }\n            }\n        }\n        return comps - 1;\n    }\n};",
      time_complexity: "O(V + E) — linear traversal",
      space_complexity: "O(V + E) — adjacency list"
    }
  },
  {
    id: 827,
    title: "Making A Large Island",
    concept: "Graphs",
    subtopic: "Components",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/making-a-large-island/",
    description_summary: "Change at most one 0 to 1 in an n x n binary grid to maximize the resulting island area.",
    solution: {
      intuition: "Assign every existing island a unique ID >= 2 and record `area[id]`. Then test every 0 cell: flipping it bridges all DISTINCT adjacent island IDs, yielding area 1 + sum(area[id] for id in neighbor_ids)!",
      approach: "Component ID labeling + 4-neighbor set bridging in O(N^2).",
      code: "def largestIsland(grid):\n    n = len(grid)\n    areas = {0: 0}\n    cid = 2\n    def paint(r, c, color):\n        stack = [(r, c)]\n        grid[r][c] = color\n        sz = 0\n        while stack:\n            cr, cc = stack.pop()\n            sz += 1\n            for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):\n                nr, nc = cr + dr, cc + dc\n                if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 1:\n                    grid[nr][nc] = color\n                    stack.append((nr, nc))\n        return sz\n\n    for r in range(n):\n        for c in range(n):\n            if grid[r][c] == 1:\n                areas[cid] = paint(r, c, cid)\n                cid += 1\n\n    best = max(areas.values())\n    for r in range(n):\n        for c in range(n):\n            if grid[r][c] == 0:\n                nbrs = set()\n                for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):\n                    nr, nc = r + dr, c + dc\n                    if 0 <= nr < n and 0 <= nc < n:\n                        nbrs.add(grid[nr][nc])\n                best = max(best, 1 + sum(areas[i] for i in nbrs))\n    return best",
      code_cpp: "class Solution {\npublic:\n    int largestIsland(vector<vector<int>>& grid) {\n        int n = grid.size();\n        unordered_map<int, int> areas;\n        areas[0] = 0;\n        int cid = 2;\n        const int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n\n        auto paint = [&](int r, int c, int color) {\n            vector<pair<int, int>> st = {{r, c}};\n            grid[r][c] = color;\n            int sz = 0;\n            while (!st.empty()) {\n                auto [cr, cc] = st.back();\n                st.pop_back();\n                ++sz;\n                for (auto& d : dirs) {\n                    int nr = cr + d[0], nc = cc + d[1];\n                    if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 1) {\n                        grid[nr][nc] = color;\n                        st.push_back({nr, nc});\n                    }\n                }\n            }\n            return sz;\n        };\n\n        int best = 0;\n        for (int r = 0; r < n; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (grid[r][c] == 1) {\n                    int sz = paint(r, c, cid);\n                    areas[cid++] = sz;\n                    best = max(best, sz);\n                }\n            }\n        }\n\n        for (int r = 0; r < n; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (grid[r][c] == 0) {\n                    unordered_set<int> nbrs;\n                    for (auto& d : dirs) {\n                        int nr = r + d[0], nc = c + d[1];\n                        if (nr >= 0 && nr < n && nc >= 0 && nc < n) {\n                            nbrs.insert(grid[nr][nc]);\n                        }\n                    }\n                    int total = 1;\n                    for (int id : nbrs) {\n                        total += areas[id];\n                    }\n                    best = max(best, total);\n                }\n            }\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N^2) — two grid passes",
      space_complexity: "O(N^2) — area map and DFS stack"
    }
  },
  {
    id: 1466,
    title: "Reorder Routes to Make All Paths Lead to the City Zero",
    concept: "Graphs",
    subtopic: "Components",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/",
    description_summary: "Given a tree of n cities with directed roads, count the minimum road reversals needed so every city can reach city 0.",
    solution: {
      intuition: "Build an undirected graph storing `(neighbor, cost)` where traveling along an original edge `u -> v` away from 0 costs 1 (needs reversal), while traveling against `v -> u` costs 0. Sum costs via DFS from node 0!",
      approach: "Signed-direction tree DFS from root 0 in O(N).",
      code: "def minReorder(n, connections):\n    adj = [[] for _ in range(n)]\n    for u, v in connections:\n        adj[u].append((v, 1))\n        adj[v].append((u, 0))\n    seen = [False] * n\n    seen[0] = True\n    stack = [0]\n    flips = 0\n    while stack:\n        u = stack.pop()\n        for v, cost in adj[u]:\n            if not seen[v]:\n                seen[v] = True\n                flips += cost\n                stack.append(v)\n    return flips",
      code_cpp: "class Solution {\npublic:\n    int minReorder(int n, vector<vector<int>>& connections) {\n        vector<vector<pair<int, int>>> adj(n);\n        for (const auto& e : connections) {\n            adj[e[0]].push_back({e[1], 1});\n            adj[e[1]].push_back({e[0], 0});\n        }\n        vector<bool> seen(n, false);\n        seen[0] = true;\n        vector<int> st = {0};\n        int flips = 0;\n        while (!st.empty()) {\n            int u = st.back();\n            st.pop_back();\n            for (auto [v, cost] : adj[u]) {\n                if (!seen[v]) {\n                    seen[v] = true;\n                    flips += cost;\n                    st.push_back(v);\n                }\n            }\n        }\n        return flips;\n    }\n};",
      time_complexity: "O(N) — single tree traversal",
      space_complexity: "O(N) — adjacency list and visited array"
    }
  }
);
