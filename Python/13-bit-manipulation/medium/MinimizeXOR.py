class Solution:
    # Time = O(log(max(num1, num2)))   ,   Space = O(1)
    def minimizeXor(self, num1: int, num2: int) -> int:
        c1 = num1.bit_count()
        c2 = num2.bit_count()
        if c1 == c2:    return num1
        x, mask = num1, 1
        while c1 > c2:
            if x & mask:  
                x &= ~mask
                c1 -= 1
            mask <<= 1
        while c1 < c2:
            if not x & mask:  
                x |= mask
                c1 += 1
            mask <<= 1
        return x
