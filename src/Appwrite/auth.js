import config from '../config/config.js';
import { Client, Account, ID } from "appwrite";

export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId);
        this.account = new Account(this.client);
    }

    // Create a new user account (uses modern createUser method)
    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create({
                userId:ID.unique(),
                email,
                password,
                name
        });
            if (userAccount) {
                return this.login({email,password})
            }
            else
                return userAccount;
        } catch (error) {
            console.error("Appwrite service :: createAccount :: error", error);
            throw error;
        }
    }

    // Login with email and password (modern createEmailSession)
    async login({ email, password }) {
        try {
            const session = await this.account.createEmailPasswordSession({email,password})
          return session;
        } catch (error) {
            throw error;
        }
    }

    //      Get current logged-in user
    async getCurrentUser()
    {
        try{
            return await this.account.get();
        }catch(error)
        {
            console.log("Appwrite service :: getCurrentUser ::", error)
        }
        return null;
    }

       // Logout current session
         async logout()
         {
            try{
                return await this.account.deleteSessions();
                return true;
            }catch(error)
            {
                console.error("Appwrite service :: logout :: error", error);
                throw error;
            }
         }
}

const authService = new AuthService();

export default authService;
