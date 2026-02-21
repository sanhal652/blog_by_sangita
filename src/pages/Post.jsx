import React, { useEffect, useState, useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector, useDispatch } from "react-redux";
import service from "../Appwrite/configuration";
import fileService from "../Appwrite/files";
import { deletePost as reduxDeletePost } from "../store/postSlice";

function Post() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // 1. Try to get post from Redux first (Instant)
    const reduxPost = useSelector((state) => 
        state.post.allPosts.find((p) => p.$id === slug)
    );

    // 2. Local state fallback (For page refreshes)
    const [localPost, setLocalPost] = useState(null);

    // 3. Final data source: Priority is Redux, then Local
    const post = reduxPost || localPost;

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = useMemo(() => {
        if (!post || !userData) return false;
        const postAuthorId = String(post.userId);
        const loggedInId = String(userData.$id || userData.userData?.$id);
        return postAuthorId === loggedInId;
    }, [post, userData]);

    useEffect(() => {
        // If we don't have the post in Redux, fetch it from Appwrite
        if (slug && !reduxPost) {
            service.getPost(slug).then((fetchedPost) => {
                if (fetchedPost) setLocalPost(fetchedPost);
                else navigate("/");
            });
        } else if (!slug) {
            navigate("/");
        }
    }, [slug, reduxPost, navigate]);

    const deletePost = () => {
        service.deletePost(post.$id).then((status) => {
            if (status) {
                fileService.deleteFile(post.Featured_image);
                dispatch(reduxDeletePost(post.$id)); 
                navigate("/");
            }
        });
    };

    if (!post) return null;

    return (
        <div className="py-8">
            <Container>
                <div className="w-full flex justify-center mb-4 relative border rounded-xl p-2">
                    <img
                        src={fileService.getFileView(post.Featured_image)}
                        alt={post.title}
                        className="rounded-xl"
                    />

                    {isAuthor && (
                        <div className="absolute right-6 top-6 flex gap-3">
                            <Link to={`/edit-post/${post.$id}`}>
                                <Button className="bg-green-500 hover:bg-green-600 px-4 py-2 text-black rounded-lg">
                                    Edit
                                </Button>
                            </Link>
                            <Button 
                                className="bg-red-500 hover:bg-red-600 px-4 py-2 text-black rounded-lg" 
                                onClick={deletePost}
                            >
                                Delete
                            </Button>
                        </div>
                    )}
                </div>

                <div className="w-full mb-6">
                    <h1 className="text-3xl font-bold text-white">{post.title}</h1>
                </div>
                
                <div className="browser-css text-slate-300 leading-relaxed">
                    {parse(post.content)}
                </div>
            </Container>
        </div>
    );
}

export default Post;