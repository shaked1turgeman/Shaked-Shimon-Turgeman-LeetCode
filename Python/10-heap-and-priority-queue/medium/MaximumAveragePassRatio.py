import heapq
class Solution:
    # Time = O(n + k * log(n + 1))   ,   Space = O(n)
    # n = len(classes), k = extraStudents
    def maxAverageRatio(self, classes: list[list[int]], extraStudents: int) -> float:
        h = []
        for i in range(len(classes)):
            x1 = classes[i][0] / classes[i][1]
            x2 = (classes[i][0] + 1) / (classes[i][1] + 1)
            h.append((-(x2 - x1), classes[i][0], classes[i][1]))
        heapq.heapify(h)
        while extraStudents:
            avg , p , s = heapq.heappop(h)
            p += 1
            s += 1
            gain = (p + 1) / (s + 1) - p / s
            heapq.heappush(h , (-gain , p , s))
            extraStudents -= 1
        res = 0
        for gain, p, s in h:    res += p / s
        return res / len(classes)
