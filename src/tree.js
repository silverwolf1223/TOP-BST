export const node = function(value, left = null, right = null){
    this.value = value;
    this.left = left;
    this.right = right;

    //used for insert function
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

    //returns number of children
    this.children = function(){
        let count = 0;
        if(this.left != null) count++;
        if(this.right != null) count++;

        return count;
    }
}

export const Tree = function(){
    this.root = null;

    this.buildTree = function(arr){
        arr.sort((a, b) => a - b);
        for(let i = 0; i < arr.length - 1; i++){
            if(arr[i] == arr[i + 1]){
                arr.splice(i, 1);
            }
        }
        this.root = this.buildTreeRecur(arr, 0, arr.length - 1);
        return this.root;
    }
    
    this.buildTreeRecur = function(arr, start, end){
        if(start > end) return null;

        let mid = start + Math.floor((end - start) / 2);
        let rt = new node(arr[mid]);

        rt.left = this.buildTreeRecur(arr, start, mid - 1);
        rt.right = this.buildTreeRecur(arr, mid + 1, end);

        return rt;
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
        this.root.sort(val)
    }

    this.delete = function(val){
        let node = this.find(val)
        if(node == null) return;

        if(node.children() == 0){
            let leadingNode = this.findLeadingNode(val);
            if(leadingNode.value > val) leadingNode.left = null;
            else if(leadingNode.value < val) leadingNode.right = null;
        }

        else if(node.children() == 1){
            if(node.left != null){ 
                let tempVal = node.left.value;
                this.delete(node.left.value);
                node.value = tempVal;
            }
            else if(node.right != null){
                let tempVal = node.right.value;
                this.delete(node.right.value);
                node.value = tempVal;
            }
        }

        else if(node.children() == 2){
            let newNode = node.right;
            while(newNode.left != null){
                newNode = newNode.left
            }
            let tempVal = newNode.value;
            this.delete(newNode.value);
            node.value = tempVal;
        }
    }

    this.find = function(val){
        let currNode = this.root;
        while(currNode.value != val){
            if(val > currNode.value && currNode.right != null) currNode = currNode.right;
            else if(val < currNode.value && currNode.left != null) currNode = currNode.left;
            else{return null}
        }
        return currNode;
    }

    this.findLeadingNode = function(val){
        let currNode = this.root;
        let leadingNode = null;
        while(currNode.value != val){
            leadingNode = currNode;
            if(val > currNode.value && currNode.right != null) currNode = currNode.right;
            else if(val < currNode.value && currNode.left != null) currNode = currNode.left;
            else{return null}
        }
        return leadingNode
    }

    //breath first
    this.levelOrderForEach = function(func){
        if(typeof func !== 'function') throw new Error('callback function required')
        let q = [this.root];
        while(q.length > 0){
            let currNode = q[0];
            if(currNode.left != null) q.push(currNode.left);
            if(currNode.right != null) q.push(currNode.right);

            func(currNode);

            q.splice(0, 1);
        }
    }

    //depth first
    this.inOrderForEach = function(func, node = this.root){
        if(typeof func !== 'function') throw new Error('callback function required')
        if(node.left != null) this.inOrderForEach(func, node.left);
        func(node);
        if(node.right != null) this.inOrderForEach(func, node.right);
    }

    this.preOrderForEach = function(func, node = this.root){
        if(typeof func !== 'function') throw new Error('callback function required')
        func(node);
        if(node.left != null) this.preOrderForEach(func, node.left);
        if(node.right != null) this.preOrderForEach(func, node.right);
    }

    this.postOrderForEach = function(func, node = this.root){
        if(typeof func !== 'function') throw new Error('callback function required')
        if(node.left != null) this.postOrderForEach(func, node.left);
        if(node.right != null) this.postOrderForEach(func, node.right);
        func(node);
    }

    //from root to node
    this.depth = function(val){
        let count = 1;
        let currNode = this.root;
        while(currNode.value != val){
            if(currNode.left == null && currNode.right == null) return null;
            if(currNode.value < val){
                currNode = currNode.right;
                count++;
            }
            else if(currNode.value > val){
                currNode = currNode.left;
                count++;
            }
        }
        return count;
    }

    //from node to leaf
    this.height = function(node){
        if(Number.isInteger(node)) node = this.find(node);
        if(node == null) return null;
        let count = 0;
        let count2 = 0;

        if(node.children() == 0) return 0;
        if(node.left != null) count = this.height(node.left);
        if(node.right != null) count2 = this.height(node.right);

        return Math.max(count, count2) + 1;
    }

    this.isBalanced = function(){
        let maxHeight = 0;
        let minHeight = 0;

        this.levelOrderForEach((node) => {
            if(node.children() == 0) {
                if(minHeight == 0) minHeight = this.depth(node.value);
                maxHeight = Math.max(maxHeight, this.depth(node.value));
                minHeight = Math.min(minHeight, this.depth(node.value));
            }
        });


        console.log(maxHeight)
        console.log(minHeight)
        if(maxHeight - minHeight > 1){
            return false;
        }
        return true;
    }

    this.rebalance = function(){
        let arr = this.toArray(this.root);
        this.buildTree(arr)
    }
}


export const prettyPrint = (node, prefix = '', isLeft = true) => {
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