# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next
class Solution:
    # Time = O(n + k)   ,   Space = O(k)
    def splitListToParts(self, head: ListNode | None, k: int) -> list[ListNode | None]:
        res, n, curr = [], 0, head
        while curr:
            n += 1
            curr = curr.next
        size = n // k
        remainder = n % k
        x = head
        while k:
            i, y, p = 0, x, x
            if  remainder: 
                i -= 1
                remainder -= 1
            while x and i < size:
                p = x
                x = x.next
                i += 1
            if p:   p.next = None
            res.append(y)
            k -= 1
        return res
