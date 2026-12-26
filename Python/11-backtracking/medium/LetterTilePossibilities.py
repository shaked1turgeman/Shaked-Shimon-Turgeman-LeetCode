from collections import Counter
class Solution:
    def numTilePossibilities(self, tiles: str) -> int:
        freq = Counter(tiles)
        return self.backtracking(freq)

    def backtracking(self, freq: dict[str, int]) -> int:
        res = 0
        for c,i in freq.items():
            if i > 0:
                freq[c] -= 1
                res += 1 + self.backtracking(freq)
                freq[c] += 1
        return res
