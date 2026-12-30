class Solution:
    # Time = O(log(max(a, b, c)))   ,   Space = O(1)
    def minFlips(self, a: int, b: int, c: int) -> int:
        x = 0
        while a or b or c:
            if not c&1:      x += (a & 1) + (b & 1)
            elif not ((a | b) & 1):     x += 1
            a >>= 1
            b >>= 1
            c >>= 1
        return x
