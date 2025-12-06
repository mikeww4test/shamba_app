import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  Pressable,
} from 'react-native';
import { MapPin, FileText } from 'lucide-react-native';
import { colors } from '@/lib/theme';
import { useThemeStore } from '@/store/themeStore';
import { Card } from '@/components/Card';
import { Badge } from '@/components/Badge';

const mockTimelineEvents = [
  {
    id: '1',
    stage: 'Seed Sourcing',
    description: 'Premium heirloom seeds sourced from certified supplier',
    timestamp: '2024-01-15 09:30 AM',
    location: { name: 'Seed Farm, Kenya', lat: -1.2345, lng: 36.7890 },
    status: 'verified',
    documents: ['certification_001.pdf'],
  },
  {
    id: '2',
    stage: 'Soil Preparation',
    description: 'Organic soil prepared with compost and mineral amendments',
    timestamp: '2024-01-16 10:00 AM',
    location: { name: 'Main Farm, Nairobi', lat: -1.3234, lng: 36.8765 },
    status: 'verified',
    documents: ['soil_analysis.pdf'],
  },
  {
    id: '3',
    stage: 'Planting',
    description: 'Seeds planted in prepared beds with optimal spacing',
    timestamp: '2024-01-20 07:00 AM',
    location: { name: 'Main Farm, Nairobi', lat: -1.3234, lng: 36.8765 },
    status: 'verified',
    documents: [],
  },
  {
    id: '4',
    stage: 'Growth Monitoring',
    description: 'Weekly monitoring of plant health and growth',
    timestamp: '2024-02-10 14:30 PM',
    location: { name: 'Main Farm, Nairobi', lat: -1.3234, lng: 36.8765 },
    status: 'verified',
    documents: ['growth_report.pdf', 'photos_week3.zip'],
  },
  {
    id: '5',
    stage: 'Harvest',
    description: 'Mature tomatoes harvested at peak ripeness',
    timestamp: '2024-03-20 06:00 AM',
    location: { name: 'Main Farm, Nairobi', lat: -1.3234, lng: 36.8765 },
    status: 'pending',
    documents: ['harvest_log.pdf'],
  },
];

export default function Timeline() {
  const isDark = useThemeStore((state) => state.isDark());
  const theme = isDark ? colors.dark : colors.light;
  const [expandedId, setExpandedId] = useState<string | null>('1');

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const statusColors: any = {
    verified: 'success',
    pending: 'warning',
    rejected: 'error',
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScrollView
        style={{ flex: 1, paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingVertical: 20 }}
      >
        <Text style={{ fontSize: 28, fontWeight: '700', color: theme.text, marginBottom: 8 }}>
          Tracking Timeline
        </Text>
        <Text style={{ fontSize: 14, color: theme.textSecondary, marginBottom: 24 }}>
          Heirloom Tomatoes Batch #001
        </Text>

        <View style={{ position: 'relative' }}>
          {mockTimelineEvents.map((event, index) => (
            <View key={event.id} style={{ marginBottom: 20 }}>
              {index < mockTimelineEvents.length - 1 && (
                <View
                  style={{
                    position: 'absolute',
                    left: 27,
                    top: 50,
                    width: 2,
                    height: 140,
                    backgroundColor: theme.border,
                    zIndex: 0,
                  }}
                />
              )}

              <View style={{ flexDirection: 'row', zIndex: 1 }}>
                <View style={{ alignItems: 'center', marginRight: 16, width: 50 }}>
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 22,
                      backgroundColor:
                        event.status === 'verified' ? theme.success : theme.warning,
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderWidth: 3,
                      borderColor: theme.bg,
                    }}
                  >
                    <Text style={{ fontSize: 20, color: '#FFFFFF' }}>
                      {event.status === 'verified' ? '✓' : '◐'}
                    </Text>
                  </View>
                </View>

                <View style={{ flex: 1 }}>
                  <Pressable
                    onPress={() => toggleExpand(event.id)}
                    style={{
                      backgroundColor: expandedId === event.id ? theme.bgSecondary : theme.bg,
                      borderColor: expandedId === event.id ? theme.primary : theme.border,
                      borderWidth: 1,
                      borderRadius: 12,
                      padding: 16,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 8,
                      }}
                    >
                      <Text style={{ fontSize: 16, fontWeight: '600', color: theme.text }}>
                        {event.stage}
                      </Text>
                      <Badge
                        label={event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                        variant={statusColors[event.status]}
                        size="sm"
                      />
                    </View>

                    <Text style={{ fontSize: 12, color: theme.textTertiary, marginBottom: 8 }}>
                      {event.timestamp}
                    </Text>

                    <Text
                      style={{
                        fontSize: 14,
                        color: theme.textSecondary,
                        marginBottom: 8,
                      }}
                    >
                      {event.description}
                    </Text>

                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        marginBottom: expandedId === event.id ? 16 : 0,
                      }}
                    >
                      <MapPin size={14} color={theme.textTertiary} style={{ marginRight: 4 }} />
                      <Text style={{ fontSize: 12, color: theme.textTertiary }}>
                        {event.location.name}
                      </Text>
                    </View>

                    {expandedId === event.id && (
                      <View
                        style={{
                          paddingTop: 12,
                          borderTopWidth: 1,
                          borderTopColor: theme.border,
                        }}
                      >
                        {event.documents.length > 0 && (
                          <View style={{ marginBottom: 12 }}>
                            <Text
                              style={{
                                fontSize: 12,
                                fontWeight: '600',
                                color: theme.text,
                                marginBottom: 8,
                              }}
                            >
                              Documents
                            </Text>
                            {event.documents.map((doc, i) => (
                              <Pressable
                                key={i}
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  paddingVertical: 8,
                                  paddingHorizontal: 8,
                                  backgroundColor: theme.bgSecondary,
                                  borderRadius: 6,
                                  marginBottom: 6,
                                }}
                              >
                                <FileText
                                  size={16}
                                  color={theme.primary}
                                  style={{ marginRight: 8 }}
                                />
                                <Text style={{ fontSize: 12, color: theme.primary, flex: 1 }}>
                                  {doc}
                                </Text>
                              </Pressable>
                            ))}
                          </View>
                        )}
                      </View>
                    )}
                  </Pressable>
                </View>
              </View>
            </View>
          ))}
        </View>

        <Card style={{ marginTop: 24 }}>
          <View
            style={{
              padding: 12,
              backgroundColor: theme.bgSecondary,
              borderRadius: 8,
            }}
          >
            <Text style={{ fontSize: 12, fontWeight: '600', color: theme.text, marginBottom: 8 }}>
              Batch Status
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <View
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: theme.success,
                  marginRight: 8,
                }}
              />
              <Text style={{ fontSize: 12, color: theme.textSecondary }}>
                5 of 5 stages completed and verified
              </Text>
            </View>
            <Text style={{ fontSize: 12, color: theme.textSecondary }}>
              Ready for marketplace listing
            </Text>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
