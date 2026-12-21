# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next
class Solution:
    # Time = O(n)   ,   Space = O(1)
    def mergeNodes(self, head: ListNode | None) -> ListNode | None:
        x = head
        while x:
            x.val += x.next.val
            x.next = x.next.next
            if not x.next.next: 
                x.next = None 
                break
            if not x.next.val:  x = x.next
        return head
