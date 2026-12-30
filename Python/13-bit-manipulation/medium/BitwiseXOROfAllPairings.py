class Solution:
    # Time = O(n + m)   ,   Space = O(1)
    def xorAllNums(self, nums1: list[int], nums2: list[int]) -> int:
        n, m = len(nums1), len(nums2)
        if not n%2 and not m%2: return 0
        elif n%2 and not m%2:   
            res = 0
            for x in nums2:     res ^= x
            return res
        elif not n%2 and m%2:   
            res = 0
            for x in nums1:     res ^= x
            return res
        else:
            res = 0
            for x in nums1:     res ^= x
            for x in nums2:     res ^= x
            return res
