class Solution:
    # Time = O(n)   ,   Space = O(n)
    def maxSubarrayLength(self, nums: List[int], k: int) -> int:
        res, l = 0, 0
        freq = {}
        for r in range (len(nums)):
            freq[nums[r]] = freq.get(nums[r],0) + 1
            while freq[nums[r]] > k: 
                freq[nums[l]] -= 1
                l += 1
            res = max(res , r - l + 1)
        return res                 
