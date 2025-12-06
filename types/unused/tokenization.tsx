import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  Pressable,
  Modal,
} from 'react-native';
import { colors } from '@/lib/theme';
import { useThemeStore } from '@/store/themeStore';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { TextInput } from '@/components/TextInput';
import { ProgressBar } from '@/components/ProgressBar';

const stages = [
  { id: 1, name: 'Seedling', label: 'Seedling Details' },
  { id: 2, name: 'Planting', label: 'Planting Details' },
  { id: 3, name: 'Growth', label: 'Growth Details' },
  { id: 4, name: 'Harvest', label: 'Harvest Details' },
];

export default function Tokenization() {
  const isDark = useThemeStore((state) => state.isDark());
  const theme = isDark ? colors.dark : colors.light;

  const [currentStep, setCurrentStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    produceType: '',
    variety: '',
    supplier: '',
    organic: false,
    certification: '',
    quantity: '',
    plantedDate: '',
    estimatedHarvestDate: '',
  });

  const [errors, setErrors] = useState<any>({});

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev: any) => ({ ...prev, [field]: '' }));
    }
  };

  const validateStep = () => {
    const newErrors: any = {};

    if (currentStep === 1) {
      if (!formData.produceType.trim()) newErrors.produceType = 'Produce type is required';
      if (!formData.variety.trim()) newErrors.variety = 'Variety is required';
    } else if (currentStep === 2) {
      if (!formData.supplier.trim()) newErrors.supplier = 'Supplier is required';
    } else if (currentStep === 3) {
      if (!formData.quantity.trim()) newErrors.quantity = 'Quantity is required';
    } else if (currentStep === 4) {
      if (!formData.plantedDate.trim()) newErrors.plantedDate = 'Planting date is required';
      if (!formData.estimatedHarvestDate.trim())
        newErrors.estimatedHarvestDate = 'Estimated harvest date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep() && currentStep < stages.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleCreateToken = () => {
    if (validateStep()) {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setCurrentStep(1);
        setFormData({
          produceType: '',
          variety: '',
          supplier: '',
          organic: false,
          certification: '',
          quantity: '',
          plantedDate: '',
          estimatedHarvestDate: '',
        });
      }, 2000);
    }
  };

  const progressPercentage = (currentStep / stages.length) * 100;

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <View>
            <Text style={{ fontSize: 18, fontWeight: '600', color: theme.text, marginBottom: 16 }}>
              Produce Information
            </Text>
            <TextInput
              label="Produce Type"
              placeholder="e.g., Tomatoes"
              value={formData.produceType}
              onChangeText={(text) => handleInputChange('produceType', text)}
              error={errors.produceType}
              style={{ marginBottom: 16 }}
            />
            <TextInput
              label="Variety"
              placeholder="e.g., Heirloom"
              value={formData.variety}
              onChangeText={(text) => handleInputChange('variety', text)}
              error={errors.variety}
            />
          </View>
        );

      case 2:
        return (
          <View>
            <Text style={{ fontSize: 18, fontWeight: '600', color: theme.text, marginBottom: 16 }}>
              Supplier & Certification
            </Text>
            <TextInput
              label="Seed Supplier"
              placeholder="Enter supplier name"
              value={formData.supplier}
              onChangeText={(text) => handleInputChange('supplier', text)}
              error={errors.supplier}
              style={{ marginBottom: 16 }}
            />
            <TextInput
              label="Certification"
              placeholder="e.g., Organic, Non-GMO"
              value={formData.certification}
              onChangeText={(text) => handleInputChange('certification', text)}
            />
          </View>
        );

      case 3:
        return (
          <View>
            <Text style={{ fontSize: 18, fontWeight: '600', color: theme.text, marginBottom: 16 }}>
              Quantity Details
            </Text>
            <TextInput
              label="Quantity (kg)"
              placeholder="Enter quantity"
              value={formData.quantity}
              onChangeText={(text) => handleInputChange('quantity', text)}
              error={errors.quantity}
              style={{ marginBottom: 16 }}
            />
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 12,
                backgroundColor: theme.bgSecondary,
                borderRadius: 8,
              }}
            >
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 4,
                  borderWidth: 2,
                  borderColor: formData.organic ? theme.success : theme.border,
                  backgroundColor: formData.organic ? theme.success : 'transparent',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}
              >
                <Pressable
                  onPress={() =>
                    setFormData((prev) => ({ ...prev, organic: !prev.organic }))
                  }
                />
              </View>
              <Pressable onPress={() => setFormData((prev) => ({ ...prev, organic: !prev.organic }))}>
                <Text style={{ color: theme.text, fontSize: 14, fontWeight: '500' }}>
                  Organic Produce
                </Text>
              </Pressable>
            </View>
          </View>
        );

      case 4:
        return (
          <View>
            <Text style={{ fontSize: 18, fontWeight: '600', color: theme.text, marginBottom: 16 }}>
              Timeline Dates
            </Text>
            <TextInput
              label="Planting Date"
              placeholder="YYYY-MM-DD"
              value={formData.plantedDate}
              onChangeText={(text) => handleInputChange('plantedDate', text)}
              error={errors.plantedDate}
              style={{ marginBottom: 16 }}
            />
            <TextInput
              label="Estimated Harvest Date"
              placeholder="YYYY-MM-DD"
              value={formData.estimatedHarvestDate}
              onChangeText={(text) => handleInputChange('estimatedHarvestDate', text)}
              error={errors.estimatedHarvestDate}
            />
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScrollView
        style={{ flex: 1, paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingVertical: 20 }}
      >
        <Text style={{ fontSize: 28, fontWeight: '700', color: theme.text, marginBottom: 8 }}>
          Create New Token
        </Text>
        <Text style={{ fontSize: 14, color: theme.textSecondary, marginBottom: 24 }}>
          Tokenize your produce batch as an NFT
        </Text>

        <Card style={{ marginBottom: 24 }} padded>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Text style={{ fontSize: 14, color: theme.textSecondary }}>
              Step {currentStep} of {stages.length}
            </Text>
            <Text style={{ fontSize: 14, fontWeight: '600', color: theme.primary }}>
              {stages[currentStep - 1].name}
            </Text>
          </View>
          <ProgressBar progress={progressPercentage} showLabel={false} height={8} />
        </Card>

        <Card style={{ marginBottom: 24 }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-around',
              marginBottom: 16,
            }}
          >
            {stages.map((stage, index) => (
              <Pressable
                key={stage.id}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  flexDirection: 'row',
                  justifyContent: 'center',
                }}
                onPress={() => {
                  if (index < currentStep || (index === currentStep - 1 && validateStep())) {
                    setCurrentStep(stage.id);
                  }
                }}
              >
                <View
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    backgroundColor:
                      index + 1 <= currentStep ? theme.primary : theme.border,
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 4,
                  }}
                >
                  <Text
                    style={{
                      color: index + 1 <= currentStep ? '#FFFFFF' : theme.textTertiary,
                      fontWeight: '600',
                      fontSize: 12,
                    }}
                  >
                    {index + 1}
                  </Text>
                </View>
                {index < stages.length - 1 && (
                  <View
                    style={{
                      flex: 1,
                      height: 2,
                      backgroundColor:
                        index + 1 < currentStep ? theme.primary : theme.border,
                      marginHorizontal: 4,
                    }}
                  />
                )}
              </Pressable>
            ))}
          </View>
        </Card>

        <Card style={{ marginBottom: 24 }}>
          {renderStepContent()}
        </Card>

        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 24 }}>
          <Button
            label="Back"
            onPress={handlePrevStep}
            variant="outline"
            disabled={currentStep === 1}
            style={{ flex: 1 }}
          />
          {currentStep === stages.length ? (
            <Button
              label="Create Token"
              onPress={handleCreateToken}
              variant="primary"
              style={{ flex: 1 }}
            />
          ) : (
            <Button
              label="Next"
              onPress={handleNextStep}
              variant="primary"
              style={{ flex: 1 }}
            />
          )}
        </View>
      </ScrollView>

      <Modal
        visible={showSuccess}
        transparent
        animationType="fade"
      >
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Card>
            <View style={{ alignItems: 'center' }}>
              <View
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  backgroundColor: theme.success,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: 16,
                }}
              >
                <Text style={{ fontSize: 32, color: '#FFFFFF' }}>✓</Text>
              </View>
              <Text style={{ fontSize: 20, fontWeight: '700', color: theme.text, marginBottom: 8 }}>
                Token Created!
              </Text>
              <Text style={{ fontSize: 14, color: theme.textSecondary, textAlign: 'center' }}>
                Your produce batch has been tokenized successfully.
              </Text>
            </View>
          </Card>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
