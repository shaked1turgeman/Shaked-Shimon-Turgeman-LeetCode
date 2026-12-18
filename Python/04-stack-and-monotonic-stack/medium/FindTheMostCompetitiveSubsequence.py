class Solution:
    # Time = O(n)   ,   Space = O(k)
    def mostCompetitive(self, nums: list[int], k: int) -> list[int]:
        n, stack = len(nums), []
        for i in range(len(nums)):
            while len(stack) and len(stack) - 1 + n - i >= k and nums[i] < stack[-1]:
                stack.pop()
            if len(stack) < k: stack.append(nums[i])
        return stack
