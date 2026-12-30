window.DSA_PROBLEMS.push(
  {
    id: 1046,
    title: "Last Stone Weight",
    concept: "Heaps",
    subtopic: "Priority queues",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/last-stone-weight/",
    description_summary: "Repeatedly smash the two heaviest stones together (leaving |y - x| if unequal) and return the final stone weight or 0.",
    solution: {
      intuition: "Negate weights to turn Python's min-heap into a max-heap. Repeatedly pop the two heaviest stones; if they differ, push -(y - x) back in.",
      approach: "Max-heap simulation in O(N log N).",
      code: "import heapq\n\ndef lastStoneWeight(stones):\n    heap = [-s for s in stones]\n    heapq.heapify(heap)\n    while len(heap) > 1:\n        y = -heapq.heappop(heap)\n        x = -heapq.heappop(heap)\n        if y != x:\n            heapq.heappush(heap, -(y - x))\n    return -heap[0] if heap else 0",
      code_cpp: "class Solution {\npublic:\n    int lastStoneWeight(vector<int>& stones) {\n        priority_queue<int> pq(stones.begin(), stones.end());\n        while (pq.size() > 1) {\n            int y = pq.top(); pq.pop();\n            int x = pq.top(); pq.pop();\n            if (y != x) pq.push(y - x);\n        }\n        return pq.empty() ? 0 : pq.top();\n    }\n};",
      time_complexity: "O(N log N) — heapify O(N) plus up to N pops",
      space_complexity: "O(N) — heap"
    }
  },
  {
    id: 621,
    title: "Task Scheduler",
    concept: "Heaps",
    subtopic: "Priority queues",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/task-scheduler/",
    description_summary: "Return the minimum CPU intervals required to finish all tasks given cooldown n between identical tasks.",
    solution: {
      intuition: "Always schedule the available task with the HIGHEST remaining count so it finishes early instead of causing trailing idles. Use a max-heap for ready tasks and a FIFO cooldown queue holding (remaining, ready_time).",
      approach: "Max-heap + cooldown queue simulates exact execution (or O(N) math formula).",
      code: "import heapq\nfrom collections import Counter, deque\n\ndef leastInterval(tasks, n):\n    heap = [-cnt for cnt in Counter(tasks).values()]\n    heapq.heapify(heap)\n    q = deque()  # (neg_cnt, available_time)\n    t = 0\n    while heap or q:\n        t += 1\n        if heap:\n            cnt = heapq.heappop(heap) + 1\n            if cnt < 0:\n                q.append((cnt, t + n))\n        if q and q[0][1] == t:\n            heapq.heappush(heap, q.popleft()[0])\n    return t",
      code_cpp: "class Solution {\npublic:\n    int leastInterval(vector<char>& tasks, int n) {\n        int counts[26] = {};\n        for (char ch : tasks) ++counts[ch - 'A'];\n        priority_queue<int> pq;\n        for (int c : counts) {\n            if (c > 0) pq.push(c);\n        }\n        queue<pair<int, int>> q;\n        int t = 0;\n        while (!pq.empty() || !q.empty()) {\n            ++t;\n            if (!pq.empty()) {\n                int cnt = pq.top() - 1;\n                pq.pop();\n                if (cnt > 0) q.push({cnt, t + n});\n            }\n            if (!q.empty() && q.front().second == t) {\n                pq.push(q.front().first);\n                q.pop();\n            }\n        }\n        return t;\n    }\n};",
      time_complexity: "O(T) — bounded alphabet of 26 task types",
      space_complexity: "O(1) — at most 26 items in heap and queue"
    }
  },
  {
    id: 355,
    title: "Design Twitter",
    concept: "Heaps",
    subtopic: "Priority queues",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/design-twitter/",
    description_summary: "Implement postTweet, getNewsFeed (10 most recent tweets from self and followees), follow, and unfollow.",
    solution: {
      intuition: "Each user's tweets are naturally sorted chronologically in an append-only list. getNewsFeed is just Merge K Sorted Lists (LC 23) using a max-heap of each followee's latest tweet, extracting only the top 10!",
      approach: "Adjacency set for follows + K-way max-heap merge over recent tweets.",
      code: "import heapq\nfrom collections import defaultdict\n\nclass Twitter:\n    def __init__(self):\n        self.time = 0\n        self.tweets = defaultdict(list)\n        self.follows = defaultdict(set)\n\n    def postTweet(self, userId: int, tweetId: int) -> None:\n        self.time += 1\n        self.tweets[userId].append((self.time, tweetId))\n\n    def getNewsFeed(self, userId: int):\n        heap = []\n        for u in self.follows[userId] | {userId}:\n            if self.tweets[u]:\n                idx = len(self.tweets[u]) - 1\n                ts, tid = self.tweets[u][idx]\n                heapq.heappush(heap, (-ts, tid, u, idx))\n        feed = []\n        while heap and len(feed) < 10:\n            _, tid, u, idx = heapq.heappop(heap)\n            feed.append(tid)\n            if idx > 0:\n                ts, ntid = self.tweets[u][idx - 1]\n                heapq.heappush(heap, (-ts, ntid, u, idx - 1))\n        return feed\n\n    def follow(self, followerId: int, followeeId: int) -> None:\n        if followerId != followeeId:\n            self.follows[followerId].add(followeeId)\n\n    def unfollow(self, followerId: int, followeeId: int) -> None:\n        self.follows[followerId].discard(followeeId)",
      code_cpp: "class Twitter {\n    int time = 0;\n    unordered_map<int, vector<pair<int, int>>> tweets;\n    unordered_map<int, unordered_set<int>> follows;\npublic:\n    Twitter() {}\n\n    void postTweet(int userId, int tweetId) {\n        tweets[userId].emplace_back(++time, tweetId);\n    }\n\n    vector<int> getNewsFeed(int userId) {\n        priority_queue<tuple<int, int, int, int>> pq;\n        auto pushLatest = [&](int u) {\n            const auto& tw = tweets[u];\n            if (!tw.empty()) {\n                int idx = (int)tw.size() - 1;\n                pq.emplace(tw[idx].first, tw[idx].second, u, idx);\n            }\n        };\n        pushLatest(userId);\n        for (int f : follows[userId]) {\n            if (f != userId) pushLatest(f);\n        }\n        vector<int> feed;\n        while (!pq.empty() && feed.size() < 10) {\n            auto [ts, tid, u, idx] = pq.top();\n            pq.pop();\n            feed.push_back(tid);\n            if (idx > 0) {\n                const auto& tw = tweets[u];\n                pq.emplace(tw[idx - 1].first, tw[idx - 1].second, u, idx - 1);\n            }\n        }\n        return feed;\n    }\n\n    void follow(int followerId, int followeeId) {\n        if (followerId != followeeId) follows[followerId].insert(followeeId);\n    }\n\n    void unfollow(int followerId, int followeeId) {\n        follows[followerId].erase(followeeId);\n    }\n};",
      time_complexity: "O(1) post/follow, O(F + 10 log F) getNewsFeed",
      space_complexity: "O(U + T) — users, follow edges, tweets"
    }
  },
  {
    id: 767,
    title: "Reorganize String",
    concept: "Heaps",
    subtopic: "Priority queues",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/reorganize-string/",
    description_summary: "Rearrange characters of s so no two adjacent characters are the same, or return empty string if impossible.",
    solution: {
      intuition: "Greedily pick the most frequent character that is NOT the one you just placed! Hold the just-placed (count, char) on ice for one turn while popping the next top frequency from the max-heap.",
      approach: "Max-heap with 1-step holdback variable.",
      code: "import heapq\nfrom collections import Counter\n\ndef reorganizeString(s):\n    counts = Counter(s)\n    if max(counts.values()) > (len(s) + 1) // 2:\n        return \"\"\n    heap = [(-cnt, ch) for ch, cnt in counts.items()]\n    heapq.heapify(heap)\n    res = []\n    prev = None\n    while heap or prev:\n        if not heap:\n            return \"\"\n        cnt, ch = heapq.heappop(heap)\n        res.append(ch)\n        if prev:\n            heapq.heappush(heap, prev)\n            prev = None\n        if cnt + 1 < 0:\n            prev = (cnt + 1, ch)\n    return ''.join(res)",
      code_cpp: "class Solution {\npublic:\n    string reorganizeString(string s) {\n        int counts[26] = {};\n        int maxCnt = 0;\n        for (char ch : s) maxCnt = max(maxCnt, ++counts[ch - 'a']);\n        if (maxCnt > ((int)s.size() + 1) / 2) return \"\";\n        priority_queue<pair<int, char>> pq;\n        for (int i = 0; i < 26; ++i) {\n            if (counts[i] > 0) pq.emplace(counts[i], 'a' + i);\n        }\n        string res;\n        pair<int, char> prev = {0, 0};\n        while (!pq.empty() || prev.first > 0) {\n            if (pq.empty()) return \"\";\n            auto [cnt, ch] = pq.top();\n            pq.pop();\n            res.push_back(ch);\n            if (prev.first > 0) {\n                pq.push(prev);\n                prev = {0, 0};\n            }\n            if (cnt - 1 > 0) prev = {cnt - 1, ch};\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N log A) — A <= 26 so O(N)",
      space_complexity: "O(A) — heap and counts (excluding output)"
    }
  },
  {
    id: 1405,
    title: "Longest Happy String",
    concept: "Heaps",
    subtopic: "Priority queues",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/longest-happy-string/",
    description_summary: "Construct the longest string using at most a 'a's, b 'b's, and c 'c's with no 'aaa', 'bbb', or 'ccc' substrings.",
    solution: {
      intuition: "Always pick the letter with the largest remaining budget, UNLESS the last two characters already match it—in which case take the second-most-abundant letter for one step to break the streak.",
      approach: "Max-heap of remaining counts (-cnt, ch) checking the last two output chars.",
      code: "import heapq\n\ndef longestDiverseString(a, b, c):\n    heap = [(-cnt, ch) for cnt, ch in ((a, 'a'), (b, 'b'), (c, 'c')) if cnt > 0]\n    heapq.heapify(heap)\n    res = []\n    while heap:\n        cnt1, ch1 = heapq.heappop(heap)\n        if len(res) >= 2 and res[-1] == res[-2] == ch1:\n            if not heap:\n                break\n            cnt2, ch2 = heapq.heappop(heap)\n            res.append(ch2)\n            if cnt2 + 1 < 0:\n                heapq.heappush(heap, (cnt2 + 1, ch2))\n            heapq.heappush(heap, (cnt1, ch1))\n        else:\n            res.append(ch1)\n            if cnt1 + 1 < 0:\n                heapq.heappush(heap, (cnt1 + 1, ch1))\n    return ''.join(res)",
      code_cpp: "class Solution {\npublic:\n    string longestDiverseString(int a, int b, int c) {\n        priority_queue<pair<int, char>> pq;\n        if (a > 0) pq.emplace(a, 'a');\n        if (b > 0) pq.emplace(b, 'b');\n        if (c > 0) pq.emplace(c, 'c');\n        string res;\n        while (!pq.empty()) {\n            auto [cnt1, ch1] = pq.top();\n            pq.pop();\n            int n = res.size();\n            if (n >= 2 && res[n - 1] == ch1 && res[n - 2] == ch1) {\n                if (pq.empty()) break;\n                auto [cnt2, ch2] = pq.top();\n                pq.pop();\n                res.push_back(ch2);\n                if (cnt2 - 1 > 0) pq.emplace(cnt2 - 1, ch2);\n                pq.emplace(cnt1, ch1);\n            } else {\n                res.push_back(ch1);\n                if (cnt1 - 1 > 0) pq.emplace(cnt1 - 1, ch1);\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(a + b + c) — 3-letter heap ops are O(1)",
      space_complexity: "O(a + b + c) — output list"
    }
  },
  {
    id: 1834,
    title: "Single-Threaded CPU",
    concept: "Heaps",
    subtopic: "Priority queues",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/single-threaded-cpu/",
    description_summary: "Schedule tasks with (enqueueTime, processingTime) on a single CPU that always picks the shortest available task (breaking ties by index).",
    solution: {
      intuition: "Sort tasks by enqueueTime. Advance clock `t`, pushing every task with enqueueTime <= t into a min-heap ordered by (processingTime, index). If the heap is empty, fast-forward `t` directly to the next task's enqueueTime!",
      approach: "Sorted event pointer + min-heap of ready tasks.",
      code: "import heapq\n\ndef getOrder(tasks):\n    indexed = sorted((enq, proc, i) for i, (enq, proc) in enumerate(tasks))\n    heap = []\n    res = []\n    t = i = 0\n    n = len(indexed)\n    while i < n or heap:\n        if not heap and t < indexed[i][0]:\n            t = indexed[i][0]\n        while i < n and indexed[i][0] <= t:\n            heapq.heappush(heap, (indexed[i][1], indexed[i][2]))\n            i += 1\n        proc, idx = heapq.heappop(heap)\n        t += proc\n        res.append(idx)\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> getOrder(vector<vector<int>>& tasks) {\n        int n = tasks.size();\n        vector<array<int, 3>> indexed(n);\n        for (int i = 0; i < n; ++i) indexed[i] = {tasks[i][0], tasks[i][1], i};\n        sort(indexed.begin(), indexed.end());\n        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;\n        vector<int> res;\n        res.reserve(n);\n        long long t = 0;\n        int i = 0;\n        while (i < n || !pq.empty()) {\n            if (pq.empty() && t < indexed[i][0]) t = indexed[i][0];\n            while (i < n && indexed[i][0] <= t) {\n                pq.emplace(indexed[i][1], indexed[i][2]);\n                ++i;\n            }\n            auto [proc, idx] = pq.top();\n            pq.pop();\n            t += proc;\n            res.push_back(idx);\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N log N) — sort plus heap push/pop per task",
      space_complexity: "O(N) — sorted tasks and heap"
    }
  },
  {
    id: 1882,
    title: "Process Tasks Using Servers",
    concept: "Heaps",
    subtopic: "Priority queues",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/process-tasks-using-servers/",
    description_summary: "Assign incoming tasks to the lightest available server (tie-break by smallest index) and return which server handles each task.",
    solution: {
      intuition: "Maintain two min-heaps: `free` ordered by (weight, index), and `busy` ordered by (free_time, weight, index). Before processing task j, move all servers with free_time <= cur_time from `busy` back to `free`; if `free` is empty, advance cur_time to busy[0].free_time.",
      approach: "Dual priority queues (free servers + busy servers).",
      code: "import heapq\n\ndef assignTasks(servers, tasks):\n    free = [(w, i) for i, w in enumerate(servers)]\n    heapq.heapify(free)\n    busy = []  # (free_time, weight, idx)\n    res = []\n    t = 0\n    for j, dur in enumerate(tasks):\n        t = max(t, j)\n        if not free:\n            t = max(t, busy[0][0])\n        while busy and busy[0][0] <= t:\n            _, w, idx = heapq.heappop(busy)\n            heapq.heappush(free, (w, idx))\n        w, idx = heapq.heappop(free)\n        res.append(idx)\n        heapq.heappush(busy, (t + dur, w, idx))\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<int> assignTasks(vector<int>& servers, vector<int>& tasks) {\n        using FreeNode = pair<int, int>;\n        using BusyNode = tuple<long long, int, int>;\n        priority_queue<FreeNode, vector<FreeNode>, greater<>> freePq;\n        for (int i = 0; i < (int)servers.size(); ++i) freePq.emplace(servers[i], i);\n        priority_queue<BusyNode, vector<BusyNode>, greater<>> busyPq;\n        vector<int> res;\n        res.reserve(tasks.size());\n        long long t = 0;\n        for (int j = 0; j < (int)tasks.size(); ++j) {\n            t = max(t, (long long)j);\n            if (freePq.empty()) t = max(t, get<0>(busyPq.top()));\n            while (!busyPq.empty() && get<0>(busyPq.top()) <= t) {\n                auto [_, w, idx] = busyPq.top();\n                busyPq.pop();\n                freePq.emplace(w, idx);\n            }\n            auto [w, idx] = freePq.top();\n            freePq.pop();\n            res.push_back(idx);\n            busyPq.emplace(t + tasks[j], w, idx);\n        }\n        return res;\n    }\n};",
      time_complexity: "O((M + N) log N) — M tasks, N servers",
      space_complexity: "O(N + M) — heaps and output"
    }
  },
  {
    id: 2402,
    title: "Meeting Rooms III",
    concept: "Heaps",
    subtopic: "Priority queues",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/meeting-rooms-iii/",
    description_summary: "Schedule sorted meetings into n rooms (delaying if all busy, always choosing lowest available room number) and return the room hosting the most meetings.",
    solution: {
      intuition: "Sort meetings by start time. Keep `free` min-heap of room IDs and `busy` min-heap of (end_time, room_id). Pop all rooms finished by start; if none free, pop the earliest-ending room and shift the meeting by (end_time - start)!",
      approach: "Two min-heaps (free room indices, busy end times) track exact room counts.",
      code: "import heapq\n\ndef mostBooked(n, meetings):\n    meetings.sort()\n    free = list(range(n))\n    heapq.heapify(free)\n    busy = []\n    counts = [0] * n\n    for s, e in meetings:\n        while busy and busy[0][0] <= s:\n            _, room = heapq.heappop(busy)\n            heapq.heappush(free, room)\n        if free:\n            room = heapq.heappop(free)\n            heapq.heappush(busy, (e, room))\n        else:\n            end_t, room = heapq.heappop(busy)\n            heapq.heappush(busy, (end_t + (e - s), room))\n        counts[room] += 1\n    return max(range(n), key=lambda r: counts[r])",
      code_cpp: "class Solution {\npublic:\n    int mostBooked(int n, vector<vector<int>>& meetings) {\n        sort(meetings.begin(), meetings.end());\n        priority_queue<int, vector<int>, greater<>> freeRooms;\n        for (int i = 0; i < n; ++i) freeRooms.push(i);\n        priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> busy;\n        vector<int> counts(n, 0);\n        for (const auto& m : meetings) {\n            long long s = m[0], e = m[1];\n            while (!busy.empty() && busy.top().first <= s) {\n                freeRooms.push(busy.top().second);\n                busy.pop();\n            }\n            int room;\n            if (!freeRooms.empty()) {\n                room = freeRooms.top();\n                freeRooms.pop();\n                busy.emplace(e, room);\n            } else {\n                auto [endT, r] = busy.top();\n                busy.pop();\n                room = r;\n                busy.emplace(endT + (e - s), room);\n            }\n            ++counts[room];\n        }\n        return max_element(counts.begin(), counts.end()) - counts.begin();\n    }\n};",
      time_complexity: "O(M log M + M log N) — M meetings, N rooms",
      space_complexity: "O(N) — heaps and room counts"
    }
  },
  {
    id: 1642,
    title: "Furthest Building You Can Reach",
    concept: "Heaps",
    subtopic: "Priority queues",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/furthest-building-you-can-reach/",
    description_summary: "Climb buildings using bricks and ladders; return the furthest building index reachable.",
    solution: {
      intuition: "Ladders should always cover the BIGGEST upward jumps! Optimistically spend ladders on the first `ladders` positive climbs in a min-heap; once the heap exceeds `ladders`, pay bricks for the SMALLEST climb popped from the heap.",
      approach: "Min-heap of size `ladders` reserves ladders for largest climbs in O(N log L).",
      code: "import heapq\n\ndef furthestBuilding(heights, bricks, ladders):\n    heap = []\n    for i in range(len(heights) - 1):\n        diff = heights[i + 1] - heights[i]\n        if diff <= 0:\n            continue\n        heapq.heappush(heap, diff)\n        if len(heap) > ladders:\n            bricks -= heapq.heappop(heap)\n            if bricks < 0:\n                return i\n    return len(heights) - 1",
      code_cpp: "class Solution {\npublic:\n    int furthestBuilding(vector<int>& heights, int bricks, int ladders) {\n        priority_queue<int, vector<int>, greater<>> pq;\n        for (int i = 0; i + 1 < (int)heights.size(); ++i) {\n            int diff = heights[i + 1] - heights[i];\n            if (diff <= 0) continue;\n            pq.push(diff);\n            if ((int)pq.size() > ladders) {\n                bricks -= pq.top();\n                pq.pop();\n                if (bricks < 0) return i;\n            }\n        }\n        return (int)heights.size() - 1;\n    }\n};",
      time_complexity: "O(N log L) — L is number of ladders",
      space_complexity: "O(L) — min-heap"
    }
  },
  {
    id: 871,
    title: "Minimum Number of Refueling Stops",
    concept: "Heaps",
    subtopic: "Priority queues",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/minimum-number-of-refueling-stops/",
    description_summary: "Return the minimum number of gas stops needed to reach target miles given initial fuel and station [position, fuel] pairs.",
    solution: {
      intuition: "Drive as far as current fuel reaches, dropping every passed gas station's fuel capacity into a max-heap. Whenever you run dry before the next station (or target), retroactively refuel from the BIGGEST station you already passed!",
      approach: "Greedy max-heap of passed fuel capacities runs in O(N log N) time.",
      code: "import heapq\n\ndef minRefuelStops(target, startFuel, stations):\n    heap = []\n    fuel = startFuel\n    stops = i = 0\n    while fuel < target:\n        while i < len(stations) and stations[i][0] <= fuel:\n            heapq.heappush(heap, -stations[i][1])\n            i += 1\n        if not heap:\n            return -1\n        fuel += -heapq.heappop(heap)\n        stops += 1\n    return stops",
      code_cpp: "class Solution {\npublic:\n    int minRefuelStops(int target, int startFuel, vector<vector<int>>& stations) {\n        priority_queue<int> pq;\n        long long fuel = startFuel;\n        int stops = 0, i = 0, n = stations.size();\n        while (fuel < target) {\n            while (i < n && stations[i][0] <= fuel) {\n                pq.push(stations[i][1]);\n                ++i;\n            }\n            if (pq.empty()) return -1;\n            fuel += pq.top();\n            pq.pop();\n            ++stops;\n        }\n        return stops;\n    }\n};",
      time_complexity: "O(N log N) — each station pushed/popped at most once",
      space_complexity: "O(N) — max-heap"
    }
  },
  {
    id: 703,
    title: "Kth Largest Element in a Stream",
    concept: "Heaps",
    subtopic: "K largest/smallest",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/kth-largest-element-in-a-stream/",
    description_summary: "Design a class that tracks a stream of integers and returns the kth largest element after each insertion.",
    solution: {
      intuition: "Keep ONLY the top k largest elements inside a min-heap of size k! Because the heap only holds the k biggest numbers, its smallest member (heap[0]) is automatically the kth largest overall.",
      approach: "Size-k min-heap supports O(log k) stream updates and O(1) rank peek.",
      code: "import heapq\n\nclass KthLargest:\n    def __init__(self, k: int, nums):\n        self.k = k\n        self.heap = nums[:]\n        heapq.heapify(self.heap)\n        while len(self.heap) > k:\n            heapq.heappop(self.heap)\n\n    def add(self, val: int) -> int:\n        heapq.heappush(self.heap, val)\n        if len(self.heap) > self.k:\n            heapq.heappop(self.heap)\n        return self.heap[0]",
      code_cpp: "class KthLargest {\n    int k;\n    priority_queue<int, vector<int>, greater<>> pq;\npublic:\n    KthLargest(int k, vector<int>& nums) : k(k), pq(nums.begin(), nums.end()) {\n        while ((int)pq.size() > k) pq.pop();\n    }\n\n    int add(int val) {\n        pq.push(val);\n        if ((int)pq.size() > k) pq.pop();\n        return pq.top();\n    }\n};",
      time_complexity: "O(N log N) init, O(log k) per add",
      space_complexity: "O(k) — bounded min-heap"
    }
  },
  {
    id: 373,
    title: "Find K Pairs with Smallest Sums",
    concept: "Heaps",
    subtopic: "K largest/smallest",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/",
    description_summary: "Given two sorted arrays nums1 and nums2, return the k pairs (u, v) with the smallest sums.",
    solution: {
      intuition: "Seed a min-heap with pairs (nums1[i], nums2[0]) for i in 0..min(k, len(nums1)). Every time you pop (nums1[i], nums2[j]), only push its immediate successor (nums1[i], nums2[j + 1])—just like Merge K Sorted Lists!",
      approach: "K-way min-heap expansion generates top k pairs in O(k log k) time.",
      code: "import heapq\n\ndef kSmallestPairs(nums1, nums2, k):\n    heap = []\n    for i in range(min(k, len(nums1))):\n        heapq.heappush(heap, (nums1[i] + nums2[0], i, 0))\n    res = []\n    while heap and len(res) < k:\n        _, i, j = heapq.heappop(heap)\n        res.append([nums1[i], nums2[j]])\n        if j + 1 < len(nums2):\n            heapq.heappush(heap, (nums1[i] + nums2[j + 1], i, j + 1))\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<vector<int>> kSmallestPairs(vector<int>& nums1, vector<int>& nums2, int k) {\n        using Node = tuple<int, int, int>;\n        priority_queue<Node, vector<Node>, greater<>> pq;\n        int limit = min(k, (int)nums1.size());\n        for (int i = 0; i < limit; ++i) {\n            pq.emplace(nums1[i] + nums2[0], i, 0);\n        }\n        vector<vector<int>> res;\n        while (!pq.empty() && (int)res.size() < k) {\n            auto [_, i, j] = pq.top();\n            pq.pop();\n            res.push_back({nums1[i], nums2[j]});\n            if (j + 1 < (int)nums2.size()) {\n                pq.emplace(nums1[i] + nums2[j + 1], i, j + 1);\n            }\n        }\n        return res;\n    }\n};",
      time_complexity: "O(k log(min(k, N1))) — pops and pushes up to k pairs",
      space_complexity: "O(min(k, N1)) — min-heap"
    }
  },
  {
    id: 658,
    title: "Find K Closest Elements",
    concept: "Heaps",
    subtopic: "K largest/smallest",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/find-k-closest-elements/",
    description_summary: "Find the k closest integers to x in a sorted array, returned in ascending order.",
    solution: {
      intuition: "Since the array is already sorted, the k closest elements form a contiguous window of size k! Binary search the window's left edge in [0, N - k] comparing distance at mid vs mid + k.",
      approach: "Max-heap takes O(N log k); binary searching the k-window start runs in O(log(N - k) + k).",
      code: "def findClosestElements(arr, k, x):\n    lo, hi = 0, len(arr) - k\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if x - arr[mid] > arr[mid + k] - x:\n            lo = mid + 1\n        else:\n            hi = mid\n    return arr[lo:lo + k]",
      code_cpp: "class Solution {\npublic:\n    vector<int> findClosestElements(vector<int>& arr, int k, int x) {\n        int lo = 0, hi = (int)arr.size() - k;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (x - arr[mid] > arr[mid + k] - x) lo = mid + 1;\n            else hi = mid;\n        }\n        return vector<int>(arr.begin() + lo, arr.begin() + lo + k);\n    }\n};",
      time_complexity: "O(log(N - k) + k) — binary search plus slice",
      space_complexity: "O(1) — excluding output slice"
    }
  },
  {
    id: 692,
    title: "Top K Frequent Words",
    concept: "Heaps",
    subtopic: "K largest/smallest",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/top-k-frequent-words/",
    description_summary: "Return the k most frequent words sorted by highest frequency first, breaking ties lexicographically.",
    solution: {
      intuition: "Push (-freq, word) into a min-heap so highest frequencies come first and earlier alphabetical words break ties cleanly on pop (or use a size-k min-heap with custom reversed comparator).",
      approach: "Counter + heapify (-freq, word) in O(N + k log N).",
      code: "import heapq\nfrom collections import Counter\n\ndef topKFrequent(words, k):\n    counts = Counter(words)\n    heap = [(-freq, w) for w, freq in counts.items()]\n    heapq.heapify(heap)\n    return [heapq.heappop(heap)[1] for _ in range(k)]",
      code_cpp: "class Solution {\npublic:\n    vector<string> topKFrequent(vector<string>& words, int k) {\n        unordered_map<string, int> counts;\n        for (const string& w : words) ++counts[w];\n        using Item = pair<int, string>;\n        auto cmp = [](const Item& a, const Item& b) {\n            return a.first != b.first ? a.first < b.first : a.second > b.second;\n        };\n        vector<Item> items;\n        items.reserve(counts.size());\n        for (const auto& [w, f] : counts) items.emplace_back(f, w);\n        priority_queue<Item, vector<Item>, decltype(cmp)> pq(cmp, move(items));\n        vector<string> res;\n        res.reserve(k);\n        for (int i = 0; i < k; ++i) {\n            res.push_back(pq.top().second);\n            pq.pop();\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N + k log N) — linear heapify plus k pops",
      space_complexity: "O(N) — frequency map and heap"
    }
  },
  {
    id: 1337,
    title: "The K Weakest Rows in a Matrix",
    concept: "Heaps",
    subtopic: "K largest/smallest",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/",
    description_summary: "Return the indices of the k weakest rows in a binary matrix (rows sorted with 1s before 0s), ordered weakest to strongest.",
    solution: {
      intuition: "Because 1s come before 0s in each row, binary search finds each row's soldier count in O(log C). Maintain a size-k max-heap of (-soldiers, -row_idx) so the strongest candidate is evicted whenever size > k.",
      approach: "Binary search row counts + size-k max-heap in O(R * (log C + log k)).",
      code: "import heapq\n\ndef kWeakestRows(mat, k):\n    def count_ones(row):\n        lo, hi = 0, len(row)\n        while lo < hi:\n            mid = (lo + hi) // 2\n            if row[mid] == 1:\n                lo = mid + 1\n            else:\n                hi = mid\n        return lo\n\n    heap = []\n    for r, row in enumerate(mat):\n        heapq.heappush(heap, (-count_ones(row), -r))\n        if len(heap) > k:\n            heapq.heappop(heap)\n    res = []\n    while heap:\n        res.append(-heapq.heappop(heap)[1])\n    return res[::-1]",
      code_cpp: "class Solution {\npublic:\n    vector<int> kWeakestRows(vector<vector<int>>& mat, int k) {\n        auto countOnes = [](const vector<int>& row) {\n            int lo = 0, hi = row.size();\n            while (lo < hi) {\n                int mid = lo + (hi - lo) / 2;\n                if (row[mid] == 1) lo = mid + 1;\n                else hi = mid;\n            }\n            return lo;\n        };\n        priority_queue<pair<int, int>> pq;\n        for (int r = 0; r < (int)mat.size(); ++r) {\n            pq.emplace(countOnes(mat[r]), r);\n            if ((int)pq.size() > k) pq.pop();\n        }\n        vector<int> res;\n        while (!pq.empty()) {\n            res.push_back(pq.top().second);\n            pq.pop();\n        }\n        reverse(res.begin(), res.end());\n        return res;\n    }\n};",
      time_complexity: "O(R log C + R log k) — binary search + bounded heap",
      space_complexity: "O(k) — heap"
    }
  },
  {
    id: 632,
    title: "Smallest Range Covering Elements from K Lists",
    concept: "Heaps",
    subtopic: "K largest/smallest",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/",
    description_summary: "Find the smallest closed interval [a, b] that includes at least one number from each of the k sorted lists.",
    solution: {
      intuition: "Keep one active element from EVERY one of the k lists inside a min-heap while tracking `cur_max`. The current valid range is [heap[0].val, cur_max]. To shrink it, pop the minimum element and push the next item from its list until any list runs out!",
      approach: "K-way min-heap tracking current max achieves O(N log k).",
      code: "import heapq\n\ndef smallestRange(nums):\n    heap = []\n    cur_max = float('-inf')\n    for r, lst in enumerate(nums):\n        heapq.heappush(heap, (lst[0], r, 0))\n        cur_max = max(cur_max, lst[0])\n    best_l, best_r = heap[0][0], cur_max\n    while True:\n        cur_min, r, c = heapq.heappop(heap)\n        if cur_max - cur_min < best_r - best_l:\n            best_l, best_r = cur_min, cur_max\n        if c + 1 == len(nums[r]):\n            break\n        nxt = nums[r][c + 1]\n        cur_max = max(cur_max, nxt)\n        heapq.heappush(heap, (nxt, r, c + 1))\n    return [best_l, best_r]",
      code_cpp: "class Solution {\npublic:\n    vector<int> smallestRange(vector<vector<int>>& nums) {\n        using Node = tuple<int, int, int>;\n        priority_queue<Node, vector<Node>, greater<>> pq;\n        int curMax = INT_MIN;\n        for (int r = 0; r < (int)nums.size(); ++r) {\n            pq.emplace(nums[r][0], r, 0);\n            curMax = max(curMax, nums[r][0]);\n        }\n        int bestL = get<0>(pq.top()), bestR = curMax;\n        while (true) {\n            auto [curMin, r, c] = pq.top();\n            pq.pop();\n            if (curMax - curMin < bestR - bestL) {\n                bestL = curMin;\n                bestR = curMax;\n            }\n            if (c + 1 == (int)nums[r].size()) break;\n            int nxt = nums[r][c + 1];\n            curMax = max(curMax, nxt);\n            pq.emplace(nxt, r, c + 1);\n        }\n        return {bestL, bestR};\n    }\n};",
      time_complexity: "O(N log k) — N total elements across k lists",
      space_complexity: "O(k) — min-heap"
    }
  },
  {
    id: 1439,
    title: "Find the Kth Smallest Sum of a Matrix With Sorted Rows",
    concept: "Heaps",
    subtopic: "K largest/smallest",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/",
    description_summary: "Pick one element from each sorted row of an m x n matrix; return the kth smallest sum among all arrays.",
    solution: {
      intuition: "Merge rows one by one! Starting from row 0 (keeping at most the k smallest sums), combine the current top-k sums with the next row using LC 373 (Find K Pairs with Smallest Sums) and keep only k sums after each row.",
      approach: "Iterative row-by-row K-smallest-pairs merge using a min-heap.",
      code: "import heapq\n\ndef kthSmallest(mat, k):\n    def k_smallest_merge(a, b):\n        heap = [(a[0] + b[0], 0, 0)]\n        seen = {(0, 0)}\n        out = []\n        while heap and len(out) < k:\n            s, i, j = heapq.heappop(heap)\n            out.append(s)\n            if i + 1 < len(a) and (i + 1, j) not in seen:\n                seen.add((i + 1, j))\n                heapq.heappush(heap, (a[i + 1] + b[j], i + 1, j))\n            if j + 1 < len(b) and (i, j + 1) not in seen:\n                seen.add((i, j + 1))\n                heapq.heappush(heap, (a[i] + b[j + 1], i, j + 1))\n        return out\n\n    cur = mat[0][:k]\n    for row in mat[1:]:\n        cur = k_smallest_merge(cur, row)\n    return cur[-1]",
      code_cpp: "class Solution {\npublic:\n    int kthSmallest(vector<vector<int>>& mat, int k) {\n        int limit = min(k, (int)mat[0].size());\n        vector<int> cur(mat[0].begin(), mat[0].begin() + limit);\n        for (size_t r = 1; r < mat.size(); ++r) {\n            cur = kSmallestMerge(cur, mat[r], k);\n        }\n        return cur.back();\n    }\nprivate:\n    vector<int> kSmallestMerge(const vector<int>& a, const vector<int>& b, int k) {\n        using Node = tuple<int, int, int>;\n        priority_queue<Node, vector<Node>, greater<>> pq;\n        unordered_set<long long> seen;\n        auto key = [](int i, int j) { return ((long long)i << 20) | j; };\n        pq.emplace(a[0] + b[0], 0, 0);\n        seen.insert(key(0, 0));\n        vector<int> out;\n        while (!pq.empty() && (int)out.size() < k) {\n            auto [s, i, j] = pq.top();\n            pq.pop();\n            out.push_back(s);\n            if (i + 1 < (int)a.size() && seen.insert(key(i + 1, j)).second) {\n                pq.emplace(a[i + 1] + b[j], i + 1, j);\n            }\n            if (j + 1 < (int)b.size() && seen.insert(key(i, j + 1)).second) {\n                pq.emplace(a[i] + b[j + 1], i, j + 1);\n            }\n        }\n        return out;\n    }\n};",
      time_complexity: "O(M * k log k) — M rows merged with bounded k sums",
      space_complexity: "O(k) — heap and seen set per merge"
    }
  },
  {
    id: 786,
    title: "K-th Smallest Prime Fraction",
    concept: "Heaps",
    subtopic: "K largest/smallest",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/k-th-smallest-prime-fraction/",
    description_summary: "Given a sorted array starting with 1 followed by primes, return the kth smallest fraction arr[i] / arr[j] (i < j).",
    solution: {
      intuition: "Each denominator arr[j] pairs with numerators arr[0], arr[1], ..., arr[j-1] in strictly increasing fraction order! Seed a min-heap with (arr[0] / arr[j], 0, j) and pop k - 1 times, advancing numerator index i + 1.",
      approach: "K-way min-heap over sorted denominator columns in O(k log N) (or binary search on value).",
      code: "import heapq\n\ndef kthSmallestPrimeFraction(arr, k):\n    n = len(arr)\n    heap = [(arr[0] / arr[j], 0, j) for j in range(1, n)]\n    heapq.heapify(heap)\n    for _ in range(k - 1):\n        _, i, j = heapq.heappop(heap)\n        if i + 1 < j:\n            heapq.heappush(heap, (arr[i + 1] / arr[j], i + 1, j))\n    _, i, j = heap[0]\n    return [arr[i], arr[j]]",
      code_cpp: "class Solution {\npublic:\n    vector<int> kthSmallestPrimeFraction(vector<int>& arr, int k) {\n        int n = arr.size();\n        auto cmp = [&](const pair<int, int>& a, const pair<int, int>& b) {\n            return arr[a.first] * arr[b.second] > arr[b.first] * arr[a.second];\n        };\n        vector<pair<int, int>> init;\n        init.reserve(n - 1);\n        for (int j = 1; j < n; ++j) init.emplace_back(0, j);\n        priority_queue<pair<int, int>, vector<pair<int, int>>, decltype(cmp)> pq(cmp, move(init));\n        for (int step = 0; step < k - 1; ++step) {\n            auto [i, j] = pq.top();\n            pq.pop();\n            if (i + 1 < j) pq.emplace(i + 1, j);\n        }\n        auto [i, j] = pq.top();\n        return {arr[i], arr[j]};\n    }\n};",
      time_complexity: "O((N + k) log N) — heapify plus k - 1 pops",
      space_complexity: "O(N) — min-heap"
    }
  },
  {
    id: 1962,
    title: "Remove Stones to Minimize the Total",
    concept: "Heaps",
    subtopic: "K largest/smallest",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/remove-stones-to-minimize-the-total/",
    description_summary: "Apply floor(pile / 2) stone removals k times to minimize the total remaining stones.",
    solution: {
      intuition: "Always halve the largest remaining pile so floor(pile / 2) removes the maximum possible stones on every step. Use a max-heap.",
      approach: "Greedy max-heap simulation in O(N + k log N).",
      code: "import heapq\n\ndef minStoneSum(piles, k):\n    heap = [-p for p in piles]\n    heapq.heapify(heap)\n    for _ in range(k):\n        largest = -heapq.heappop(heap)\n        heapq.heappush(heap, -(largest - largest // 2))\n    return -sum(heap)",
      code_cpp: "class Solution {\npublic:\n    int minStoneSum(vector<int>& piles, int k) {\n        priority_queue<int> pq(piles.begin(), piles.end());\n        int total = accumulate(piles.begin(), piles.end(), 0);\n        for (int i = 0; i < k; ++i) {\n            int largest = pq.top();\n            pq.pop();\n            int removed = largest / 2;\n            total -= removed;\n            pq.push(largest - removed);\n        }\n        return total;\n    }\n};",
      time_complexity: "O(N + k log N) — heapify plus k heap operations",
      space_complexity: "O(N) — heap"
    }
  },
  {
    id: 2336,
    title: "Smallest Number in Infinite Set",
    concept: "Heaps",
    subtopic: "K largest/smallest",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/smallest-number-in-infinite-set/",
    description_summary: "Support popSmallest() and addBack(num) on the infinite set of positive integers {1, 2, 3, ...}.",
    solution: {
      intuition: "You do not store infinity! Just keep a watermark `cur = 1` representing all integers >= cur, plus a min-heap (and dedup set) holding only numbers strictly smaller than `cur` that were added back.",
      approach: "Watermark integer + min-heap + set in O(log N) per operation.",
      code: "import heapq\n\nclass SmallestInfiniteSet:\n    def __init__(self):\n        self.cur = 1\n        self.heap = []\n        self.in_heap = set()\n\n    def popSmallest(self) -> int:\n        if self.heap:\n            val = heapq.heappop(self.heap)\n            self.in_heap.remove(val)\n            return val\n        val = self.cur\n        self.cur += 1\n        return val\n\n    def addBack(self, num: int) -> None:\n        if num < self.cur and num not in self.in_heap:\n            heapq.heappush(self.heap, num)\n            self.in_heap.add(num)",
      code_cpp: "class SmallestInfiniteSet {\n    int cur = 1;\n    priority_queue<int, vector<int>, greater<>> pq;\n    unordered_set<int> inHeap;\npublic:\n    SmallestInfiniteSet() {}\n\n    int popSmallest() {\n        if (!pq.empty()) {\n            int val = pq.top();\n            pq.pop();\n            inHeap.erase(val);\n            return val;\n        }\n        return cur++;\n    }\n\n    void addBack(int num) {\n        if (num < cur && inHeap.insert(num).second) {\n            pq.push(num);\n        }\n    }\n};",
      time_complexity: "O(log M) pop/addBack where M is added-back elements",
      space_complexity: "O(M) — min-heap and set"
    }
  },
  {
    id: 295,
    title: "Find Median from Data Stream",
    concept: "Heaps",
    subtopic: "Two heaps",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/find-median-from-data-stream/",
    description_summary: "Maintain a dynamic stream of numbers supporting addNum(num) and findMedian() efficiently.",
    solution: {
      intuition: "Split the sorted stream in half: a MAX-heap `small` holds the lower half (giving instant access to the largest small element) and a MIN-heap `large` holds the upper half (giving instant access to the smallest large element). Keep sizes balanced within 1!",
      approach: "Balanced max-heap + min-heap yields O(log N) addNum and O(1) findMedian.",
      code: "import heapq\n\nclass MedianFinder:\n    def __init__(self):\n        self.small = []  # max-heap (negated)\n        self.large = []  # min-heap\n\n    def addNum(self, num: int) -> None:\n        heapq.heappush(self.small, -num)\n        heapq.heappush(self.large, -heapq.heappop(self.small))\n        if len(self.large) > len(self.small):\n            heapq.heappush(self.small, -heapq.heappop(self.large))\n\n    def findMedian(self) -> float:\n        if len(self.small) > len(self.large):\n            return float(-self.small[0])\n        return (-self.small[0] + self.large[0]) / 2.0",
      code_cpp: "class MedianFinder {\n    priority_queue<int> small;\n    priority_queue<int, vector<int>, greater<>> large;\npublic:\n    MedianFinder() {}\n\n    void addNum(int num) {\n        small.push(num);\n        large.push(small.top());\n        small.pop();\n        if (large.size() > small.size()) {\n            small.push(large.top());\n            large.pop();\n        }\n    }\n\n    double findMedian() {\n        if (small.size() > large.size()) return small.top();\n        return ((double)small.top() + large.top()) / 2.0;\n    }\n};",
      time_complexity: "O(log N) addNum, O(1) findMedian",
      space_complexity: "O(N) — stores all stream elements"
    }
  },
  {
    id: 480,
    title: "Sliding Window Median",
    concept: "Heaps",
    subtopic: "Two heaps",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/sliding-window-median/",
    description_summary: "Return the median of each sliding window of size k across nums.",
    solution: {
      intuition: "Same two-heaps structure as Find Median from Data Stream, paired with LAZY DELETION! Record outgoing elements in a `delayed` counter and only pop them when they surface to the top of either heap, balancing logical sizes carefully.",
      approach: "Two heaps + lazy-deletion hash map in O(N log N) time.",
      code: "import heapq\nfrom collections import defaultdict\n\ndef medianSlidingWindow(nums, k):\n    small, large = [], []  # max-heap, min-heap\n    delayed = defaultdict(int)\n    small_sz = large_sz = 0\n\n    def prune(heap, is_small):\n        while heap:\n            val = -heap[0] if is_small else heap[0]\n            if delayed[val] > 0:\n                delayed[val] -= 1\n                heapq.heappop(heap)\n            else:\n                break\n\n    def balance():\n        nonlocal small_sz, large_sz\n        if small_sz > large_sz + 1:\n            heapq.heappush(large, -heapq.heappop(small))\n            small_sz -= 1; large_sz += 1\n            prune(small, True)\n        elif small_sz < large_sz:\n            heapq.heappush(small, -heapq.heappop(large))\n            large_sz -= 1; small_sz += 1\n            prune(large, False)\n\n    for x in nums[:k]:\n        if not small or x <= -small[0]:\n            heapq.heappush(small, -x); small_sz += 1\n        else:\n            heapq.heappush(large, x); large_sz += 1\n        balance()\n\n    def get_med():\n        return float(-small[0]) if k % 2 == 1 else (-small[0] + large[0]) / 2.0\n\n    res = [get_med()]\n    for i in range(k, len(nums)):\n        x, out = nums[i], nums[i - k]\n        if not small or x <= -small[0]:\n            heapq.heappush(small, -x); small_sz += 1\n        else:\n            heapq.heappush(large, x); large_sz += 1\n        delayed[out] += 1\n        if out <= -small[0]:\n            small_sz -= 1\n            if out == -small[0]: prune(small, True)\n        else:\n            large_sz -= 1\n            if large and out == large[0]: prune(large, False)\n        balance()\n        prune(small, True)\n        prune(large, False)\n        res.append(get_med())\n    return res",
      code_cpp: "class Solution {\npublic:\n    vector<double> medianSlidingWindow(vector<int>& nums, int k) {\n        priority_queue<int> small;\n        priority_queue<int, vector<int>, greater<>> large;\n        unordered_map<int, int> delayed;\n        int smallSz = 0, largeSz = 0;\n\n        auto pruneSmall = [&]() {\n            while (!small.empty() && delayed[small.top()] > 0) {\n                --delayed[small.top()];\n                small.pop();\n            }\n        };\n        auto pruneLarge = [&]() {\n            while (!large.empty() && delayed[large.top()] > 0) {\n                --delayed[large.top()];\n                large.pop();\n            }\n        };\n        auto balance = [&]() {\n            if (smallSz > largeSz + 1) {\n                large.push(small.top());\n                small.pop();\n                --smallSz; ++largeSz;\n                pruneSmall();\n            } else if (smallSz < largeSz) {\n                small.push(large.top());\n                large.pop();\n                --largeSz; ++smallSz;\n                pruneLarge();\n            }\n        };\n        auto getMed = [&]() -> double {\n            if (k % 2 == 1) return (double)small.top();\n            return ((double)small.top() + (double)large.top()) / 2.0;\n        };\n\n        for (int i = 0; i < k; ++i) {\n            if (small.empty() || nums[i] <= small.top()) { small.push(nums[i]); ++smallSz; }\n            else { large.push(nums[i]); ++largeSz; }\n            balance();\n        }\n        vector<double> res = {getMed()};\n        for (int i = k; i < (int)nums.size(); ++i) {\n            int x = nums[i], out = nums[i - k];\n            if (small.empty() || x <= small.top()) { small.push(x); ++smallSz; }\n            else { large.push(x); ++largeSz; }\n            ++delayed[out];\n            if (out <= small.top()) {\n                --smallSz;\n                if (out == small.top()) pruneSmall();\n            } else {\n                --largeSz;\n                if (!large.empty() && out == large.top()) pruneLarge();\n            }\n            balance();\n            pruneSmall();\n            pruneLarge();\n            res.push_back(getMed());\n        }\n        return res;\n    }\n};",
      time_complexity: "O(N log N) — amortized lazy heap pops",
      space_complexity: "O(N) — heaps and delayed map"
    }
  },
  {
    id: 502,
    title: "IPO",
    concept: "Heaps",
    subtopic: "Two heaps",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/ipo/",
    description_summary: "Pick at most k distinct projects (each requiring capital[i] and yielding profits[i]) to maximize final capital starting from w.",
    solution: {
      intuition: "Sort projects by required capital (or keep a min-heap of locked projects). At each of the k rounds, unlock all projects affordable with current `w` into a max-heap of profits, then pick the most profitable one!",
      approach: "Min-capital queue/sort + max-profit heap in O(N log N).",
      code: "import heapq\n\ndef findMaximizedCapital(k, w, profits, capital):\n    projects = sorted(zip(capital, profits))\n    max_profit = []\n    i = 0\n    n = len(projects)\n    for _ in range(k):\n        while i < n and projects[i][0] <= w:\n            heapq.heappush(max_profit, -projects[i][1])\n            i += 1\n        if not max_profit:\n            break\n        w += -heapq.heappop(max_profit)\n    return w",
      code_cpp: "class Solution {\npublic:\n    int findMaximizedCapital(int k, int w, vector<int>& profits, vector<int>& capital) {\n        int n = profits.size();\n        vector<pair<int, int>> projects(n);\n        for (int i = 0; i < n; ++i) projects[i] = {capital[i], profits[i]};\n        sort(projects.begin(), projects.end());\n        priority_queue<int> maxProfit;\n        int i = 0;\n        for (int round = 0; round < k; ++round) {\n            while (i < n && projects[i].first <= w) {\n                maxProfit.push(projects[i].second);\n                ++i;\n            }\n            if (maxProfit.empty()) break;\n            w += maxProfit.top();\n            maxProfit.pop();\n        }\n        return w;\n    }\n};",
      time_complexity: "O(N log N) — sorting plus up to N heap ops",
      space_complexity: "O(N) — sorted projects and max-heap"
    }
  },
  {
    id: 857,
    title: "Minimum Cost to Hire K Workers",
    concept: "Heaps",
    subtopic: "Two heaps",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/minimum-cost-to-hire-k-workers/",
    description_summary: "Hire exactly k workers paid proportionally to quality while meeting every worker's minimum wage expectation, minimizing total cost.",
    solution: {
      intuition: "Every hired team's pay rate (dollars per unit quality) is dictated by the worker with the HIGHEST wage/quality ratio! Sort workers by ratio ascending; as you walk up, keep a max-heap of the k SMALLEST qualities seen so far so total_cost = ratio * sum_qualities is minimized.",
      approach: "Sort by wage/quality ratio + size-k max-heap minimizing quality sum.",
      code: "import heapq\n\ndef mincostToHireWorkers(quality, wage, k):\n    workers = sorted((w / q, q) for q, w in zip(quality, wage))\n    heap = []  # max-heap of qualities (negated)\n    q_sum = 0\n    best = float('inf')\n    for ratio, q in workers:\n        heapq.heappush(heap, -q)\n        q_sum += q\n        if len(heap) > k:\n            q_sum += heapq.heappop(heap)\n        if len(heap) == k:\n            best = min(best, ratio * q_sum)\n    return best",
      code_cpp: "class Solution {\npublic:\n    double mincostToHireWorkers(vector<int>& quality, vector<int>& wage, int k) {\n        int n = quality.size();\n        vector<pair<double, int>> workers(n);\n        for (int i = 0; i < n; ++i) {\n            workers[i] = {(double)wage[i] / quality[i], quality[i]};\n        }\n        sort(workers.begin(), workers.end());\n        priority_queue<int> maxQ;\n        long long qSum = 0;\n        double best = numeric_limits<double>::infinity();\n        for (auto [ratio, q] : workers) {\n            maxQ.push(q);\n            qSum += q;\n            if ((int)maxQ.size() > k) {\n                qSum -= maxQ.top();\n                maxQ.pop();\n            }\n            if ((int)maxQ.size() == k) best = min(best, ratio * qSum);\n        }\n        return best;\n    }\n};",
      time_complexity: "O(N log N) — sort plus size-k heap",
      space_complexity: "O(N) — sorted workers and heap"
    }
  },
  {
    id: 1383,
    title: "Maximum Performance of a Team",
    concept: "Heaps",
    subtopic: "Two heaps",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/maximum-performance-of-a-team/",
    description_summary: "Select at most k engineers to maximize (sum of speeds) * (minimum efficiency in team) modulo 10^9 + 7.",
    solution: {
      intuition: "Sort engineers by efficiency DESCENDING so each new engineer added becomes the team's exact minimum efficiency! Maintain a min-heap of the top (k - 1) fastest speeds seen so far to maximize the speed sum.",
      approach: "Sort descending by efficiency + size-k min-heap tracking highest speeds.",
      code: "import heapq\n\ndef maxPerformance(n, speed, efficiency, k):\n    MOD = 10**9 + 7\n    engineers = sorted(zip(efficiency, speed), reverse=True)\n    heap = []\n    speed_sum = 0\n    best = 0\n    for eff, spd in engineers:\n        heapq.heappush(heap, spd)\n        speed_sum += spd\n        if len(heap) > k:\n            speed_sum -= heapq.heappop(heap)\n        best = max(best, speed_sum * eff)\n    return best % MOD",
      code_cpp: "class Solution {\npublic:\n    int maxPerformance(int n, vector<int>& speed, vector<int>& efficiency, int k) {\n        const long long MOD = 1000000007;\n        vector<pair<int, int>> engineers(n);\n        for (int i = 0; i < n; ++i) engineers[i] = {efficiency[i], speed[i]};\n        sort(engineers.rbegin(), engineers.rend());\n        priority_queue<int, vector<int>, greater<>> pq;\n        long long speedSum = 0, best = 0;\n        for (auto [eff, spd] : engineers) {\n            pq.push(spd);\n            speedSum += spd;\n            if ((int)pq.size() > k) {\n                speedSum -= pq.top();\n                pq.pop();\n            }\n            best = max(best, speedSum * eff);\n        }\n        return (int)(best % MOD);\n    }\n};",
      time_complexity: "O(N log N) — sort plus heap",
      space_complexity: "O(N) — sorted list and size-k heap"
    }
  }
);
