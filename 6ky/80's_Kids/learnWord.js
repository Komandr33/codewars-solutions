function Robot() {
    this.knownWords = new Set();
}

Robot.prototype.learnWord = function(word) {
    if (typeof word !== 'string' || word.length === 0 || !/^[a-zA-Z]+$/.test(word)) {
        return "I do not understand the input";
    }

    const lowerWord = word.toLowerCase();

    if (this.knownWords.has(lowerWord)) {
        return `I already know the word ${word}`;
    } else {
        this.knownWords.add(lowerWord);
        return `Thank you for teaching me ${word}`;
    }
};