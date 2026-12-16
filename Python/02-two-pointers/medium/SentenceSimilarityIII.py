class Solution:
    # Time = O(n + m)   ,   Space = O(1)
    def areSentencesSimilar(self, sentence1: str, sentence2: str) -> bool:
        if len(sentence1) == 0 or len(sentence2) == 0:  return True
        if len(sentence1) > len(sentence2):  sentence1, sentence2 = sentence2, sentence1
        i, prefix = 0, 0
        i1, i2, suffix = len(sentence1) - 1, len(sentence2) - 1, 0
        while i < len(sentence1) and i < len(sentence2) and sentence1[i] == sentence2[i]:
            if sentence1[i] == " ": prefix = i
            i += 1
        if i == len(sentence1) and i == len(sentence2): return True
        elif i == len(sentence1) and sentence2[i] == " ": return True
        while i1 >= 0 and i2 >= 0 and sentence1[i1] == sentence2[i2]:
            if sentence1[i1] == " ": suffix = len(sentence1) - i1 - 1
            i1 -= 1
            i2 -= 1
        if i1 == -1 and sentence2[i2] == " ": return True
        return prefix > 0 and suffix > 0 and prefix + suffix >= len(sentence1) - 1
