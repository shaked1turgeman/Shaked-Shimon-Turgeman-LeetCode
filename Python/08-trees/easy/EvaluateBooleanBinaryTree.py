# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right
class Solution:
    # Time = O(n)   ,   Space = O(h)
    def evaluateTree(self, root: TreeNode | None) -> bool:
        if(root.val == 0): return False
        elif(root.val == 1): return True
        l = self.evaluateTree(root.left)
        r = self.evaluateTree(root.right)
        if(root.val == 2): return l or r
        else: return l and r
