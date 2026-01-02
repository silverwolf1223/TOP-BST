const node = function(value, left = null, right = null){
    this.value = value;
    this.left = left;
    this.right = right;

    this.sort = function(val){
        if(val > value){
            if(this.right != null) this.right.sort(val);
            else {this.right = new node(val)}
        }
        if(val < value){
            if(this.left != null) this.left.sort(val);
            else {this.left = new node(val)}
        }
    }
}

const Tree = function(){
    this.root = null;

    this.buildTree = function(arr){
        arr.sort((a, b) => a - b);
        for(let i = 0; i < arr.length - 1; i++){
            if(arr[i] == arr[i + 1]){
                arr.splice(i, 1);
            }
        }
        this.root = buildTreeRecur(arr, 0, arr.length - 1);
        return this.root;
    }

    this.toArray = function(startNode){
        let q = [startNode];
        let arr = [];
        while(q.length > 0){
            let currNode = q[0]
            if(currNode.left != null) q.push(currNode.left);
            if(currNode.right != null) q.push(currNode.right);
            arr.push(currNode.value);
            q.splice(0, 1);
        }
        return arr;
    }

    this.insert = function(val){
        let array = this.toArray(this.root);
        array.push(val)
        this.buildTree(array);
    }

    this.find = function(val){
        currNode = this.root;
        while(currNode.value != val){
            if(val > currNode.value && currNode.right != null) currNode = currNode.right;
            else if(val < currNode.value && currNode.left != null) currNode = currNode.left;
            else{return 'not found'}
        }
        return currNode;
    }
}

const buildTreeRecur = function(arr, start, end){
    if(start > end) return null;

    let mid = start + Math.floor((end - start) / 2);
    let rt = new node(arr[mid]);

    rt.left = buildTreeRecur(arr, start, mid - 1);
    rt.right = buildTreeRecur(arr, mid + 1, end);

    return rt;
}

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};

const test = new Tree();

test.buildTree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);

prettyPrint(test.root);

test.insert(12)

prettyPrint(test.root);

console.log(test.find(13))