class Solution:
    # Time = O(log(n))   ,   Space = O(1)
    def maximumCount(self, nums: list[int]) -> int:
        n = len(nums)
        l, r = 0, n
        while r > l:
            mid = l + (r - l) // 2
            if nums[mid] >= 0: r = mid
            else: l = mid + 1
        low, l, r = l, 0, n
        while r > l:
            mid = l + (r - l) // 2
            if nums[mid] > 0: r = mid
            else: l = mid + 1
        up = l
        return max(low , len(nums) - up)
