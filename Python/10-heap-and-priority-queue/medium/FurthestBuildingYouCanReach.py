import heapq
class Solution:
    # Time = O(n * log(L + 2))   ,   Space = O(L + 1)
    # n = len(heights)   ,   L = ladders
    def furthestBuilding(self, heights: list[int], bricks: int, ladders: int) -> int:
        h = []
        for i in range(len(heights) - 1):
            x = heights[i + 1] - heights[i]
            if x > 0:
                heapq.heappush(h,x)
                if len(h) > ladders:    bricks -= heapq.heappop(h)
                if bricks < 0:  return i
        return len(heights) - 1
