class Solution:
    # Time = O(n)   ,   Space = O(n)
    def maxWidthRamp(self, nums: list[int]) -> int:
        res, s = 0, []
        for i in range(len(nums)):
            if not s or nums[i] < nums[s[-1]]:      s.append(i)
        for j in range(len(nums) - 1 , -1 , -1):
            while s and nums[j] >= nums[s[-1]]:   
                res = max(res, j - s[-1])
                s.pop()
        return res
