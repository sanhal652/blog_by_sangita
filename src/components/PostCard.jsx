// src/components/PostCard.jsx
import React from 'react'
import appwriteService from "../Appwrite/configuration" // Your storage service
import {Link} from 'react-router-dom'
import fileService from '../Appwrite/files'

function PostCard({$id, title, Featured_image}) { // Make sure this matches your DB exactly
    
  return (
    <Link to={`/post/${$id}`}>
        <div className='w-full bg-[#1e293b] rounded-xl p-4 border border-slate-700 h-full'>
            <div className='w-full justify-center mb-4'>
                <img 
                    src={fileService.getFileView(Featured_image)} // Ensure this ID exists
                    alt={title} 
                    className='rounded-xl object-cover aspect-video w-full' 
                />
            </div>
            <h2 className='text-xl font-bold text-white'>{title}</h2>
        </div>
    </Link>
  )
}
export default PostCard;