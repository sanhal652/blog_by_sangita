import config from "../config/config";
import { Client, Databases,Storage,Query } from "appwrite";

export class Service{
    client=new Client();
    account;
    databases;
    storage;
    constructor()
    {
       this.client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId);
        this.databases=new Databases(this.client);
        this.storage = new Storage(this.client);
    }
    async createPost({title,slug,content,Featured_image,status="active",userId})
    {
        try{
             return await this.databases.createDocument(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    Featured_image,
                    status,
                    userId
                }
             );
        }catch(error)
        {
            console.error("Appwrite service :: createPost :: error", error);
            throw(error);
        }
    }
    async updatePost(slug,{title,content,Featured_image,status})
    {
        try{
            return await this.databases.updateDocument(
                 config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    Featured_image,
                    status
                }
             );
        }catch(error)
        {
            console.error("Appwrite service :: updatePost :: error", error);
            throw(error);
        }
        }
        async deletePost(slug)
        {
            try{
                   await this.databases.deleteDocument(
                   config.appwriteDatabaseId,
                   config.appwriteCollectionId,
                    slug,
                   );
                   return true;
            }catch(error)
            {
                console.log("Appwrite service :: deletePost :: error", error);
                return false;
            }
        }
        async getPost(slug)
        {
            try {
                return await this.databases.getDocument(
                    config.appwriteDatabaseId,
                    config.appwriteCollectionId,
                    slug
                )
            } catch (error) {
                console.log("Appwrite service :: getPost :: error", error);
                return false;
            }
        } 
        async getPosts(queries = [Query.equal("status", "active")]) {
    try {
        return await this.databases.listDocuments(
            config.appwriteDatabaseId,
            config.appwriteCollectionId,
            queries // Direct pass
        )
    } catch (error) {
        console.log("Appwrite service :: getPosts :: error", error);
        return false;
    }
}
    }


const service=new Service();
export default service;