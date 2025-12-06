import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  Image,
  Pressable,
  FlatList,
} from 'react-native';
import { ShoppingCart, Search, Star } from 'lucide-react-native';
import { colors } from '@/lib/theme';
import { useThemeStore } from '@/store/themeStore';
import { Card } from '@/components/Card';
import { TextInput } from '@/components/TextInput';
import { Badge } from '@/components/Badge';

const categories = ['All', 'Fruits', 'Vegetables', 'Grains'];

const mockMarketplaceItems = [
  {
    id: '1',
    name: 'Heirloom Tomatoes',
    farm: 'Sunset Farm',
    price: 450,
    rating: 4.8,
    reviews: 124,
    imageUrl: 'https://images.pexels.com/photos/5633489/pexels-photo-5633489.jpeg',
    category: 'Vegetables',
    organic: true,
    harvestDate: 'March 20, 2024',
  },
  {
    id: '2',
    name: 'Organic Carrots',
    farm: 'Green Valley',
    price: 280,
    rating: 4.6,
    reviews: 98,
    imageUrl: 'https://images.pexels.com/photos/4428516/pexels-photo-4428516.jpeg',
    category: 'Vegetables',
    organic: true,
    harvestDate: 'March 18, 2024',
  },
  {
    id: '3',
    name: 'Fresh Apples',
    farm: 'Mountain Orchards',
    price: 520,
    rating: 4.9,
    reviews: 156,
    imageUrl: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg',
    category: 'Fruits',
    organic: false,
    harvestDate: 'March 15, 2024',
  },
  {
    id: '4',
    name: 'Dinosaur Kale',
    farm: 'Eco Farmers',
    price: 320,
    rating: 4.7,
    reviews: 87,
    imageUrl: 'https://images.pexels.com/photos/5407882/pexels-photo-5407882.jpeg',
    category: 'Vegetables',
    organic: true,
    harvestDate: 'March 19, 2024',
  },
  {
    id: '5',
    name: 'Organic Corn',
    farm: 'Prairie Farm',
    price: 200,
    rating: 4.5,
    reviews: 65,
    imageUrl: 'https://images.pexels.com/photos/5844519/pexels-photo-5844519.jpeg',
    category: 'Grains',
    organic: true,
    harvestDate: 'March 17, 2024',
  },
];

export default function Marketplace() {
  const isDark = useThemeStore((state) => state.isDark());
  const theme = isDark ? colors.dark : colors.light;

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = mockMarketplaceItems.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const renderMarketplaceCard = ({ item }: any) => (
    <Pressable style={{ flex: 0.5, marginBottom: 16 }}>
      <Card
        style={{ height: '100%' }}
        elevation="md"
      >
        <Image
          source={{ uri: item.imageUrl }}
          style={{ width: '100%', height: 120, borderRadius: 8, marginBottom: 12 }}
        />

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
          <View style={{ flex: 1 }}>
            <Text
              style={{ fontSize: 14, fontWeight: '600', color: theme.text }}
              numberOfLines={1}
            >
              {item.name}
            </Text>
            <Text
              style={{ fontSize: 12, color: theme.textSecondary, marginTop: 2 }}
              numberOfLines={1}
            >
              {item.farm}
            </Text>
          </View>
          {item.organic && (
            <Badge label="Organic" variant="success" size="sm" />
          )}
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
          <Star size={14} color={theme.accent} fill={theme.accent} style={{ marginRight: 4 }} />
          <Text style={{ fontSize: 12, fontWeight: '600', color: theme.text }}>
            {item.rating}
          </Text>
          <Text style={{ fontSize: 12, color: theme.textSecondary, marginLeft: 4 }}>
            ({item.reviews})
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 8,
            borderTopWidth: 1,
            borderTopColor: theme.border,
          }}
        >
          <Text
            style={{ fontSize: 16, fontWeight: '700', color: theme.primary }}
          >
            KES {item.price}
          </Text>
          <Pressable
            style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              backgroundColor: theme.primary,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <ShoppingCart size={16} color="#FFFFFF" />
          </Pressable>
        </View>
      </Card>
    </Pressable>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScrollView
        style={{ flex: 1, paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingVertical: 20 }}
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 8,
          }}
        >
          <View>
            <Text
              style={{ fontSize: 28, fontWeight: '700', color: theme.text }}
            >
              Marketplace
            </Text>
            <Text
              style={{ fontSize: 14, color: theme.textSecondary, marginTop: 2 }}
            >
              Browse tokenized produce
            </Text>
          </View>
          <Pressable
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: theme.primaryLight,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <ShoppingCart size={20} color="#FFFFFF" />
          </Pressable>
        </View>

        <TextInput
          placeholder="Search produce..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          icon={<Search size={20} color={theme.primary} />}
          style={{ marginBottom: 20, marginTop: 16 }}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 20 }}
          contentContainerStyle={{ gap: 8 }}
        >
          {categories.map((category) => (
            <Pressable
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 20,
                backgroundColor:
                  selectedCategory === category
                    ? theme.primary
                    : theme.bgSecondary,
                borderWidth: selectedCategory === category ? 0 : 1,
                borderColor: theme.border,
              }}
            >
              <Text
                style={{
                  color:
                    selectedCategory === category
                      ? '#FFFFFF'
                      : theme.text,
                  fontWeight: '600',
                  fontSize: 14,
                }}
              >
                {category}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <FlatList
          data={filteredItems}
          renderItem={renderMarketplaceCard}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ gap: 12 }}
          scrollEnabled={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
