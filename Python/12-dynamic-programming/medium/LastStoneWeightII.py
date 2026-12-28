class Solution:
    # Time = O(n * S)   ,   Space = O(S)
    # n = len(stones), S = sum(stones)
    def lastStoneWeightII(self, stones: list[int]) -> int:
        total = sum(stones)
        target = total // 2
        dp = [False] * (target + 1)
        dp[0] = True
        for i in range(len(stones)):
            j = len(dp) - 1
            while j >= stones[i]:
                if dp[j - stones[i]]:
                    dp[j] = True
                j -= 1
        x = 0
        for h in range(len(dp) - 1, -1 , -1):
            if dp[h]:
                x = h
                break
        return total - 2 * x
