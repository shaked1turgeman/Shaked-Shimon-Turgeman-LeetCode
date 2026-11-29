/**
 * @param {character[]} tasks
 * @param {number} n
 * @return {number}
 */
var leastInterval = function(tasks, n) {
    const freq = new Array(26).fill(0);
    for (const task of tasks)    freq[task.charCodeAt(0) - 65]++;
    const heap = new MaxPriorityQueue();
    const queue = [];
    let front = 0, t=0;
    for(let i=0; i<26; i++) if(freq[i]!==0)  heap.enqueue(freq[i]); 
    while (heap.size() > 0 || front < queue.length) {
        while (front < queue.length && queue[front][1] <= t) {
            const [remaining, availableAt] = queue[front++];
            heap.enqueue(remaining);
        }
        if (heap.size() > 0) {
            let x = heap.dequeue();
            x--;
            if(x>0) queue.push([x,t+n+1]);
        }
        t++;
    }
    return t;
};
