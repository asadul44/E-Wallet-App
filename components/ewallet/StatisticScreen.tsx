import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HomeBottomNavigation } from '@/components/home';

type StatPoint = {
  month: string;
  income: number;
  expense: number;
};

const chartData: StatPoint[] = [
  { month: 'Jan', income: 20, expense: 10 },
  { month: 'Feb', income: 35, expense: 16 },
  { month: 'Mar', income: 27, expense: 22 },
  { month: 'Apr', income: 19, expense: 6 },
  { month: 'Jun', income: 24, expense: 3 },
  { month: 'Jul', income: 21, expense: 16 },
];

function MonthBars({ point }: { point: StatPoint }) {
  return (
    <View style={styles.monthColumn}>
      <View style={styles.barGroup}>
        <View style={[styles.barExpense, { height: point.expense * 6.2 }]} />
        <View style={[styles.barIncome, { height: point.income * 6.2 }]} />
      </View>
      <Text style={styles.monthLabel}>{point.month}</Text>
    </View>
  );
}

function SummaryCard({
  title,
  amount,
  variant,
}: {
  title: string;
  amount: string;
  variant: 'income' | 'expense';
}) {
  const isIncome = variant === 'income';
  return (
    <View style={[styles.summaryCard, isIncome ? styles.incomeCard : styles.expenseCard]}>
      <View style={[styles.summaryDecorLarge, isIncome ? styles.incomeDecor : styles.expenseDecor]} />
      <View style={styles.summaryDecorSoft} />
      <View style={styles.summaryIconWrap}>
        <Feather color="#15103E" name={isIncome ? 'arrow-down' : 'arrow-up'} size={16} />
      </View>
      <Text style={styles.summaryLabel}>{title}</Text>
      <Text style={styles.summaryAmount}>{amount}</Text>
    </View>
  );
}

export function StatisticScreen() {
  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Statistic</Text>
        <Text style={styles.totalLabel}>Total Balance</Text>
        <Text style={styles.totalValue}>$21,350.54</Text>

        <View style={styles.overviewRow}>
          <Text style={styles.overviewTitle}>Overview</Text>
          <View style={styles.monthPill}>
            <Text style={styles.monthPillText}>Month</Text>
            <Feather color="#100E34" name="chevron-down" size={16} />
          </View>
        </View>

        <View style={styles.chartBlock}>
          <View style={styles.axisLabels}>
            {['40k', '30k', '20k', '10k', '0k'].map((tick) => (
              <Text key={tick} style={styles.tickText}>
                {tick}
              </Text>
            ))}
          </View>
          <View style={styles.chartArea}>
            <View style={[styles.gridLine, styles.gridLineTop]} />
            <View style={[styles.gridLine, styles.gridLineSecond]} />
            <View style={[styles.gridLine, styles.gridLineThird]} />
            <View style={[styles.gridLine, styles.gridLineFourth]} />
            {chartData.map((point) => (
              <MonthBars key={point.month} point={point} />
            ))}
          </View>
        </View>

        <View style={styles.legendRow}>
          <View style={styles.legendItem}>
            <View style={styles.legendIncomeDot} />
            <Text style={styles.legendText}>Income</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={styles.legendExpenseDot} />
            <Text style={styles.legendText}>Expense</Text>
          </View>
        </View>

        <View style={styles.summaryRow}>
          <SummaryCard amount="$15,548.99" title="Income" variant="income" />
          <SummaryCard amount="$1,445.93" title="Expense" variant="expense" />
        </View>

        <HomeBottomNavigation />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  container: {
    backgroundColor: '#FFFFFF',
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 6,
  },
  title: {
    alignSelf: 'center',
    color: '#120E3A',
    fontSize: 40 / 2,
    fontWeight: '700',
    marginBottom: 24,
  },
  totalLabel: {
    color: '#A5A5B3',
    fontSize: 16,
  },
  totalValue: {
    color: '#120E3A',
    fontSize: 56 / 2,
    fontWeight: '800',
    marginTop: 4,
  },
  overviewRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  overviewTitle: {
    color: '#120E3A',
    fontSize: 38 / 2,
    fontWeight: '700',
  },
  monthPill: {
    alignItems: 'center',
    borderColor: '#ECE9FF',
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  monthPillText: {
    color: '#100E34',
    fontSize: 16,
    fontWeight: '600',
  },
  chartBlock: {
    flexDirection: 'row',
    marginTop: 16,
  },
  axisLabels: {
    gap: 22,
    justifyContent: 'space-between',
    paddingTop: 4,
  },
  tickText: {
    color: '#9E9EAE',
    fontSize: 16,
    width: 30,
  },
  chartArea: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 8,
    minHeight: 258,
    position: 'relative',
    paddingHorizontal: 8,
    paddingTop: 4,
  },
  gridLine: {
    borderStyle: 'dashed',
    borderTopColor: '#EEE9FF',
    borderTopWidth: 1,
    left: 0,
    position: 'absolute',
    right: 0,
  },
  gridLineTop: {
    top: 0,
  },
  gridLineSecond: {
    top: 56,
  },
  gridLineThird: {
    top: 112,
  },
  gridLineFourth: {
    top: 168,
  },
  monthColumn: {
    alignItems: 'center',
  },
  barGroup: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: 6,
    height: 210,
    justifyContent: 'center',
  },
  barIncome: {
    backgroundColor: '#0E0A35',
    borderRadius: 12,
    width: 12,
  },
  barExpense: {
    backgroundColor: '#5A2DFF',
    borderRadius: 12,
    width: 12,
  },
  monthLabel: {
    color: '#A4A4B5',
    fontSize: 14,
    marginTop: 8,
  },
  legendRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 24,
    marginTop: 12,
  },
  legendItem: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 7,
  },
  legendIncomeDot: {
    backgroundColor: '#0E0A35',
    borderRadius: 5,
    height: 10,
    width: 10,
  },
  legendExpenseDot: {
    backgroundColor: '#5A2DFF',
    borderRadius: 5,
    height: 10,
    width: 10,
  },
  legendText: {
    color: '#8D8D9E',
    fontSize: 13,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 20,
  },
  summaryCard: {
    borderRadius: 20,
    flex: 1,
    minHeight: 162,
    overflow: 'hidden',
    padding: 16,
  },
  incomeCard: {
    backgroundColor: '#1B125E',
  },
  expenseCard: {
    backgroundColor: '#5A2DFF',
  },
  summaryDecorLarge: {
    borderRadius: 120,
    height: 170,
    position: 'absolute',
    right: -32,
    top: 6,
    width: 170,
  },
  incomeDecor: {
    backgroundColor: '#2F237A',
    opacity: 0.7,
  },
  expenseDecor: {
    backgroundColor: '#7A59FF',
    opacity: 0.65,
  },
  summaryDecorSoft: {
    backgroundColor: '#FFFFFF',
    borderRadius: 70,
    height: 90,
    left: -18,
    opacity: 0.08,
    position: 'absolute',
    top: 40,
    width: 90,
  },
  summaryIconWrap: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    height: 28,
    justifyContent: 'center',
    width: 28,
  },
  summaryLabel: {
    color: '#E2DBFF',
    fontSize: 15,
    marginTop: 52,
  },
  summaryAmount: {
    color: '#FFFFFF',
    fontSize: 34 / 2,
    fontWeight: '800',
    marginTop: 4,
  },
});
