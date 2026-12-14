class Solution:
    # Time = O(n)   ,   Space = O(n)   ,   n = len(s)
    def makeSmallestPalindrome(self, s: str) -> str:
        l, r = 0, len(s) - 1
        c = list(s)
        while r>l:
            k = min(c[r],c[l])
            c[l] = c[r] = k
            r-=1
            l+=1
        return "".join(c)
