class Solution(object):
    # Time = O(n)   ,   Space = O(n)
    """
    :type groupSizes: List[int]
    :rtype: List[List[int]]
    """
    def groupThePeople(self, groupSizes):
        groups = {}
        for i in range(len(groupSizes)):
            groups.setdefault(groupSizes[i], []).append(i)
        res = []
        for k,a in groups.items():
            while(a):
                temp = [a.pop() for _ in range(k)]
                res.append(temp)
        return res
