/**
 * @param {number} turnedOn
 * @return {string[]}
 */
var readBinaryWatch = function(turnedOn) {
    const hourBits = [1, 2, 4, 8];
    const minuteBits = [1, 2, 4, 8, 16, 32];
    let res = [];
    var backtrack = function(start, remaining, hours, minutes){
        if (remaining === 0) {
            if (hours < 12 && minutes < 60)
                res.push(`${hours}:${String(minutes).padStart(2, "0")}`);
            return;
        }
        if (start === 10) return;
        if (start < 4) 
            backtrack(start + 1, remaining - 1,hours + hourBits[start], minutes);
        else    
            backtrack(start + 1, remaining - 1,hours, minutes + minuteBits[start - 4]);
        backtrack(start + 1, remaining, hours, minutes);
    };
    backtrack(0, turnedOn, 0, 0);
    return res;
};
