var buildTree = function(inorder, postorder) {
    const map=new Map();
    let postIndex;
    for(let i=0; i<inorder.length; i++){
        map.set(inorder[i],i);
    }
    postIndex=inorder.length-1;
    return build(postorder,0,inorder.length-1);
    function build(postorder,left,right){
        if(left>right){
            return null;
        }
        const root= new TreeNode(postorder[postIndex--]);
        let inIndex=map.get(root.val);
        root.right=build(postorder,inIndex+1,right);
        root.left=build(postorder,left,inIndex-1);
        return root;
    }
};