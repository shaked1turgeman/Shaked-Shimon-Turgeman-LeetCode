
/** 
 * Your WordDictionary object will be instantiated and called as such:
 * var obj = new WordDictionary()
 * obj.addWord(word)
 * var param_2 = obj.search(word)
 */
var WordDictionary = function() {
    this.children = new Map();
    this.isEnd = false;
};

/** 
 * @param {string} word
 * @return {void}
 */
WordDictionary.prototype.addWord = function(word) {
    let i = 0 , curr = this;
    while(i < word.length){
        if(!curr.children.has(word[i])) curr.children.set(word[i],new WordDictionary());
        curr = curr.children.get(word[i]);
        i++;
    }
    curr.isEnd = true;
};

/** 
 * @param {string} word
 * @return {boolean}
 */
WordDictionary.prototype.search = function(word) {
    let i = 0 , curr = this;
    while(i < word.length){
        if(word[i] === ".") return this.dfs(word, i, curr);
        if(!curr.children.has(word[i])) return false;
        curr = curr.children.get(word[i]);
        i++;
    }
    return curr.isEnd;
};

/** 
 * @param {string, number, WordDictionary} word
 * @return {boolean}
 */
WordDictionary.prototype.dfs = function(word, i, node) {
    while(i < word.length){
        if(word[i] === "."){
            for(const [x,y] of node.children.entries())  
                if (this.dfs(word, i + 1, y)) return true;
            return false;
        }
        else if(!node.children.has(word[i])) return false;
        node = node.children.get(word[i]);
        i++;
    }
    return node.isEnd;
};
