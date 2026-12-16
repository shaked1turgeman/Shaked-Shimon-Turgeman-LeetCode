class Solution:
    # Time = O(n)   ,   Space = O(1)
    def minimumRecolors(self, blocks: str, k: int) -> int:
        c, l, r, m = 0, 0, k, len(blocks)
        for i in range (k):   
            if blocks[i] == "B":   c += 1
        m = min(m , k - c)
        while r < len(blocks):
            if blocks[r] == "B":    c += 1
            if blocks[l] == "B":    c -= 1
            l += 1
            r += 1
            m = min(m , k - c)
        return m
