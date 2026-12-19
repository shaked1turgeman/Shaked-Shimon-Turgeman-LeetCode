class Solution:
    # Time = O(n)   ,   Space = O(n)
    def maxSumMinProduct(self, nums: list[int]) -> int:
        res, stack, prefix = 0, [], [0] * (len(nums) + 1)
        for i in range(len(nums)):    prefix[i + 1] = nums[i] + prefix[i] 
        for i in range(len(nums)):
            while stack and nums[stack[-1]] > nums[i]:
                j = stack.pop()
                left = stack[-1] if stack else -1
                right = i
                total = prefix[right] - prefix[left + 1]
                res = max(res , nums[j] * total)
            stack.append(i)
        while stack:
            j = stack.pop()
            left = stack[-1] if stack else -1
            right = len(nums)
            total = prefix[right] - prefix[left + 1]
            res = max(res , nums[j] * total)
        return res % (10**9 + 7)
