import {node, Tree, prettyPrint} from "./tree.js";


const test = new Tree();

test.buildTree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 99, 23, 46, 5, 13, 12, 76, 34]);

console.log(test.isBalanced());

console.log("level order \n");
test.levelOrderForEach((node) => {
    console.log(node.value)
})

console.log("pre order \n");
test.preOrderForEach((node) => {
    console.log(node.value)
})

console.log("post order \n");
test.postOrderForEach((node) => {
    console.log(node.value)
})

console.log("in order \n");
test.inOrderForEach((node) => {
    console.log(node.value)
})

test.insert(32)

test.insert(45)

test.insert(62)

test.insert(57)

test.insert(93)

console.log(test.isBalanced());

test.rebalance();

console.log(test.isBalanced());

console.log("level order \n");
test.levelOrderForEach((node) => {
    console.log(node.value)
})

console.log("pre order \n");
test.preOrderForEach((node) => {
    console.log(node.value)
})

console.log("post order \n");
test.postOrderForEach((node) => {
    console.log(node.value)
})

console.log("in order \n");
test.inOrderForEach((node) => {
    console.log(node.value)
})

console.log("\n\nTree:\n")

prettyPrint(test.root);