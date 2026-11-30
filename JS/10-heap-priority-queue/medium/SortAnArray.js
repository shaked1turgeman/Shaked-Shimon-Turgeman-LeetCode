// Time: O(n log n)   ,   Space: O(1)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArray = function(nums) {
    const n = nums.length;
    // Build Max Heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(nums, n, i);

    for (let i = nums.length - 1; i > 0; i--) {
        [nums[0], nums[i]] = [nums[i], nums[0]];
        heapify(nums, i, 0);
    }
    return nums;
};

function heapify(nums, heapSize, i) {
    while (true) {
        let largest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;

        if (left < heapSize && nums[left] > nums[largest])     largest = left;
        if (right < heapSize && nums[right] > nums[largest])     largest = right;
        if (largest === i) break;
        [nums[i], nums[largest]] = [nums[largest], nums[i]];
        i = largest;
    }
}
