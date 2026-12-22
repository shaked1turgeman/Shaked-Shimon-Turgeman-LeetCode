# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right
class Solution:
    # Time = O(n)   ,   Space = O(h)
    def longestZigZag(self, root: TreeNode | None) -> int:
        return self.dfs(root, 0, 1)


    def dfs(self, root: TreeNode | None, n: int, dirct: int) -> int:
        if not root: return 0
        if dirct == 1:
            return max(n , self.dfs(root.left , n + 1 , 0) , self.dfs(root.right , 1 , 1))
        else:   return max(n , self.dfs(root.left , 1 , 0) , self.dfs(root.right , n+1 , 1))
