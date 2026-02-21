import React, { useCallback, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Button, Input, RTE, SelectBtn } from '../index'
import { useNavigate } from 'react-router-dom'
import { useSelector,useDispatch } from 'react-redux'
import fileService from '../../Appwrite/files'
import service from '../../Appwrite/configuration'
import { updatePost,addPost } from '../../store/postSlice'

function PostForm({ post }) {
    const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
        defaultValues: {
            title: post?.title || "",
            content: post?.content || "",
            slug: post?.slug || "",
            status: post?.status || "active",
        }
    });
    const navigate = useNavigate();
    const dispatch=useDispatch();
    const userData = useSelector((state) => state.auth.userData);
    const submit = async (data) => {
        if (post) {
            const file = data.image[0] ? await fileService.uploadFile(data.image[0]) : null;
            if (file) {
                fileService.deleteFile(post.Featured_image);
            }
            const dbPost = await service.updatePost(post.$id, { ...data, Featured_image: file ? file.$id : post.Featured_image });
            if (dbPost) {
                dispatch(updatePost(dbPost));
                navigate(`/post/${dbPost.$id}`);
            }
        }
        else {
            const file = data.image[0] ? await fileService.uploadFile(data.image[0]) : null;
            if (file) {
                const fileId = file.$id;
                data.Featured_image = fileId;
            }
            const dbpost = await service.createPost({
                ...data,
                userId: userData.$id
            })
            if (dbpost) {
                dispatch(addPost(dbpost));
                navigate(`/post/${dbpost.$id}`);
            }
        }
    }
    const slugTransform = useCallback((value) => {
        if (value && typeof value === 'string') {
            // const slug=value.toLowerCase().replace(/ /g,'-').replace(/[^\w-]+/g,'');
            // setValue("slug",slug);
            // return slug;

            return value.trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, '-')
                .replace(/\s+/g, '-');

        }
        return " ";
    }, [])
    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title, { shouldValidate: true }));
            }
        })

        return () => {
            subscription.unsubscribe();
        }
    }, [watch, slugTransform, setValue])
    return (
        <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {post && (
                    <div className="w-full mb-4">
                        <img
                            src={fileService.getFileView(post.Featured_image)}
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <SelectBtn
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-black font-bold rounded-lg transition-all duration-300 shadow-lg active:scale-[0.98]"
                >
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
    )
}

export default PostForm
