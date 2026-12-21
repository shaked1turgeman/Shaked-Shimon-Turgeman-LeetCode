# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next
class Solution:
    # Time = O(n + m)   ,   Space = O(1)
    def mergeInBetween(self, list1: ListNode, a: int, b: int, list2: ListNode) -> ListNode:
        x, y, i = list1, list1, 0
        while i < b + 1:
            if i < a - 1:   x = x.next
            y = y.next
            i += 1
        x.next = list2
        while x.next:
            x = x.next
        x.next = y        
        return list1
