class Solution:
    # Time = O(n)   ,   Space = O(k)
    def maxSum(self, nums: List[int], m: int, k: int) -> int:
        freq = {}
        total, res, l, r = 0, 0, 0, k
        for i in range(k):  
            total += nums[i]
            freq[nums[i]] = freq.get(nums[i],0) + 1
        if len(freq) >= m: res = max(res,total)
        while r < len(nums):
            freq[nums[r]] = freq.get(nums[r],0) + 1
            total += nums[r]
            total -= nums[l]
            freq[nums[l]] -= 1
            if not freq[nums[l]]:   del freq[nums[l]]
            r += 1
            l += 1
            if len(freq) >= m: res = max(res,total)
        return res
