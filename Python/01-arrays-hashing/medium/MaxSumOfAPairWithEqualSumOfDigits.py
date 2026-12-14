class Solution:
    def maximumSum(self, nums: list[int]) -> int:
        res = -1
        s={}
        for x in nums:
            dig=0
            t=x
            while t:
                dig+=t%10
                t//=10
            y = s.get(dig,0)
            if y:
                res = max(x+y,res)
                s[dig] = max(x,y)
            else:   s[dig]=x
        return res
