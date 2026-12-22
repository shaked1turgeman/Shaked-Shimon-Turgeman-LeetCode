# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right
class Solution:
    # Perform simultaneous iterative inorder traversals on both BSTs using two stacks.
    # Each stack stores the path to the next smallest unprocessed node.
    # Compare the top nodes, append the smaller value to the result,
    # and push the leftmost path of its right subtree onto the corresponding stack.
    # This merges both BSTs in sorted order without storing their elements separately.
    # Time = O(n + m)
    # Auxiliary Space = O(h1 + h2)
    # Output Space = O(n + m)
    def getAllElements(self, root1: TreeNode | None, root2: TreeNode | None) -> list[int]:
        res, s1, s2 = [], [], []
        i1, i2 = root1, root2
        while i1:   
            s1.append(i1)
            i1 = i1.left
        while i2:   
            s2.append(i2)
            i2 = i2.left
        while s1 or s2:
            if s1 and s2:
                if s1[-1].val < s2[-1].val:
                    j = s1.pop()
                    res.append(j.val)
                    j = j.right
                    while j:
                        s1.append(j)
                        j = j.left
                else:
                    j = s2.pop()
                    res.append(j.val)
                    j = j.right
                    while j:
                        s2.append(j)
                        j = j.left
            elif s1:
                j = s1.pop()
                res.append(j.val)
                j = j.right
                while j:
                    s1.append(j)
                    j = j.left
            else:
                j = s2.pop()
                res.append(j.val)                
                j = j.right
                while j:
                    s2.append(j)
                    j = j.left
        return res
