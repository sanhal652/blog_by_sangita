import React from 'react'
import {Container, PostForm} from  '../components'
function AddPost() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <Container>
            <PostForm />
        </Container>
    </div>
  )
}

export default AddPost