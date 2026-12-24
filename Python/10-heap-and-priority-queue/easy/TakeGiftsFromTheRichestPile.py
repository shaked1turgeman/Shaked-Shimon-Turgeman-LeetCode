from math import isqrt
import heapq
class Solution:
    # Time = O(n + k * log n)   ,   Space = O(n)
    def pickGifts(self, gifts: List[int], k: int) -> int:
        heap = [-x for x in gifts]
        heapq.heapify(heap)
        for i in range(k):
            maximum = -heapq.heappop(heap)
            heapq.heappush(heap, -isqrt(maximum))
        return -sum(heap)
