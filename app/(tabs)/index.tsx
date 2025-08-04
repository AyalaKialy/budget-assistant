import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { Badge, Card, PaperProvider, Text, useTheme } from 'react-native-paper';

export default function BudgetDashboard() {
  const theme = useTheme();
  const router = useRouter();

  const totalBudget = 3550;
  const spent = 0;
  const remaining = totalBudget - spent;
  const categories = [
    { name: 'Food & Dining', spent: 0, budget: 1500, color: 'green' },
    { name: 'Transportation', spent: 0, budget: 1250, color: 'purple' },
    { name: 'Shopping', spent: 0, budget: 800, color: 'purple' },
  ];

  return (
    <PaperProvider>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text variant="headlineLarge" style={{ fontWeight: 'bold' }}>
          Budget Dashboard
        </Text>
        <Text variant="bodyLarge" style={{ marginBottom: 16 }}>
        August 2025
      </Text>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        <InfoCard label="Monthly Budget" value={`₪${totalBudget}`} />
        <InfoCard label="Spent This Month" value={`₪${spent}`} />
        <InfoCard label="Remaining" value={`₪${remaining}`} />
        <InfoCard label="Categories" value={`${categories.length}`} />
      </View>

      <View style={{ marginVertical: 20, flexDirection: 'row', justifyContent: 'flex-end' }}>
        {/* <Button mode="contained" onPress={() => router.push('/add-expense')} icon="plus">
          Add Expense
        </Button> */}
      </View>

      <Text variant="titleLarge" style={{ fontWeight: 'bold', marginBottom: 10 }}>
        Budget Overview
      </Text>

      {categories.map((cat) => {
        const remaining = cat.budget - cat.spent;
        return (
          <Card key={cat.name} style={{ marginBottom: 12 }}>
            <Card.Content>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Badge size={10} style={{ backgroundColor: cat.color }} />
                    <Text variant="bodyLarge">{cat.name}</Text>
                    <Badge style={{ backgroundColor: '#eee', color: '#555' }}>monthly</Badge>
                  </View>
                  <Text style={{ marginTop: 4 }}>₪{cat.spent} spent</Text>
                  <Text style={{ color: 'green', marginTop: 4 }}>
                    ₪{remaining} remaining (Budget: ₪{cat.budget})
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        );
      })}
    </ScrollView>  
    </PaperProvider>

  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <Card style={{ width: '48%', marginBottom: 12 }}>
      <Card.Content>
        <Text variant="labelLarge" style={{ marginBottom: 4 }}>
          {label}
        </Text>
        <Text variant="titleLarge" style={{ fontWeight: 'bold' }}>
          {value}
        </Text>
      </Card.Content>
    </Card>
  );
}
