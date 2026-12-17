class Solution:
    # Time = O(n)   ,   Space = O(1)
    def longestSemiRepetitiveSubstring(self, s: str) -> int:
        l, c, res = 0, 0, 1
        for r in range(1,len(s)):
            if s[r] == s[r - 1]:    c += 1
            while c > 1:
                if s[l] == s[l + 1]:    c -= 1
                l += 1
            res = max(res , r - l + 1)
        return res
