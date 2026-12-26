class Solution:
    # Time = O(4**n)   ,   Space = O(n)
    def makesquare(self, matchsticks: list[int]) -> bool:
        s, sides = sum(matchsticks), [0] * 4
        if  s % 4 != 0 or len(matchsticks) < 4 or max(matchsticks) > s // 4:    return False
        matchsticks.sort(reverse=True)
        return self.backtracking(matchsticks, 0, sides, s // 4)


    def backtracking(self, matchsticks: list[int], i: int, sides: list[int], s: int) -> bool:
        if i == len(matchsticks): return True
        for j in range(4):
            if sides[j] + matchsticks[i] <= s: 
                sides[j] += matchsticks[i]
                if self.backtracking(matchsticks, i + 1, sides, s):
                    return True
                sides[j] -= matchsticks[i]
        return False
