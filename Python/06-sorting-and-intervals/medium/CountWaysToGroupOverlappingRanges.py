class Solution:
    # Time = O(n log n)   ,   Space = O(n)
    def countWays(self, ranges: list[list[int]]) -> int:
        end, c = -1, 0
        ranges.sort(key=lambda x: (x[0], -x[1]))
        for i in range(len(ranges)):
            if ranges[i][0] <= end:    end = max(end, ranges[i][1])
            else:    
                c += 1
                end = ranges[i][1]
        return pow(2, c, 10**9 + 7)
