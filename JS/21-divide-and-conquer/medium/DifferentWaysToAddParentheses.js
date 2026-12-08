/**
 * @param {string} expression
 * @return {number[]}
 */
var diffWaysToCompute = function(expression) {
    const memo = new Map();
    return divideAndConquer(expression, memo);
};

var divideAndConquer = function(exp, memo) {
    if (memo.has(exp)) return memo.get(exp);
    const op = [];
    for(let i = 0; i < exp.length; i++){
        if(exp[i] === "+" || exp[i] === "-" || exp[i] === "*"){
            const l = divideAndConquer(exp.slice(0, i),memo);
            const r = divideAndConquer(exp.slice(i + 1),memo);
            for(let j = 0; j < l.length; j++){
                for(let h = 0; h < r.length; h++){
                    if(exp[i] === "*")  op.push(l[j]*r[h]);
                    else if(exp[i] === "+") op.push(l[j]+r[h]);
                    else    op.push(l[j]-r[h]);
                }   
            } 
        }
    } 
    const result = op.length === 0 ? [Number(exp)] : op;
    memo.set(exp, result);
    return result;
};
