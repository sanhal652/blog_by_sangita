import React,{useEffect,useState} from 'react'
import { useNavigate } from 'react-router-dom'
import service from '../Appwrite/configuration'
import {Container,PostForm} from '../components'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
function UpdatePost() {
    const[post,setPost]=useState(null)
    const{slug}=useParams();
    const navigate=useNavigate();
    const reduxPost=useSelector((state)=>state.post.allPosts.find((p)=>p.$id===slug));

    useEffect(()=>{
        if(slug)
        {
          if(reduxPost)
          {
            setPost(reduxPost);
            return; // Exit early if we found the post in Redux
          }
          else{
             service.getPost(slug)
             .then((fetchedPost)=>
            {
              if(fetchedPost)
                 setPost(fetchedPost);
                else navigate('/'); // Redirect if post not found
            })
          }
            
        }
        else{
            navigate('/')
        }
    },[slug,navigate,reduxPost])
  return post? (
    <div className="w-full py-8">
      <Container>
        <PostForm post={post} isUpdate={true}/>
      </Container>
    </div>
  ):null
}

export default UpdatePost