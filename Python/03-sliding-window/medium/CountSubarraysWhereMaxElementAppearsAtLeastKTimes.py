class Solution:
    # Time = O(n)   ,   Space = O(1)
    def countSubarrays(self, nums: List[int], k: int) -> int:
        d, c, l, res = 0, 0, 0, 0
        d = max(nums)
        for r in range(len(nums)):
            if nums[r] == d:    c += 1
            if c >= k:  res += len(nums) - r
            while c >= k:
                if nums[l] == d: c -= 1
                if c >= k:  res += len(nums) - r
                l += 1
        return res
