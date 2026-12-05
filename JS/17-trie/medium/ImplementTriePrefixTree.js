// insert:     Time O(L), Space O(L) for new nodes
// search:     Time O(L), Space O(1)
// startsWith: Time O(L), Space O(1)
/** 
 * Your Trie object will be instantiated and called as such:
 * var obj = new Trie()
 * obj.insert(word)
 * var param_2 = obj.search(word)
 * var param_3 = obj.startsWith(prefix)
 */
var Trie = function() {
    this.children = new Map();
    this.isEnd = false;
};

/** 
 * @param {string} word
 * @return {void}
 */
Trie.prototype.insert = function(word) {
    let i = 0 , curr = this;
    while(i < word.length){
        if(!curr.children.has(word[i]))  curr.children.set(word[i], new Trie());
        curr = curr.children.get(word[i]);
        i++;
    }
    curr.isEnd = true;
};

/** 
 * @param {string} word
 * @return {boolean}
 */
Trie.prototype.search = function(word) {
    let i = 0 , curr = this;
    while(i < word.length){
        if(!curr.children.has(word[i])) return false;
        curr = curr.children.get(word[i]);
        i++;
    }
    return curr.isEnd;
};

/** 
 * @param {string} prefix
 * @return {boolean}
 */
Trie.prototype.startsWith = function(prefix) {
    let i = 0 , curr = this;
    while(i < prefix.length){
        if(!curr.children.has(prefix[i])) return false;
        curr = curr.children.get(prefix[i]);
        i++;
    }
    return true;
};
