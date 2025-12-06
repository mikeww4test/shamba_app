import { View, Text, Button, Alert } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import CustomInput from "@/components/CustomInput";
import CustomButton from "@/components/CustomButton";
import { useState } from "react";
import { updateUserAddress } from "@/lib/appwrite";
import { verifyUser } from "@/lib/onChain";
import { emit } from "process";
import useAuthStore from "@/store/auth.store";
//import * as Sentry from '@sentry/react-native'

const Verify = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({ verificatonCode: "" });
  const { limit, userEmail } = useLocalSearchParams<{
    limit?: string;
    userEmail: string;
  }>();

  const submit = async () => {
    const { verificatonCode } = form;

    if (!verificatonCode)
      return Alert.alert("Error", "Please enter valid code.");

    setIsSubmitting(true);

    try {
      const web3Account = await verifyUser({
        email: userEmail,
        shortCode: verificatonCode,
      });
      await updateUserAddress(web3Account.address);
      router.replace("/");
    } catch (error: any) {
      Alert.alert("Error", error.message);
      //Sentry.captureEvent(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View className="gap-10 rounded-lg p-5 mt-5">
      <View className="flex justify-center mt-5 flex-row gap-2">
        <Text className="base-regular text-gray-100">
          A 6-digit OTP was forwarded to {userEmail}. Enter the code below.
        </Text>
      </View>

      <CustomInput
        placeholder="Enter code"
        value={form.verificatonCode}
        onChangeText={(text) =>
          setForm((prev) => ({ ...prev, verificatonCode: text }))
        }
        label="Verification Code"
      />

      <CustomButton
        title="Verify Me"
        isLoading={isSubmitting}
        onPress={submit}
      />
    </View>
  );
};

export default Verify;
