class Solution:
    # Time = O(n)   ,   Space = O(1)
    def minimumLength(self, s: str) -> int:
        l, r = 0, len(s) - 1
        while r > l and s[l] == s[r]:
            a = s[l]
            while r >= l and a == s[l]:    l += 1
            while r >= l and a == s[r]:    r -= 1
        return r-l+1
