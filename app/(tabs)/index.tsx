import { db } from '@/src/db/client';
import { useLiveQuery } from 'drizzle-orm/expo-sqlite';
import { StyleSheet, Text, View } from 'react-native';

export default function TabOneScreen() {
  const accounts = useLiveQuery(db.query.accounts.findMany());
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Index</Text>
      <Text>{accounts.data?.length}</Text>
      <View style={styles.separator} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});