/**
 * @param {string[]} dictionary
 * @param {string} sentence
 * @return {string}
 */
var replaceWords = function(dictionary, sentence) {
    let dict = new WordDictionary() , res = "" , i = 0;
    for(const word of dictionary)   dict.addWord(word);
    while(i < sentence.length){
        let curr = dict;
        while(!curr.isEnd && i < sentence.length && sentence[i] !== " "){
            if(!curr.children.has(sentence[i])){
                while(i < sentence.length && sentence[i] !== " "){
                    res += sentence[i];
                    i++;
                }
            }
            else{
                curr = curr.children.get(sentence[i]);
                res += sentence[i];
                i++;
            }
        }
        while(i < sentence.length && sentence[i] !== " ")   i++;
        i++;
        if(i < sentence.length) res += " "
    }
    return res;
};

var WordDictionary = function() {
    this.children = new Map();
    this.isEnd = false;
};

WordDictionary.prototype.addWord = function(word) {
    let i = 0 , curr = this;
    while(i < word.length){
        if(!curr.children.has(word[i])) curr.children.set(word[i],new WordDictionary());
        curr = curr.children.get(word[i]);
        i++;
    }
    curr.isEnd = true;
};
