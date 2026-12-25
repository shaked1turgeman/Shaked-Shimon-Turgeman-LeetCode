import heapq
class Solution:
    # Time = O(n log n)   ,   Space = O(n)
    def getOrder(self, tasks: list[list[int]]) -> list[int]:
        arr = [(start, duration, i) for i, (start, duration) in enumerate(tasks)]
        arr.sort(key=lambda x: x[0])
        t, i, h, res = 0, 0, [], []
        while i < len(arr) or h:
            if not h:   t = max(t, arr[i][0])
            while i < len(arr) and arr[i][0] <= t:
                heapq.heappush(h, (arr[i][1], arr[i][2]))
                i += 1
            if h: 
                t1, j = heapq.heappop(h)
                t += t1
                res.append(j)
        return res
