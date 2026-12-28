class Solution:
    # Time = O(n)   ,   Space = O(n)
    def mostPoints(self, questions: list[list[int]]) -> int:
        i, dp = len(questions) - 1, [0] * (len(questions) + 1)
        while i >= 0:
            skip = dp[i + 1]
            next_index = i + questions[i][1] + 1
            solve = questions[i][0]
            if next_index < len(questions):     solve += dp[next_index]
            dp[i] = max(skip, solve)
            i -= 1
        return dp[0]
