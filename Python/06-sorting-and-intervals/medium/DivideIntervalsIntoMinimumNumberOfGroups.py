class Solution:
    # Time = O(n log n)   ,   Space = O(n)
    def minGroups(self, intervals: list[list[int]]) -> int:
        start, end = [], []
        for i in range(len(intervals)):
            start.append(intervals[i][0])
            end.append(intervals[i][1])
        start.sort()
        end.sort()
        res, c, i, j = 0, 0, 0, 0
        while i < len(intervals) and j < len(intervals):
            if start[i] <= end[j]:
                c += 1
                i += 1
                res = max(res, c)
            else:
                c -= 1
                j += 1
        return res
