class Solution:
    # Time = O(log(n))   ,   Space = O(1)
    def hIndex(self, citations: list[int]) -> int:
        n = len(citations)
        l, r = 0, n
        while r > l:
            mid = l + (r - l) // 2
            if citations[mid] >= n - mid:   r = mid
            else:   l = mid + 1    
        return n - l
