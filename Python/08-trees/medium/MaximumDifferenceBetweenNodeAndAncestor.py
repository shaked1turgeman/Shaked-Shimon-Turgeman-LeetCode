# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right
class Solution:
    # Time = O(n)   ,   Space = O(h)
    def maxAncestorDiff(self, root: TreeNode | None) -> int:
        return self.dfs(root, root.val, root.val)

    def dfs(self, root: TreeNode | None, minVal: int, maxVal: int) -> int:
        if not root:    return maxVal - minVal
        l = min(root.val , minVal)
        r = max(root.val , maxVal)
        return max(self.dfs(root.left,l,r),self.dfs(root.right,l,r))
