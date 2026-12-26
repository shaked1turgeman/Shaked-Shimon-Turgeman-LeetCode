# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right
class Solution:
    def binaryTreePaths(self, root: TreeNode | None) -> list[str]:
        res = []
        self.backtracking(root,[],res)
        return res

    def backtracking(self, root: TreeNode | None, path: list[int], res: list[str]) -> None:        
        if not root: return 
        path.append(root.val)
        if not root.left and not root.right:   res.append("->".join(map(str, path)))
        else:
            self.backtracking(root.left, path, res)
            self.backtracking(root.right, path, res)
        path.pop()
