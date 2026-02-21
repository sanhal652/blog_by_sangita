import config from "../config/config";
import { Client, Databases,ID,  Storage, Query } from "appwrite";

export class FileService {
    client = new Client();
    database;
    bucket;

    constructor() {
        this.client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId);
        this.databases=new Databases(this.client);
        this.bucket = new Storage(this.client);
    }
    async uploadFile(file)
    {
      try {
        return await this.bucket.createFile(
            config.appwriteBucketId,
            ID.unique(),
            file
        )
      } catch (error) {
         console.log("Appwrite service :: uploadFile :: error", error);
        return false;
      }
    }
    async deleteFile(fileId)
    {
        try {
             await this.bucket.deleteFile(
                config.appwriteBucketId,
                fileId
            )
            return true;
        } catch (error) {
            console.log("Appwrite service :: deleteFile :: error", error);
            return false;
        }
    }
    getFileView(fileId)
    {
        if (!fileId) return "";
        return this.bucket.getFileView(
            config.appwriteBucketId,
            fileId
        )
    }
}

const fileService = new FileService();
export default fileService;