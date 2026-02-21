import { createSlice } from "@reduxjs/toolkit";
const initialState={
    allPosts:[]
}
const postSlice=createSlice({
    name:"post",
    initialState,
    reducers:{
        setPosts:(state,action)=>
        {
            state.allPosts=action.payload;     //This takes the array of posts from Appwrite and saves it to the store.
        },
        addPost:(state,action)=>
        {
           state.allPosts.push(action.payload);  //When a user creates a new post, you push it into the array immediately so the UI updates without a refresh.
        },
        updatePost:(state,action)=>
        {
            const postId=action.payload.$id;
            const index=state.allPosts.findIndex((post)=>post.$id===postId);
            if(index!==-1)
            {
            state.allPosts[index]=action.payload; //When a user edits a post, you find it in the array and update it so the UI reflects the changes immediately.
            }
        },
        deletePost:(state,action)=>
        {
            state.allPosts=state.allPosts.filter((post)=>post.$id!==action.payload); //When a user deletes a post, you filter it out of the array so the UI updates immediately.
        }
    }
})

export const {setPosts, addPost,updatePost,deletePost}=postSlice.actions
export default postSlice.reducer