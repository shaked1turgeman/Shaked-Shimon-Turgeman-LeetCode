class Solution:
    # Time = O(n * log(M))   ,   Space = O(1)
    # n = len(candidates), M = max(candidates)
    def largestCombination(self, candidates: list[int]) -> int:
        x, mask, m = 0, 1, max(candidates)
        while mask <= m:
            c = 0
            for i in range(len(candidates)):
                if candidates[i] & mask: c += 1
            x = max(x,c)
            mask <<= 1
        return x
