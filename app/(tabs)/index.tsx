import {
  Image,
  StyleSheet,
  View,
  useColorScheme,
  SafeAreaView,
  Text,
  ScrollView,
  Pressable,
  FlatList,
} from "react-native";
import { Plus, Search } from "lucide-react-native";
import { colors } from "@/lib/theme";
import { useThemeStore } from "@/store/themeStore";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { TextInput } from "@/components/TextInput";
import { Badge } from "@/components/Badge";
import { ProgressBar } from "@/components/ProgressBar";
import CustomButton from "@/components/CustomButton";
import { router } from "expo-router";

import { ParallaxScrollView } from "@/components/ParallaxScrollView";
import { ThemedButton } from "@/components/ThemedButton";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { chain, client } from "@/constants/thirdweb";
import { useEffect, useState } from "react";
import { createAuth } from "thirdweb/auth";
import { baseSepolia, ethereum } from "thirdweb/chains";
import {
  ConnectButton,
  ConnectEmbed,
  lightTheme,
  useActiveAccount,
  useActiveWallet,
  useConnect,
  useDisconnect,
} from "thirdweb/react";
import { shortenAddress } from "thirdweb/utils";
import { createWallet } from "thirdweb/wallets";
import {
  getUserEmail,
  hasStoredPasskey,
  inAppWallet,
} from "thirdweb/wallets/in-app";

const wallets = [
  inAppWallet({
    auth: {
      options: [
        "google",
        "facebook",
        "discord",
        "telegram",
        "email",
        "phone",
        "passkey",
      ],
      passkeyDomain: "thirdweb.com",
    },
    smartAccount: {
      chain: baseSepolia,
      sponsorGas: true,
    },
  }),
  createWallet("io.metamask"),
  createWallet("com.coinbase.wallet", {
    appMetadata: {
      name: "Thirdweb RN Demo",
    },
    mobileConfig: {
      callbackURL: "com.thirdweb.demo://",
    },
    walletConfig: {
      options: "smartWalletOnly",
    },
  }),
  createWallet("me.rainbow"),
  createWallet("com.trustwallet.app"),
  createWallet("io.zerion.wallet"),
];

const thirdwebAuth = createAuth({
  domain: "localhost:3000",
  client,
});

// fake login state, this should be returned from the backend
let isLoggedIn = false;

const mockTasks = [
  {
    id: "1",
    title: "Water the seedlings",
    description: "Daily watering cycle",
    dueDate: "Today",
    priority: "high",
  },
  {
    id: "2",
    title: "Check soil pH levels",
    description: "Monthly soil testing",
    dueDate: "Tomorrow",
    priority: "medium",
  },
  {
    id: "3",
    title: "Apply organic fertilizer",
    description: "Weekly fertilizer application",
    dueDate: "In 3 days",
    priority: "medium",
  },
];

const mockBatches = [
  {
    id: "1",
    name: "Heirloom Tomatoes",
    cropType: "Tomatoes",
    status: "growth",
    growthPercentage: 75,
    imageUrl:
      "https://images.pexels.com/photos/5633489/pexels-photo-5633489.jpeg",
  },
  {
    id: "2",
    name: "Organic Carrots",
    cropType: "Carrots",
    status: "planting",
    growthPercentage: 45,
    imageUrl:
      "https://images.pexels.com/photos/4428516/pexels-photo-4428516.jpeg",
  },
  {
    id: "3",
    name: "Dinosaur Kale",
    cropType: "Greens",
    status: "seedling",
    growthPercentage: 20,
    imageUrl:
      "https://images.pexels.com/photos/5407882/pexels-photo-5407882.jpeg",
  },
];

export default function HomeScreen() {
  const isDark = useThemeStore((state) => state.isDark());
  const theme = isDark ? colors.dark : colors.light;
  const [searchQuery, setSearchQuery] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const statusColors: any = {
    seedling: "info",
    planting: "warning",
    growth: "primary",
    harvest: "success",
  };

  const submit = async () => {
    setIsSubmitting(true);

    router.replace({
      pathname: "/verify",
      params: {
        limit: "24",
        userEmail: "email",
      },
    });

    setIsSubmitting(false);
  };

  const filteredBatches = mockBatches.filter(
    (batch) =>
      batch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      batch.cropType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderTaskItem = ({ item }: any) => (
    <Card style={{ marginBottom: 12 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: theme.text,
              marginBottom: 4,
            }}
          >
            {item.title}
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: theme.textSecondary,
              marginBottom: 8,
            }}
          >
            {item.description}
          </Text>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 12, color: theme.textTertiary }}>
              {item.dueDate}
            </Text>
            <Badge
              label={
                item.priority.charAt(0).toUpperCase() + item.priority.slice(1)
              }
              variant="primary"
              size="sm"
            />
          </View>
        </View>
      </View>
    </Card>
  );

  const renderBatchItem = ({ item }: any) => (
    <Card style={{ marginBottom: 12 }} elevation="md">
      <View className="w-full" style={{ flexDirection: "row" }}>
        <Image
          source={{ uri: item.imageUrl }}
          style={{ width: 60, height: 60, borderRadius: 8, marginRight: 12 }}
        />
        <View style={{ flex: 1 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <View>
              <Text
                style={{ fontSize: 16, fontWeight: "600", color: theme.text }}
              >
                {item.name}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: theme.textSecondary,
                  marginTop: 2,
                }}
              >
                {item.cropType}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: theme.textSecondary,
                  marginTop: 2,
                }}
              >
                Grow date
              </Text>
            </View>
          </View>
        </View>
      </View>
      <View className="bars">
        <View className="mini-barl">
          <ProgressBar progress={item.growthPercentage} showLabel height={6} />
        </View>
        <View className="mini-barl">
          <ProgressBar progress={item.growthPercentage} showLabel height={6} />
        </View>
        <View className="mini-barl">
          <ProgressBar progress={item.growthPercentage} showLabel height={6} />
        </View>
        <View className="mini-barl">
          <ProgressBar progress={item.growthPercentage} showLabel height={6} />
        </View>
      </View>
      <CustomButton
        title="View Details"
        isLoading={isSubmitting}
        onPress={submit}
      />
    </Card>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScrollView
        style={{ flex: 1, paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingVertical: 20 }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "700",
            color: theme.text,
            marginBottom: 8,
          }}
        >
          Dashboard
        </Text>

        <View className="banner">
          <Text
            style={{
              fontSize: 28,
              fontWeight: "700",
              color: theme.text,
              marginBottom: 8,
            }}
          >
            Summary
          </Text>

          <Text className="base-regular text-gray-100">
            Yoh have 3 Active markets, 1 Pending and 2 Completed.
          </Text>
        </View>

        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            color: theme.text,
            marginBottom: 12,
          }}
        >
          Pending Tasks
        </Text>
        <FlatList
          data={mockTasks}
          renderItem={renderTaskItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          style={{ marginBottom: 24 }}
        />

        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            color: theme.text,
            marginBottom: 12,
          }}
        >
          Your Batches
        </Text>

        <TextInput
          placeholder="Search batches..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          icon={<Search size={20} color={theme.primary} />}
          style={{ marginBottom: 16 }}
        />

        <FlatList
          data={filteredBatches}
          renderItem={renderBatchItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />
      </ScrollView>

      <View
        style={{
          position: "absolute",
          bottom: 80,
          right: 20,
          width: 60,
          height: 60,
          borderRadius: 30,
          backgroundColor: theme.primary,
          justifyContent: "center",
          alignItems: "center",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 4.65,
          elevation: 8,
        }}
      >
        <Pressable>
          <Plus size={28} color="#FFFFFF" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
