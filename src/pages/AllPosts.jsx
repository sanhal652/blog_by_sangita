import React,{useEffect} from 'react'
import service from '../Appwrite/configuration'
import { Container,PostCard } from '../components'
import { useDispatch,useSelector } from 'react-redux'
import {setPosts as reduxsetPosts} from '../store/postSlice'
export default function AllPosts() {
const posts=useSelector((state)=>state.post.allPosts);
  const dispatch=useDispatch();
  useEffect(()=>{
    service.getPosts([])
       .then((res) => {
    console.log("Appwrite Response:", res); // Debugging line
    if (res && res.documents) {
      dispatch(reduxsetPosts(res.documents));
       
    }
})
  },[dispatch])

  return (
    <div className="w-full py-8">
      <Container>
        <div className="flex flex-wrap">
          {posts && posts.length>0 ? (posts.map((post) => (
            <div key={post.$id} className="p-2 w-1/4">
              <PostCard {...post}/>
            </div>
          ))):(
            <p className="text-center w-full text-gray-500">No posts available.</p>
          )}
        </div>
      </Container>
    </div>
  )
}
