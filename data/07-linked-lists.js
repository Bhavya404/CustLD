window.DSA_PROBLEMS.push(
  {
    id: 206,
    title: "Reverse Linked List",
    concept: "Linked Lists",
    subtopic: "Reversal",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/reverse-linked-list/",
    description_summary: "Reverse a singly linked list iteratively or recursively and return the new head.",
    solution: {
      intuition: "Walk through the list one node at a time, save its next pointer before breaking it, point cur.next backward to prev, and slide both prev and cur forward.",
      approach: "Iterative 3-pointer reversal uses O(N) time and O(1) space (versus O(N) recursion stack).",
      code: "def reverseList(head):\n    prev, cur = None, head\n    while cur:\n        nxt = cur.next\n        cur.next = prev\n        prev = cur\n        cur = nxt\n    return prev",
      code_cpp: "ListNode* reverseList(ListNode* head) {\n    ListNode* prev = nullptr;\n    ListNode* cur = head;\n    while (cur) {\n        ListNode* nxt = cur->next;\n        cur->next = prev;\n        prev = cur;\n        cur = nxt;\n    }\n    return prev;\n}",
      time_complexity: "O(N) — single traversal",
      space_complexity: "O(1) — constant pointer variables"
    }
  },
  {
    id: 92,
    title: "Reverse Linked List II",
    concept: "Linked Lists",
    subtopic: "Reversal",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/reverse-linked-list-ii/",
    description_summary: "Reverse the nodes of a linked list from 1-indexed position left to position right in one pass.",
    solution: {
      intuition: "Use a dummy head, walk to the node right BEFORE left (pre), then repeatedly pluck the node immediately after cur and insert it right after pre—reversing the sublist in-place in one pass.",
      approach: "Dummy node + front-insertion head-plucking runs in one pass and O(1) space.",
      code: "def reverseBetween(head, left, right):\n    dummy = ListNode(0, head)\n    pre = dummy\n    for _ in range(left - 1):\n        pre = pre.next\n    cur = pre.next\n    for _ in range(right - left):\n        nxt = cur.next\n        cur.next = nxt.next\n        nxt.next = pre.next\n        pre.next = nxt\n    return dummy.next",
      code_cpp: "ListNode* reverseBetween(ListNode* head, int left, int right) {\n    ListNode dummy(0, head);\n    ListNode* pre = &dummy;\n    for (int i = 0; i < left - 1; ++i) pre = pre->next;\n    ListNode* cur = pre->next;\n    for (int i = 0; i < right - left; ++i) {\n        ListNode* nxt = cur->next;\n        cur->next = nxt->next;\n        nxt->next = pre->next;\n        pre->next = nxt;\n    }\n    return dummy.next;\n}",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 25,
    title: "Reverse Nodes in k-Group",
    concept: "Linked Lists",
    subtopic: "Reversal",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/reverse-nodes-in-k-group/",
    description_summary: "Reverse nodes of a linked list k at a time; leave any final trailing group shorter than k untouched.",
    solution: {
      intuition: "Check ahead by k steps to verify a full group exists before reversing anything. Reverse those k links, stitch the reversed group between group_prev and group_next, and advance group_prev to the new tail.",
      approach: "Iterative group-by-group reversal with dummy node in O(N) time and O(1) space.",
      code: "def reverseKGroup(head, k):\n    dummy = ListNode(0, head)\n    group_prev = dummy\n    while True:\n        kth = group_prev\n        for _ in range(k):\n            kth = kth.next\n            if not kth:\n                return dummy.next\n        group_next = kth.next\n        prev, cur = group_next, group_prev.next\n        while cur != group_next:\n            nxt = cur.next\n            cur.next = prev\n            prev = cur\n            cur = nxt\n        tail = group_prev.next\n        group_prev.next = kth\n        group_prev = tail",
      code_cpp: "ListNode* reverseKGroup(ListNode* head, int k) {\n    ListNode dummy(0, head);\n    ListNode* groupPrev = &dummy;\n    while (true) {\n        ListNode* kth = groupPrev;\n        for (int i = 0; i < k; ++i) {\n            kth = kth->next;\n            if (!kth) return dummy.next;\n        }\n        ListNode* groupNext = kth->next;\n        ListNode* prev = groupNext;\n        ListNode* cur = groupPrev->next;\n        while (cur != groupNext) {\n            ListNode* nxt = cur->next;\n            cur->next = prev;\n            prev = cur;\n            cur = nxt;\n        }\n        ListNode* tail = groupPrev->next;\n        groupPrev->next = kth;\n        groupPrev = tail;\n    }\n}",
      time_complexity: "O(N) — each node visited twice",
      space_complexity: "O(1) — iterative pointer manipulation"
    }
  },
  {
    id: 24,
    title: "Swap Nodes in Pairs",
    concept: "Linked Lists",
    subtopic: "Reversal",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/swap-nodes-in-pairs/",
    description_summary: "Swap every two adjacent nodes in a linked list without modifying node values.",
    solution: {
      intuition: "Use a dummy node before head. While two nodes (a, b) follow prev, rewire prev -> b -> a -> b.next and advance prev to a.",
      approach: "Iterative pairwise pointer rewiring in O(N) time and O(1) space.",
      code: "def swapPairs(head):\n    dummy = ListNode(0, head)\n    prev = dummy\n    while prev.next and prev.next.next:\n        a = prev.next\n        b = a.next\n        a.next = b.next\n        b.next = a\n        prev.next = b\n        prev = a\n    return dummy.next",
      code_cpp: "ListNode* swapPairs(ListNode* head) {\n    ListNode dummy(0, head);\n    ListNode* prev = &dummy;\n    while (prev->next && prev->next->next) {\n        ListNode* a = prev->next;\n        ListNode* b = a->next;\n        a->next = b->next;\n        b->next = a;\n        prev->next = b;\n        prev = a;\n    }\n    return dummy.next;\n}",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 234,
    title: "Palindrome Linked List",
    concept: "Linked Lists",
    subtopic: "Reversal",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/palindrome-linked-list/",
    description_summary: "Check whether a singly linked list is a palindrome in O(N) time and O(1) space.",
    solution: {
      intuition: "Find the midpoint with fast/slow pointers, reverse the second half in-place, then walk inward from head and the reversed tail comparing values.",
      approach: "Copying into an array uses O(N) space. Midpoint + in-place half-reversal achieves O(1) space.",
      code: "def isPalindrome(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n    prev = None\n    while slow:\n        nxt = slow.next\n        slow.next = prev\n        prev = slow\n        slow = nxt\n    l, r = head, prev\n    while r:\n        if l.val != r.val:\n            return False\n        l = l.next\n        r = r.next\n    return True",
      code_cpp: "bool isPalindrome(ListNode* head) {\n    ListNode* slow = head;\n    ListNode* fast = head;\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n    }\n    ListNode* prev = nullptr;\n    while (slow) {\n        ListNode* nxt = slow->next;\n        slow->next = prev;\n        prev = slow;\n        slow = nxt;\n    }\n    ListNode* l = head;\n    ListNode* r = prev;\n    while (r) {\n        if (l->val != r->val) return false;\n        l = l->next;\n        r = r->next;\n    }\n    return true;\n}",
      time_complexity: "O(N) — find mid, reverse half, compare",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 143,
    title: "Reorder List",
    concept: "Linked Lists",
    subtopic: "Reversal",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/reorder-list/",
    description_summary: "Reorder list L0 -> L1 -> ... -> Ln into L0 -> Ln -> L1 -> Ln-1 -> ... in-place.",
    solution: {
      intuition: "Combine three core linked list moves: (1) split at the midpoint with fast/slow, (2) reverse the second half, (3) zip the two halves alternately.",
      approach: "Midpoint split + reverse second half + alternating merge in O(N) time and O(1) space.",
      code: "def reorderList(head):\n    if not head or not head.next:\n        return\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n    prev, cur = None, slow.next\n    slow.next = None\n    while cur:\n        nxt = cur.next\n        cur.next = prev\n        prev = cur\n        cur = nxt\n    first, second = head, prev\n    while second:\n        t1, t2 = first.next, second.next\n        first.next = second\n        second.next = t1\n        first, second = t1, t2",
      code_cpp: "void reorderList(ListNode* head) {\n    if (!head || !head->next) return;\n    ListNode* slow = head;\n    ListNode* fast = head;\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n    }\n    ListNode* prev = nullptr;\n    ListNode* cur = slow->next;\n    slow->next = nullptr;\n    while (cur) {\n        ListNode* nxt = cur->next;\n        cur->next = prev;\n        prev = cur;\n        cur = nxt;\n    }\n    ListNode* first = head;\n    ListNode* second = prev;\n    while (second) {\n        ListNode* t1 = first->next;\n        ListNode* t2 = second->next;\n        first->next = second;\n        second->next = t1;\n        first = t1;\n        second = t2;\n    }\n}",
      time_complexity: "O(N) — linear across split, reverse, merge",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 61,
    title: "Rotate List",
    concept: "Linked Lists",
    subtopic: "Reversal",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/rotate-list/",
    description_summary: "Rotate a linked list to the right by k places.",
    solution: {
      intuition: "Close the list into a temporary ring by connecting tail.next = head while counting length n. Then step (n - k % n) times from the tail to find the new tail, break the ring, and return its next node.",
      approach: "Circular ring cut avoids k-shift overhead when k >> n.",
      code: "def rotateRight(head, k):\n    if not head or not head.next or k == 0:\n        return head\n    n = 1\n    tail = head\n    while tail.next:\n        tail = tail.next\n        n += 1\n    k %= n\n    if k == 0:\n        return head\n    tail.next = head\n    steps = n - k\n    new_tail = tail\n    while steps:\n        new_tail = new_tail.next\n        steps -= 1\n    new_head = new_tail.next\n    new_tail.next = None\n    return new_head",
      code_cpp: "ListNode* rotateRight(ListNode* head, int k) {\n    if (!head || !head->next || k == 0) return head;\n    int n = 1;\n    ListNode* tail = head;\n    while (tail->next) {\n        tail = tail->next;\n        n++;\n    }\n    k %= n;\n    if (k == 0) return head;\n    tail->next = head;\n    int steps = n - k;\n    ListNode* newTail = tail;\n    while (steps--) newTail = newTail->next;\n    ListNode* newHead = newTail->next;\n    newTail->next = nullptr;\n    return newHead;\n}",
      time_complexity: "O(N) — at most two passes",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 328,
    title: "Odd Even Linked List",
    concept: "Linked Lists",
    subtopic: "Reversal",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/odd-even-linked-list/",
    description_summary: "Group all odd-indexed nodes together followed by even-indexed nodes while preserving relative order, in O(1) space.",
    solution: {
      intuition: "Maintain two parallel chains starting at odd = head and even = head.next. Leapfrog each pointer over the other (odd.next = even.next; even.next = odd.next) and stitch odd's tail to even_head.",
      approach: "In-place odd/even chain weaving in O(N) time and O(1) space.",
      code: "def oddEvenList(head):\n    if not head or not head.next:\n        return head\n    odd, even = head, head.next\n    even_head = even\n    while even and even.next:\n        odd.next = even.next\n        odd = odd.next\n        even.next = odd.next\n        even = even.next\n    odd.next = even_head\n    return head",
      code_cpp: "ListNode* oddEvenList(ListNode* head) {\n    if (!head || !head->next) return head;\n    ListNode* odd = head;\n    ListNode* even = head->next;\n    ListNode* evenHead = even;\n    while (even && even->next) {\n        odd->next = even->next;\n        odd = odd->next;\n        even->next = odd->next;\n        even = even->next;\n    }\n    odd->next = evenHead;\n    return head;\n}",
      time_complexity: "O(N) — single traversal",
      space_complexity: "O(1) — constant pointers"
    }
  },
  {
    id: 141,
    title: "Linked List Cycle",
    concept: "Linked Lists",
    subtopic: "Cycles",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/linked-list-cycle/",
    description_summary: "Determine if a singly linked list contains a cycle using O(1) memory.",
    solution: {
      intuition: "Floyd's Tortoise and Hare: if two runners move around a circular track where one moves twice as fast, the fast runner gains 1 lap step every turn and is guaranteed to lap and meet the slow runner.",
      approach: "Visited hash set uses O(N) space. Fast/slow pointers detect any cycle in O(N) time and O(1) space.",
      code: "def hasCycle(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n        if slow == fast:\n            return True\n    return False",
      code_cpp: "bool hasCycle(ListNode* head) {\n    ListNode* slow = head;\n    ListNode* fast = head;\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n        if (slow == fast) return true;\n    }\n    return false;\n}",
      time_complexity: "O(N) — linear traversal",
      space_complexity: "O(1) — two pointers"
    }
  },
  {
    id: 142,
    title: "Linked List Cycle II",
    concept: "Linked Lists",
    subtopic: "Cycles",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/linked-list-cycle-ii/",
    description_summary: "Return the exact node where the cycle begins, or None if there is no cycle.",
    solution: {
      intuition: "When slow and fast collide inside the loop, distance math (2*(L1 + L2) = L1 + L2 + k*C => L1 = k*C - L2) proves that starting one pointer at head and another at the collision point moving 1 step at a time makes them meet at the cycle entrance!",
      approach: "Floyd's phase 1 (detect collision) + phase 2 (head & meeting pointer walk 1x) in O(1) space.",
      code: "def detectCycle(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n        if slow == fast:\n            p1, p2 = head, slow\n            while p1 != p2:\n                p1 = p1.next\n                p2 = p2.next\n            return p1\n    return None",
      code_cpp: "ListNode* detectCycle(ListNode* head) {\n    ListNode* slow = head;\n    ListNode* fast = head;\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n        if (slow == fast) {\n            ListNode* p1 = head;\n            ListNode* p2 = slow;\n            while (p1 != p2) {\n                p1 = p1->next;\n                p2 = p2->next;\n            }\n            return p1;\n        }\n    }\n    return nullptr;\n}",
      time_complexity: "O(N) — two linear phases",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 287,
    title: "Find the Duplicate Number",
    concept: "Linked Lists",
    subtopic: "Cycles",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/find-the-duplicate-number/",
    description_summary: "Given n + 1 integers in [1, n], find the single repeated number without modifying the array and using O(1) extra space.",
    solution: {
      intuition: "View the array as a linked list where index i points to nums[i]! Since values are in [1, n], index 0 has no incoming pointer and the duplicate number has TWO incoming pointers—forming a cycle whose entrance IS the duplicate number.",
      approach: "Floyd's Cycle Detection on index transitions i -> nums[i] finds the duplicate in O(N) time and O(1) space.",
      code: "def findDuplicate(nums):\n    slow = fast = 0\n    while True:\n        slow = nums[slow]\n        fast = nums[nums[fast]]\n        if slow == fast:\n            break\n    p1, p2 = 0, slow\n    while p1 != p2:\n        p1 = nums[p1]\n        p2 = nums[p2]\n    return p1",
      code_cpp: "int findDuplicate(vector<int>& nums) {\n    int slow = 0, fast = 0;\n    do {\n        slow = nums[slow];\n        fast = nums[nums[fast]];\n    } while (slow != fast);\n    int p1 = 0, p2 = slow;\n    while (p1 != p2) {\n        p1 = nums[p1];\n        p2 = nums[p2];\n    }\n    return p1;\n}",
      time_complexity: "O(N) — Floyd's two phases",
      space_complexity: "O(1) — read-only array"
    }
  },
  {
    id: 202,
    title: "Happy Number",
    concept: "Linked Lists",
    subtopic: "Cycles",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/happy-number/",
    description_summary: "Repeatedly replace n with the sum of squares of its digits; return true if it reaches 1 rather than looping endlessly.",
    solution: {
      intuition: "The sequence of digit-square sums is an implicit linked list that either terminates at 1 or enters a finite cycle. Detect cycles in O(1) space using Floyd's slow and fast pointers!",
      approach: "Floyd's cycle detection avoids storing a visited hash set.",
      code: "def isHappy(n):\n    def nxt(x):\n        s = 0\n        while x:\n            x, d = divmod(x, 10)\n            s += d * d\n        return s\n\n    slow, fast = n, nxt(n)\n    while fast != 1 and slow != fast:\n        slow = nxt(slow)\n        fast = nxt(nxt(fast))\n    return fast == 1",
      code_cpp: "bool isHappy(int n) {\n    auto nxt = [](int x) {\n        int s = 0;\n        while (x > 0) {\n            int d = x % 10;\n            s += d * d;\n            x /= 10;\n        }\n        return s;\n    };\n\n    int slow = n, fast = nxt(n);\n    while (fast != 1 && slow != fast) {\n        slow = nxt(slow);\n        fast = nxt(nxt(fast));\n    }\n    return fast == 1;\n}",
      time_complexity: "O(log N) — number of digits per step",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 160,
    title: "Intersection of Two Linked Lists",
    concept: "Linked Lists",
    subtopic: "Cycles",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/intersection-of-two-linked-lists/",
    description_summary: "Return the node at which two singly linked lists intersect, or None if they do not intersect.",
    solution: {
      intuition: "Have pointer A walk List A then List B, and pointer B walk List B then List A. Both travel the exact same total distance (lenA + lenB), so they arrive at the intersection node (or None) simultaneously!",
      approach: "Two-pointer path equalization runs in O(N + M) time and O(1) space.",
      code: "def getIntersectionNode(headA, headB):\n    a, b = headA, headB\n    while a is not b:\n        a = a.next if a else headB\n        b = b.next if b else headA\n    return a",
      code_cpp: "ListNode* getIntersectionNode(ListNode* headA, ListNode* headB) {\n    ListNode* a = headA;\n    ListNode* b = headB;\n    while (a != b) {\n        a = a ? a->next : headB;\n        b = b ? b->next : headA;\n    }\n    return a;\n}",
      time_complexity: "O(N + M) — at most two passes",
      space_complexity: "O(1) — two pointers"
    }
  },
  {
    id: 21,
    title: "Merge Two Sorted Lists",
    concept: "Linked Lists",
    subtopic: "Merging",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/merge-two-sorted-lists/",
    description_summary: "Merge two sorted linked lists into a single sorted linked list by splicing their nodes.",
    solution: {
      intuition: "Attach a dummy sentinel node and repeatedly hook whichever head (list1 or list2) holds the smaller value onto tail.next, then attach any remaining non-empty tail.",
      approach: "Iterative dummy-head merge runs in O(N + M) time and O(1) space.",
      code: "def mergeTwoLists(list1, list2):\n    dummy = cur = ListNode(0)\n    while list1 and list2:\n        if list1.val <= list2.val:\n            cur.next = list1\n            list1 = list1.next\n        else:\n            cur.next = list2\n            list2 = list2.next\n        cur = cur.next\n    cur.next = list1 or list2\n    return dummy.next",
      code_cpp: "ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {\n    ListNode dummy(0);\n    ListNode* cur = &dummy;\n    while (list1 && list2) {\n        if (list1->val <= list2->val) {\n            cur->next = list1;\n            list1 = list1->next;\n        } else {\n            cur->next = list2;\n            list2 = list2->next;\n        }\n        cur = cur->next;\n    }\n    cur->next = list1 ? list1 : list2;\n    return dummy.next;\n}",
      time_complexity: "O(N + M) — linear merge",
      space_complexity: "O(1) — reuses existing nodes"
    }
  },
  {
    id: 23,
    title: "Merge k Sorted Lists",
    concept: "Linked Lists",
    subtopic: "Merging",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/merge-k-sorted-lists/",
    description_summary: "Merge an array of k sorted linked lists into one sorted linked list.",
    solution: {
      intuition: "Keep a min-heap holding only the current front node of each of the k lists (using a unique tie-breaker index). Pop the smallest node, append it to the output, and push its next node.",
      approach: "K-way min-heap merge (or divide-and-conquer pairwise merge) runs in O(N log k) time.",
      code: "import heapq\n\ndef mergeKLists(lists):\n    heap = []\n    for i, node in enumerate(lists):\n        if node:\n            heapq.heappush(heap, (node.val, i, node))\n    dummy = cur = ListNode(0)\n    while heap:\n        _, i, node = heapq.heappop(heap)\n        cur.next = node\n        cur = cur.next\n        if node.next:\n            heapq.heappush(heap, (node.next.val, i, node.next))\n    return dummy.next",
      code_cpp: "ListNode* mergeKLists(vector<ListNode*>& lists) {\n    auto cmp = [](ListNode* a, ListNode* b) { return a->val > b->val; };\n    priority_queue<ListNode*, vector<ListNode*>, decltype(cmp)> pq(cmp);\n    for (ListNode* node : lists) {\n        if (node) pq.push(node);\n    }\n    ListNode dummy(0);\n    ListNode* cur = &dummy;\n    while (!pq.empty()) {\n        ListNode* node = pq.top();\n        pq.pop();\n        cur->next = node;\n        cur = cur->next;\n        if (node->next) pq.push(node->next);\n    }\n    return dummy.next;\n}",
      time_complexity: "O(N log k) — N total nodes, heap size <= k",
      space_complexity: "O(k) — min-heap"
    }
  },
  {
    id: 2,
    title: "Add Two Numbers",
    concept: "Linked Lists",
    subtopic: "Merging",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/add-two-numbers/",
    description_summary: "Add two non-negative integers represented in reverse digit order as linked lists and return the sum as a linked list.",
    solution: {
      intuition: "Because digits are already stored least-significant first, grade-school column addition works left-to-right! Track carry and keep going while l1, l2, or carry is non-zero.",
      approach: "Single simultaneous pass with carry variable in O(max(N, M)) time.",
      code: "def addTwoNumbers(l1, l2):\n    dummy = cur = ListNode(0)\n    carry = 0\n    while l1 or l2 or carry:\n        v1 = l1.val if l1 else 0\n        v2 = l2.val if l2 else 0\n        carry, digit = divmod(v1 + v2 + carry, 10)\n        cur.next = ListNode(digit)\n        cur = cur.next\n        l1 = l1.next if l1 else None\n        l2 = l2.next if l2 else None\n    return dummy.next",
      code_cpp: "ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {\n    ListNode dummy(0);\n    ListNode* cur = &dummy;\n    int carry = 0;\n    while (l1 || l2 || carry) {\n        int sum = carry + (l1 ? l1->val : 0) + (l2 ? l2->val : 0);\n        carry = sum / 10;\n        cur->next = new ListNode(sum % 10);\n        cur = cur->next;\n        if (l1) l1 = l1->next;\n        if (l2) l2 = l2->next;\n    }\n    return dummy.next;\n}",
      time_complexity: "O(max(N, M)) — single traversal",
      space_complexity: "O(max(N, M)) — output list"
    }
  },
  {
    id: 445,
    title: "Add Two Numbers II",
    concept: "Linked Lists",
    subtopic: "Merging",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/add-two-numbers-ii/",
    description_summary: "Add two numbers represented as forward-order linked lists (most significant digit first) without modifying input lists if using stacks.",
    solution: {
      intuition: "Push all digits of both lists onto two stacks so the least-significant digits sit at the top. Pop and add with carry, prepending new nodes to the front of the result list.",
      approach: "Two stacks + head insertion avoids reversing input lists.",
      code: "def addTwoNumbers(l1, l2):\n    s1, s2 = [], []\n    while l1:\n        s1.append(l1.val)\n        l1 = l1.next\n    while l2:\n        s2.append(l2.val)\n        l2 = l2.next\n    head = None\n    carry = 0\n    while s1 or s2 or carry:\n        v = (s1.pop() if s1 else 0) + (s2.pop() if s2 else 0) + carry\n        carry, digit = divmod(v, 10)\n        head = ListNode(digit, head)\n    return head",
      code_cpp: "ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {\n    stack<int> s1, s2;\n    while (l1) { s1.push(l1->val); l1 = l1->next; }\n    while (l2) { s2.push(l2->val); l2 = l2->next; }\n    ListNode* head = nullptr;\n    int carry = 0;\n    while (!s1.empty() || !s2.empty() || carry) {\n        int sum = carry;\n        if (!s1.empty()) { sum += s1.top(); s1.pop(); }\n        if (!s2.empty()) { sum += s2.top(); s2.pop(); }\n        carry = sum / 10;\n        head = new ListNode(sum % 10, head);\n    }\n    return head;\n}",
      time_complexity: "O(N + M) — push and pop passes",
      space_complexity: "O(N + M) — two digit stacks"
    }
  },
  {
    id: 86,
    title: "Partition List",
    concept: "Linked Lists",
    subtopic: "Merging",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/partition-list/",
    description_summary: "Partition a linked list around value x so all nodes < x come before nodes >= x while preserving original relative order.",
    solution: {
      intuition: "Create two separate dummy lists: small_head and big_head. Walk the input once, appending each node to its bucket, terminate big.next = None (to prevent cycles!), and link small.next = big_head.next.",
      approach: "Two-bucket pointer splitting in O(N) time and O(1) extra space.",
      code: "def partition(head, x):\n    s_dummy = small = ListNode(0)\n    b_dummy = big = ListNode(0)\n    while head:\n        if head.val < x:\n            small.next = head\n            small = small.next\n        else:\n            big.next = head\n            big = big.next\n        head = head.next\n    big.next = None\n    small.next = b_dummy.next\n    return s_dummy.next",
      code_cpp: "ListNode* partition(ListNode* head, int x) {\n    ListNode sDummy(0), bDummy(0);\n    ListNode* small = &sDummy;\n    ListNode* big = &bDummy;\n    while (head) {\n        if (head->val < x) {\n            small->next = head;\n            small = small->next;\n        } else {\n            big->next = head;\n            big = big->next;\n        }\n        head = head->next;\n    }\n    big->next = nullptr;\n    small->next = bDummy.next;\n    return sDummy.next;\n}",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — reuses original nodes"
    }
  },
  {
    id: 138,
    title: "Copy List with Random Pointer",
    concept: "Linked Lists",
    subtopic: "Merging",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/copy-list-with-random-pointer/",
    description_summary: "Deep-copy a linked list where each node also has an arbitrary random pointer.",
    solution: {
      intuition: "Interleave every cloned node right after its original (A -> A' -> B -> B'). Then every clone's random pointer is simply orig.random.next! Finally, unzip the interleaved chains.",
      approach: "Hash map uses O(N) space; interleaving solves deep copy in O(N) time and O(1) extra space.",
      code: "def copyRandomList(head):\n    if not head:\n        return None\n    cur = head\n    while cur:\n        cur.next = Node(cur.val, cur.next, None)\n        cur = cur.next.next\n    cur = head\n    while cur:\n        if cur.random:\n            cur.next.random = cur.random.next\n        cur = cur.next.next\n    cur = head\n    copy_head = head.next\n    while cur:\n        copy = cur.next\n        cur.next = copy.next\n        if copy.next:\n            copy.next = copy.next.next\n        cur = cur.next\n    return copy_head",
      code_cpp: "Node* copyRandomList(Node* head) {\n    if (!head) return nullptr;\n    Node* cur = head;\n    while (cur) {\n        Node* copy = new Node(cur->val);\n        copy->next = cur->next;\n        cur->next = copy;\n        cur = copy->next;\n    }\n    cur = head;\n    while (cur) {\n        if (cur->random) cur->next->random = cur->random->next;\n        cur = cur->next->next;\n    }\n    cur = head;\n    Node* copyHead = head->next;\n    while (cur) {\n        Node* copy = cur->next;\n        cur->next = copy->next;\n        if (copy->next) copy->next = copy->next->next;\n        cur = cur->next;\n    }\n    return copyHead;\n}",
      time_complexity: "O(N) — three linear passes",
      space_complexity: "O(1) — auxiliary space excluding cloned nodes"
    }
  },
  {
    id: 146,
    title: "LRU Cache",
    concept: "Linked Lists",
    subtopic: "Merging",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/lru-cache/",
    description_summary: "Design a Least Recently Used cache supporting get(key) and put(key, value) in O(1) average time.",
    solution: {
      intuition: "Hash map gives O(1) key lookup, while a Doubly Linked List gives O(1) eviction from the tail and O(1) promotion to the head when accessed. Store node references inside the hash map.",
      approach: "Hash map + doubly linked list with sentinel head/tail nodes.",
      code: "class Node:\n    def __init__(self, k=0, v=0):\n        self.k, self.v = k, v\n        self.prev = self.next = None\n\nclass LRUCache:\n    def __init__(self, capacity: int):\n        self.cap = capacity\n        self.map = {}\n        self.head, self.tail = Node(), Node()\n        self.head.next, self.tail.prev = self.tail, self.head\n\n    def _remove(self, node):\n        node.prev.next = node.next\n        node.next.prev = node.prev\n\n    def _insert_front(self, node):\n        node.next = self.head.next\n        node.prev = self.head\n        self.head.next.prev = node\n        self.head.next = node\n\n    def get(self, key: int) -> int:\n        if key not in self.map:\n            return -1\n        node = self.map[key]\n        self._remove(node)\n        self._insert_front(node)\n        return node.v\n\n    def put(self, key: int, value: int) -> None:\n        if key in self.map:\n            node = self.map[key]\n            node.v = value\n            self._remove(node)\n            self._insert_front(node)\n            return\n        if len(self.map) == self.cap:\n            lru = self.tail.prev\n            self._remove(lru)\n            del self.map[lru.k]\n        node = Node(key, value)\n        self.map[key] = node\n        self._insert_front(node)",
      code_cpp: "class LRUCache {\n    struct Node {\n        int k, v;\n        Node *prev, *next;\n        Node(int k = 0, int v = 0) : k(k), v(v), prev(nullptr), next(nullptr) {}\n    };\n\n    int cap;\n    unordered_map<int, Node*> mp;\n    Node *head, *tail;\n\n    void remove(Node* node) {\n        node->prev->next = node->next;\n        node->next->prev = node->prev;\n    }\n\n    void insertFront(Node* node) {\n        node->next = head->next;\n        node->prev = head;\n        head->next->prev = node;\n        head->next = node;\n    }\n\npublic:\n    LRUCache(int capacity) : cap(capacity) {\n        head = new Node();\n        tail = new Node();\n        head->next = tail;\n        tail->prev = head;\n    }\n\n    int get(int key) {\n        auto it = mp.find(key);\n        if (it == mp.end()) return -1;\n        Node* node = it->second;\n        remove(node);\n        insertFront(node);\n        return node->v;\n    }\n\n    void put(int key, int value) {\n        auto it = mp.find(key);\n        if (it != mp.end()) {\n            Node* node = it->second;\n            node->v = value;\n            remove(node);\n            insertFront(node);\n            return;\n        }\n        if ((int)mp.size() == cap) {\n            Node* lru = tail->prev;\n            remove(lru);\n            mp.erase(lru->k);\n            delete lru;\n        }\n        Node* node = new Node(key, value);\n        mp[key] = node;\n        insertFront(node);\n    }\n};",
      time_complexity: "O(1) average for get and put",
      space_complexity: "O(capacity) — stored nodes and map"
    }
  },
  {
    id: 460,
    title: "LFU Cache",
    concept: "Linked Lists",
    subtopic: "Merging",
    difficulty: "Hard",
    leetcode_url: "https://leetcode.com/problems/lfu-cache/",
    description_summary: "Design a Least Frequently Used cache (evicting LRU on frequency ties) with O(1) get and put.",
    solution: {
      intuition: "Keep a separate Doubly Linked List (LRU bucket) for each frequency count! Maintain key->node, freq->DLL, and min_freq. Accessing a key promotes its node from bucket f to bucket f+1 in O(1).",
      approach: "Frequency-indexed OrderedDicts / doubly linked lists achieve O(1) get and put.",
      code: "from collections import defaultdict, OrderedDict\n\nclass LFUCache:\n    def __init__(self, capacity: int):\n        self.cap = capacity\n        self.vals = {}\n        self.freqs = {}\n        self.buckets = defaultdict(OrderedDict)\n        self.min_f = 0\n\n    def _touch(self, key):\n        f = self.freqs[key]\n        del self.buckets[f][key]\n        if not self.buckets[f] and f == self.min_f:\n            self.min_f += 1\n        self.freqs[key] = f + 1\n        self.buckets[f + 1][key] = None\n\n    def get(self, key: int) -> int:\n        if key not in self.vals:\n            return -1\n        self._touch(key)\n        return self.vals[key]\n\n    def put(self, key: int, value: int) -> None:\n        if self.cap == 0:\n            return\n        if key in self.vals:\n            self.vals[key] = value\n            self._touch(key)\n            return\n        if len(self.vals) == self.cap:\n            evict_k, _ = self.buckets[self.min_f].popitem(last=False)\n            del self.vals[evict_k]\n            del self.freqs[evict_k]\n        self.vals[key] = value\n        self.freqs[key] = 1\n        self.buckets[1][key] = None\n        self.min_f = 1",
      code_cpp: "class LFUCache {\n    int cap, minF = 0;\n    unordered_map<int, int> vals, freqs;\n    unordered_map<int, list<int>> buckets;\n    unordered_map<int, list<int>::iterator> iters;\n\n    void touch(int key) {\n        int f = freqs[key];\n        buckets[f].erase(iters[key]);\n        if (buckets[f].empty() && f == minF) minF++;\n        freqs[key] = f + 1;\n        buckets[f + 1].push_back(key);\n        iters[key] = prev(buckets[f + 1].end());\n    }\n\npublic:\n    LFUCache(int capacity) : cap(capacity) {}\n\n    int get(int key) {\n        if (!vals.count(key)) return -1;\n        touch(key);\n        return vals[key];\n    }\n\n    void put(int key, int value) {\n        if (cap == 0) return;\n        if (vals.count(key)) {\n            vals[key] = value;\n            touch(key);\n            return;\n        }\n        if ((int)vals.size() == cap) {\n            int evictK = buckets[minF].front();\n            buckets[minF].pop_front();\n            vals.erase(evictK);\n            freqs.erase(evictK);\n            iters.erase(evictK);\n        }\n        vals[key] = value;\n        freqs[key] = 1;\n        buckets[1].push_back(key);\n        iters[key] = prev(buckets[1].end());\n        minF = 1;\n    }\n};",
      time_complexity: "O(1) average for get and put",
      space_complexity: "O(capacity) — maps and frequency buckets"
    }
  },
  {
    id: 876,
    title: "Middle of the Linked List",
    concept: "Linked Lists",
    subtopic: "Fast/slow pointers",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/middle-of-the-linked-list/",
    description_summary: "Return the middle node of a singly linked list (the second middle node if length is even).",
    solution: {
      intuition: "When fast moves 2 nodes for every 1 node slow moves, slow arrives right at the midpoint the moment fast reaches the end.",
      approach: "Single-pass fast/slow pointer traversal in O(N) time and O(1) space.",
      code: "def middleNode(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n    return slow",
      code_cpp: "ListNode* middleNode(ListNode* head) {\n    ListNode* slow = head;\n    ListNode* fast = head;\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n    }\n    return slow;\n}",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 2095,
    title: "Delete the Middle Node of a Linked List",
    concept: "Linked Lists",
    subtopic: "Fast/slow pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/",
    description_summary: "Delete the middle node (floor(n / 2) indexed) of a linked list and return the head.",
    solution: {
      intuition: "Start fast two steps ahead (at head.next.next) so slow stops one node BEFORE the middle node—allowing immediate unlinking via slow.next = slow.next.next.",
      approach: "Single-pass fast/slow with head-start avoids tracking a separate prev pointer.",
      code: "def deleteMiddle(head):\n    if not head or not head.next:\n        return None\n    slow, fast = head, head.next.next\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n    slow.next = slow.next.next\n    return head",
      code_cpp: "ListNode* deleteMiddle(ListNode* head) {\n    if (!head || !head->next) return nullptr;\n    ListNode* slow = head;\n    ListNode* fast = head->next->next;\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n    }\n    slow->next = slow->next->next;\n    return head;\n}",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 19,
    title: "Remove Nth Node From End of List",
    concept: "Linked Lists",
    subtopic: "Fast/slow pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    description_summary: "Remove the nth node from the end of a linked list in a single pass.",
    solution: {
      intuition: "Maintain a fixed gap of n nodes between fast and slow (starting at a dummy node). When fast hits the end, slow sits directly before the target node to delete.",
      approach: "Dummy node + fixed-gap two pointers executes in one pass.",
      code: "def removeNthFromEnd(head, n):\n    dummy = ListNode(0, head)\n    slow = fast = dummy\n    for _ in range(n + 1):\n        fast = fast.next\n    while fast:\n        slow = slow.next\n        fast = fast.next\n    slow.next = slow.next.next\n    return dummy.next",
      code_cpp: "ListNode* removeNthFromEnd(ListNode* head, int n) {\n    ListNode dummy(0, head);\n    ListNode* slow = &dummy;\n    ListNode* fast = &dummy;\n    for (int i = 0; i <= n; ++i) fast = fast->next;\n    while (fast) {\n        slow = slow->next;\n        fast = fast->next;\n    }\n    slow->next = slow->next->next;\n    return dummy.next;\n}",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 1721,
    title: "Swapping Nodes in a Linked List",
    concept: "Linked Lists",
    subtopic: "Fast/slow pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/swapping-nodes-in-a-linked-list/",
    description_summary: "Swap the values of the kth node from the beginning and the kth node from the end.",
    solution: {
      intuition: "Walk fast k - 1 steps to land on the kth node from start and save it as left. Now start right at head and march fast and right together until fast reaches the tail—right lands on the kth node from the end!",
      approach: "Single-pass two-pointer gap finds both nodes and swaps their values.",
      code: "def swapNodes(head, k):\n    fast = head\n    for _ in range(k - 1):\n        fast = fast.next\n    left = fast\n    right = head\n    while fast.next:\n        fast = fast.next\n        right = right.next\n    left.val, right.val = right.val, left.val\n    return head",
      code_cpp: "ListNode* swapNodes(ListNode* head, int k) {\n    ListNode* fast = head;\n    for (int i = 0; i < k - 1; ++i) fast = fast->next;\n    ListNode* left = fast;\n    ListNode* right = head;\n    while (fast->next) {\n        fast = fast->next;\n        right = right->next;\n    }\n    swap(left->val, right->val);\n    return head;\n}",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 83,
    title: "Remove Duplicates from Sorted List",
    concept: "Linked Lists",
    subtopic: "Fast/slow pointers",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/remove-duplicates-from-sorted-list/",
    description_summary: "Delete all duplicates from a sorted linked list so each element appears only once.",
    solution: {
      intuition: "Whenever cur.next has the same value as cur, skip cur.next by rewiring cur.next = cur.next.next; otherwise step cur forward.",
      approach: "Single-pass adjacent duplicate skipping in O(N) time and O(1) space.",
      code: "def deleteDuplicates(head):\n    cur = head\n    while cur and cur.next:\n        if cur.val == cur.next.val:\n            cur.next = cur.next.next\n        else:\n            cur = cur.next\n    return head",
      code_cpp: "ListNode* deleteDuplicates(ListNode* head) {\n    ListNode* cur = head;\n    while (cur && cur->next) {\n        if (cur->val == cur->next->val) {\n            cur->next = cur->next->next;\n        } else {\n            cur = cur->next;\n        }\n    }\n    return head;\n}",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 82,
    title: "Remove Duplicates from Sorted List II",
    concept: "Linked Lists",
    subtopic: "Fast/slow pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/",
    description_summary: "Delete ALL nodes that have duplicate numbers in a sorted list, leaving only distinct numbers.",
    solution: {
      intuition: "Use a dummy head and track prev (last confirmed unique node). Whenever cur starts a run of identical values (cur.val == cur.next.val), advance cur past the entire run and bypass it with prev.next = cur.next.",
      approach: "Dummy sentinel + lookahead duplicate run skipping in O(N) time and O(1) space.",
      code: "def deleteDuplicates(head):\n    dummy = ListNode(0, head)\n    prev = dummy\n    cur = head\n    while cur:\n        if cur.next and cur.val == cur.next.val:\n            val = cur.val\n            while cur and cur.val == val:\n                cur = cur.next\n            prev.next = cur\n        else:\n            prev = cur\n            cur = cur.next\n    return dummy.next",
      code_cpp: "ListNode* deleteDuplicates(ListNode* head) {\n    ListNode dummy(0, head);\n    ListNode* prev = &dummy;\n    ListNode* cur = head;\n    while (cur) {\n        if (cur->next && cur->val == cur->next->val) {\n            int val = cur->val;\n            while (cur && cur->val == val) cur = cur->next;\n            prev->next = cur;\n        } else {\n            prev = cur;\n            cur = cur->next;\n        }\n    }\n    return dummy.next;\n}",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — in-place"
    }
  },
  {
    id: 203,
    title: "Remove Linked List Elements",
    concept: "Linked Lists",
    subtopic: "Fast/slow pointers",
    difficulty: "Easy",
    leetcode_url: "https://leetcode.com/problems/remove-linked-list-elements/",
    description_summary: "Remove all nodes from a linked list whose value equals val.",
    solution: {
      intuition: "Attach a dummy sentinel before head so deleting the head node uses the exact same logic as deleting any middle node: if cur.next.val == val, bypass cur.next.",
      approach: "Dummy node traversal in O(N) time and O(1) space.",
      code: "def removeElements(head, val):\n    dummy = ListNode(0, head)\n    cur = dummy\n    while cur.next:\n        if cur.next.val == val:\n            cur.next = cur.next.next\n        else:\n            cur = cur.next\n    return dummy.next",
      code_cpp: "ListNode* removeElements(ListNode* head, int val) {\n    ListNode dummy(0, head);\n    ListNode* cur = &dummy;\n    while (cur->next) {\n        if (cur->next->val == val) {\n            cur->next = cur->next->next;\n        } else {\n            cur = cur->next;\n        }\n    }\n    return dummy.next;\n}",
      time_complexity: "O(N) — single pass",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 237,
    title: "Delete Node in a Linked List",
    concept: "Linked Lists",
    subtopic: "Fast/slow pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/delete-node-in-a-linked-list/",
    description_summary: "Delete a non-tail node given direct access ONLY to that node (not head).",
    solution: {
      intuition: "Without the previous node, you cannot unlink node itself—instead, copy the next node's value into node and unlink the next node!",
      approach: "O(1) value copy and next-node bypass.",
      code: "def deleteNode(node):\n    node.val = node.next.val\n    node.next = node.next.next",
      code_cpp: "void deleteNode(ListNode* node) {\n    node->val = node->next->val;\n    node->next = node->next->next;\n}",
      time_complexity: "O(1) — two pointer/value assignments",
      space_complexity: "O(1) — constant space"
    }
  },
  {
    id: 2130,
    title: "Maximum Twin Sum of a Linked List",
    concept: "Linked Lists",
    subtopic: "Fast/slow pointers",
    difficulty: "Medium",
    leetcode_url: "https://leetcode.com/problems/maximum-twin-sum-of-a-linked-list/",
    description_summary: "In an even-length linked list, find the maximum sum of twin pairs (node i and node n - 1 - i).",
    solution: {
      intuition: "Find the middle with fast/slow pointers, reverse the second half in-place, then walk both halves side by side summing twin pairs.",
      approach: "Midpoint + second-half reversal achieves O(N) time and O(1) space.",
      code: "def pairSum(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n    prev = None\n    while slow:\n        nxt = slow.next\n        slow.next = prev\n        prev = slow\n        slow = nxt\n    best = 0\n    while prev:\n        best = max(best, head.val + prev.val)\n        head = head.next\n        prev = prev.next\n    return best",
      code_cpp: "int pairSum(ListNode* head) {\n    ListNode* slow = head;\n    ListNode* fast = head;\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n    }\n    ListNode* prev = nullptr;\n    while (slow) {\n        ListNode* nxt = slow->next;\n        slow->next = prev;\n        prev = slow;\n        slow = nxt;\n    }\n    int best = 0;\n    while (prev) {\n        best = max(best, head->val + prev->val);\n        head = head->next;\n        prev = prev->next;\n    }\n    return best;\n}",
      time_complexity: "O(N) — linear traversal",
      space_complexity: "O(1) — in-place"
    }
  }
);
