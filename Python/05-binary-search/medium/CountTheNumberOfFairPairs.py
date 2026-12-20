class Solution:
    def countFairPairs(self, nums: List[int], lower: int, upper: int) -> int:
        c = 0
        nums.sort()
        for i in range(len(nums)):
            l, r = i + 1, len(nums)
            while r > l:
                mid = l + (r - l) // 2
                if lower - nums[i] <= nums[mid]:   r = mid
                else:   l = mid + 1 
            low = l
            l, r = i + 1, len(nums)
            while r > l:
                mid = l + (r - l) // 2
                if nums[mid] > upper - nums[i]:   r = mid
                else:   l = mid + 1 
            c += l - low
        return c
