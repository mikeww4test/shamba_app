import {
  Account,
  Avatars,
  Client,
  Databases,
  TablesDB,
  ID,
  Query,
} from "react-native-appwrite";
import { CreateUserParams, SignInParams } from "@/type";
import { sendCode } from "@/lib/onChain";
import { User } from "@/type";

export const appwriteConfig = {
  endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!,
  projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!,
  platform: "com.farmes.chain",
  databaseId: "69296b04000edb86bfe3",
  userCollectionId: "69296d57002d0335b0aa",
};

export const client = new Client();

client
  .setEndpoint(appwriteConfig.endpoint)
  .setProject(appwriteConfig.projectId)
  .setPlatform(appwriteConfig.platform);

export const account = new Account(client);
export const databases = new Databases(client);
const tablesDB = new TablesDB(client);
const avatars = new Avatars(client);

export const createUser = async ({
  email,
  password,
  name,
}: CreateUserParams) => {
  const newUserId = ID.unique();
  try {
    const newAccount = await account.create({
      userId: newUserId,
      email,
      password,
      name,
    });
    if (!newAccount) throw Error;

    await signIn({ email, password });

    const avatarUrl = avatars.getInitialsURL(name);
    const addresses = "123df34rf32dsed4f";

    return await tablesDB.createRow({
      databaseId: appwriteConfig.databaseId,
      tableId: appwriteConfig.userCollectionId,
      rowId: newUserId,
      data: {
        email,
        password,
        name,
        $id: newAccount.$id,
        wallet: addresses,
        avatar: avatarUrl,
      },
    });
  } catch (e) {
    throw new Error(e as string);
  }
};

export const signIn = async ({ email, password }: SignInParams) => {
  try {
    const session = await account.createEmailPasswordSession({
      email,
      password,
    });
    await sendCode(email);
  } catch (e) {
    throw new Error(e as string);
  }
};

export const getCurrentUser = async () => {
  try {
    const currentAccount = await account.get();
    if (!currentAccount) throw Error;

    const currentUser = await tablesDB.getRow({
      databaseId: appwriteConfig.databaseId,
      tableId: appwriteConfig.userCollectionId,
      rowId: currentAccount.$id,
    });

    if (!currentUser) throw Error;

    return currentUser;
  } catch (e) {
    console.log(e);
    throw new Error(e as string);
  }
};

export const updateUserAddress = async (newAddress: string) => {
  try {
    const currentAccount = await account.get();
    if (!currentAccount) throw Error;

    return await tablesDB.updateRow({
      databaseId: appwriteConfig.databaseId,
      tableId: appwriteConfig.userCollectionId,
      rowId: currentAccount.$id,
      data: {
        wallet: newAddress,
      },
    });
  } catch (e) {
    console.log(e);
    throw new Error(e as string);
  }
};
