class Solution:
    # Time = O(n log n)   ,   Space = O(n)
    def removeCoveredIntervals(self, intervals: list[list[int]]) -> int:
        intervals.sort(key=lambda x: (x[0], -x[1]))
        prev, c = intervals[0][1], 0
        for i in range(1 , len(intervals)):
            if intervals[i][1] <= prev:     c += 1
            else:   prev = intervals[i][1]
        return len(intervals) - c
