class Solution:
    # Time = O(n * 2**n)   ,   Space = O(n)
    def maxUniqueSplit(self, s: str) -> int:
        seen = set()
        return self.backtracking(s, 0, seen)

    def backtracking(self, s: str, i: int, seen: set[str]) -> int:
        if i == len(s): return len(seen)
        res = 0
        for j in range(i + 1, len(s) + 1):
            part = s[i:j]
            if part not in seen:
                seen.add(part)
                res = max(res, self.backtracking(s, j, seen))
                seen.remove(part)
        return res
