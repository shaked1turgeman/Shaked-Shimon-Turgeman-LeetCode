# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next
class Solution:
    # Time = O(n)   ,   Space = O(1)
    def pairSum(self, head: ListNode | None) -> int:
        x, i, j = head, 0, 0
        # count the length
        while x:
            i += 1
            x = x.next
        x = head 
        #   finding the mid
        while j < i//2:
            x = x.next
            j += 1
        # reverse the seconed half
        curr, prev, next_node = x, None, None
        while curr:
            next_node = curr.next
            curr.next = prev
            prev = curr
            curr = next_node
        res, y, x = 0, head, prev
        while x:
            res = max(x.val + y.val , res)
            x = x.next
            y = y.next
        return res
