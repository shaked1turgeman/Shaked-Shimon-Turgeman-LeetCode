// Time: O(n * log(log(n)))   ,   Space: O(n)
/**
 * @param {number} n
 * @return {number}
 */
var countPrimes = function(n) {
    let prime = new Array(n).fill(true) , res = 0;
    for (let i = 2; i * i < n; i++) {
        if (prime[i]) {
            for(let j = i * i; j < n; j += i)    prime[j] = false;
        }
    }
    for(let i = 2; i < n; i++) if(prime[i]) res++;
    return res;
};
