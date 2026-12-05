/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {
    let trie = new Trie() , res = "";
    for(const str of strs)    trie.insert(str);
    let curr = trie.root
    while (curr.children.size === 1 && !curr.isEnd){
        const [x, nextNode] = curr.children.entries().next().value;
        res += x;
        curr = nextNode;
    }
    return res;
};

class Trie {
    constructor() {
        this.root = new TrieNode();
    }

    insert(word) {
        let node = this.root;

        for (const char of word) {
            if (!node.children.has(char)) {
                node.children.set(char, new TrieNode());
            }
            node = node.children.get(char);
        }

        node.isEnd = true;
    }
}

class TrieNode {
    constructor() {
        this.children = new Map();
        this.isEnd = false;
    }
}
