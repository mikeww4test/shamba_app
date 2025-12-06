import { chain, client } from "@/constants/thirdweb";
import { VerifyParams } from "@/type";
import { inAppWallet, preAuthenticate } from "thirdweb/wallets/in-app";
import { createWallet } from "thirdweb/wallets";
import { baseSepolia } from "thirdweb/chains";

const wallet = inAppWallet({
  smartAccount: {
    chain: baseSepolia,
    sponsorGas: true,
  },
});

export const sendCode = async (email: string) => {
  try {
    // sends a verification code to the provided email
    await preAuthenticate({
      client,
      strategy: "email",
      email: email,
    });
  } catch (e) {
    throw new Error(e as string);
  }
};

export const verifyUser = async ({ email, shortCode }: VerifyParams) => {
  try {
    // login with the verification code
    return await wallet.connect({
      client,
      chain,
      strategy: "email",
      email: email,
      verificationCode: shortCode,
    });
  } catch (e) {
    throw new Error(e as string);
  }
};
