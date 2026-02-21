import React, { useState, useEffect } from 'react'
import service from '../Appwrite/configuration'
import { Container, PostCard } from '../components'
import { useSelector,useDispatch } from 'react-redux'
import {setPosts as reduxsetPosts} from '../store/postSlice'

function Home() {
   const posts=useSelector((state)=>state.post.allPosts);
    // Use 'status' to check login state, it's more stable than the full userData object
    const authStatus = useSelector((state) => state.auth.status)
    const dispatch=useDispatch();

    useEffect(() => {
        if (authStatus) {
            service.getPosts([]).then((res) => {
                if (res && res.documents) {
                    dispatch(reduxsetPosts(res.documents))
                }
            })
        } else {
            dispatch(reduxsetPosts([])) // Clear posts if user logs ou
        }
    }, [authStatus,dispatch]) // Re-run as soon as login status flips to true

    // CASE 1: User is not logged in
    if (authStatus === false) {
        return (
            <div className="w-full py-20 text-center bg-[#0f172a]">
                <Container>
                    <h1 className="text-3xl font-extrabold text-white">Login to read posts</h1>
                    <p className="text-slate-400 mt-2">Join the community to see what's new!</p>
                </Container>
            </div>
        )
    }

    // CASE 2: User is logged in but there are actually zero posts in the DB
    if (authStatus === true && posts.length === 0) {
        return (
            <div className="w-full py-20 text-center bg-[#0f172a]">
                <Container>
                    <h1 className="text-3xl font-extrabold text-white">No posts found</h1>
                    <p className="text-slate-400 mt-2">Be the first one to create a post!</p>
                </Container>
            </div>
        )
    }

    // CASE 3: User is logged in and we have posts
    return (
        <div className="w-full py-8">
            <Container>
                <div className="flex flex-wrap">
                    {posts.map((post) => (
                        <div key={post.$id} className="p-2 w-1/4">
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Home