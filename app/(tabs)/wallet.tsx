import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  Image,
  Pressable,
  FlatList,
  Switch,
} from 'react-native';
import {
  Wallet as WalletIcon,
  Plus,
  Send,
  Download,
  Sun,
  Moon,
  ChevronRight,
  LogOut,
} from 'lucide-react-native';
import { colors } from '@/lib/theme';
import { useThemeStore } from '@/store/themeStore';
import { useWalletStore } from '@/store/walletStore';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Badge } from '@/components/Badge';

export default function Wallet() {
  const isDark = useThemeStore((state) => state.isDark());
  const { setTheme, theme } = useThemeStore();
  const themeColor = isDark ? colors.dark : colors.light;

  const { balance, tokens, getTotalValue } = useWalletStore();
  const [tokenExpanded, setTokenExpanded] = useState<string | null>('1');

  const totalValue = getTotalValue();

  const renderTokenItem = ({ item }: any) => (
    <Pressable
      onPress={() =>
        setTokenExpanded(tokenExpanded === item.id ? null : item.id)
      }
      style={{ marginBottom: 12 }}
    >
      <Card elevation="md">
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}
        >
          <View style={{ flexDirection: 'row', flex: 1 }}>
            <Image
              source={{ uri: item.imageUrl }}
              style={{
                width: 60,
                height: 60,
                borderRadius: 8,
                marginRight: 12,
              }}
            />
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: themeColor.text,
                }}
              >
                {item.tokenName}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: themeColor.textSecondary,
                  marginTop: 2,
                }}
              >
                {item.symbol}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: 6,
                }}
              >
                <Badge label={`${item.quantity} units`} variant="info" size="sm" />
              </View>
            </View>
          </View>

          <View style={{ alignItems: 'flex-end' }}>
            <Text
              style={{
                fontSize: 14,
                fontWeight: '700',
                color: themeColor.primary,
              }}
            >
              KES {item.value}
            </Text>
            <ChevronRight
              size={20}
              color={themeColor.textTertiary}
              style={{ marginTop: 8 }}
            />
          </View>
        </View>

        {tokenExpanded === item.id && (
          <View
            style={{
              marginTop: 12,
              paddingTop: 12,
              borderTopWidth: 1,
              borderTopColor: themeColor.border,
            }}
          >
            <Text
              style={{
                fontSize: 12,
                fontWeight: '600',
                color: themeColor.text,
                marginBottom: 8,
              }}
            >
              Description
            </Text>
            <Text
              style={{
                fontSize: 12,
                color: themeColor.textSecondary,
                lineHeight: 18,
              }}
            >
              {item.description}
            </Text>

            <View
              style={{
                flexDirection: 'row',
                gap: 8,
                marginTop: 12,
              }}
            >
              <Button
                label="Send"
                onPress={() => {}}
                variant="outline"
                size="sm"
                style={{ flex: 1 }}
              />
              <Button
                label="Sell"
                onPress={() => {}}
                variant="primary"
                size="sm"
                style={{ flex: 1 }}
              />
            </View>
          </View>
        )}
      </Card>
    </Pressable>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeColor.bg }}>
      <ScrollView
        style={{ flex: 1, paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingVertical: 20, paddingBottom: 40 }}
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 24,
          }}
        >
          <View>
            <Text
              style={{
                fontSize: 28,
                fontWeight: '700',
                color: themeColor.text,
              }}
            >
              Alice Johnson
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 4,
              }}
            >
              <Badge label="Verified Producer" variant="success" size="sm" />
            </View>
          </View>

          <View
            style={{
              width: 60,
              height: 60,
              borderRadius: 30,
              backgroundColor: themeColor.primaryLight,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 24 }}>👩‍🌾</Text>
          </View>
        </View>

        <Card
          padded={false}
          style={{
            marginBottom: 24,
            backgroundColor: themeColor.primary,
          }}
        >
          <View
            style={{
              padding: 20,
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                fontSize: 12,
                color: '#FFFFFF',
                opacity: 0.8,
                marginBottom: 4,
              }}
            >
              Wallet Balance
            </Text>
            <Text
              style={{
                fontSize: 32,
                fontWeight: '700',
                color: '#FFFFFF',
              }}
            >
              KES {balance.toFixed(2)}
            </Text>
            <Text
              style={{
                fontSize: 12,
                color: '#FFFFFF',
                opacity: 0.8,
                marginTop: 8,
              }}
            >
              Total Portfolio Value: KES {totalValue.toFixed(2)}
            </Text>
          </View>
        </Card>

        <View
          style={{
            flexDirection: 'row',
            gap: 8,
            marginBottom: 24,
          }}
        >
          <Button
            label="Mint Token"
            onPress={() => {}}
            variant="primary"
            style={{ flex: 1 }}
          />
          <Pressable
            style={{
              flex: 1,
              backgroundColor: themeColor.bgSecondary,
              borderRadius: 8,
              justifyContent: 'center',
              alignItems: 'center',
              paddingVertical: 12,
            }}
          >
            <Plus size={20} color={themeColor.primary} />
          </Pressable>
          <Pressable
            style={{
              flex: 1,
              backgroundColor: themeColor.bgSecondary,
              borderRadius: 8,
              justifyContent: 'center',
              alignItems: 'center',
              paddingVertical: 12,
            }}
          >
            <Send size={20} color={themeColor.primary} />
          </Pressable>
        </View>

        <Text
          style={{
            fontSize: 18,
            fontWeight: '600',
            color: themeColor.text,
            marginBottom: 12,
          }}
        >
          My Produce Tokens
        </Text>

        <FlatList
          data={tokens}
          renderItem={renderTokenItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          style={{ marginBottom: 24 }}
        />

        <Text
          style={{
            fontSize: 18,
            fontWeight: '600',
            color: themeColor.text,
            marginBottom: 12,
          }}
        >
          Preferences
        </Text>

        <Card style={{ marginBottom: 24 }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingBottom: 12,
              marginBottom: 12,
              borderBottomWidth: 1,
              borderBottomColor: themeColor.border,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              {isDark ? (
                <Moon
                  size={20}
                  color={themeColor.primary}
                  style={{ marginRight: 12 }}
                />
              ) : (
                <Sun
                  size={20}
                  color={themeColor.accent}
                  style={{ marginRight: 12 }}
                />
              )}
              <Text style={{ fontSize: 14, color: themeColor.text, fontWeight: '500' }}>
                Dark Mode
              </Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={() => setTheme(isDark ? 'light' : 'dark')}
              thumbColor={isDark ? themeColor.primary : themeColor.textSecondary}
              trackColor={{
                false: themeColor.border,
                true: themeColor.primaryLight,
              }}
            />
          </View>

          <Pressable
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: 8,
            }}
          >
            <Text style={{ fontSize: 14, color: themeColor.text, fontWeight: '500' }}>
              Notifications
            </Text>
            <ChevronRight size={20} color={themeColor.textTertiary} />
          </Pressable>
        </Card>

        <Card>
          <Pressable
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 12,
            }}
          >
            <LogOut size={20} color={themeColor.error} style={{ marginRight: 12 }} />
            <Text style={{ fontSize: 14, color: themeColor.error, fontWeight: '600' }}>
              Logout
            </Text>
          </Pressable>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
