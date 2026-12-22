from collections import deque
# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right
class Solution:
    def isEvenOddTree(self, root: TreeNode | None) -> bool:
        q = deque()
        i = 0
        q.append(root)
        while q:
            size = len(q)
            for j in range(size):
                p = q.popleft()
                size -= 1
                if size > 0 and ((i%2==0 and q[0].val<=p.val)or(i%2==1 and q[0].val>=p.val)):   
                    return False
                if i%2 == p.val%2:  return False
                if p.left: q.append(p.left)
                if p.right: q.append(p.right)
            i += 1
        return True
