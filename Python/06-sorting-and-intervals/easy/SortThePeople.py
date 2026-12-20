class Solution:
    # Time = O(n * log(n))   ,   Space = O(n)
    def sortPeople(self, names: list[str], heights: list[int]) -> list[str]:
        indices = list(range(len(heights)))
        indices.sort(key=lambda i: heights[i], reverse=True)
        return [names[i] for i in indices]
