class Solution:
    # Time = O(log(max(n, k)))   ,   Space = O(1)
    def minChanges(self, n: int, k: int) -> int:
        res = 0
        while n or k:
            if n & 1 == 1 and k & 1 == 0:  res += 1
            elif n & 1 == 0 and k & 1 == 1: return -1
            n >>= 1
            k >>= 1
        return res
