// Time = O(m * n)   ,   Space = O(m + n)
/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var multiply = function(num1, num2) {
    if(num1 === "0" || num2 === "0")    return "0";
    let m = num1.length , n = num2.length , res = new Array(m + n).fill(0) , s = "";
    for(let i = m - 1; i >= 0; i--){
        for(let j = n - 1; j >= 0; j--){
            const sum = res[i + j + 1] + num1[i] * num2[j];
            res[i + j + 1] = sum % 10;
            res[i + j] += Math.floor(sum / 10);
        }
    }
    let h = 0;
    while (h < res.length && res[h] === 0) h++; 
    while(h < res.length)   {s += res[h];    h++;}
    return s;
};
