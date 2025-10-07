import { View, StyleSheet } from 'react-native';

const HorizontalLine = () => {
  return (
    <View style={styles.container}>
      <View style={styles.line} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
  },
  line: {
    height: 1,
    backgroundColor: '#aaa',
    width: '100%', // Full width
  },
});

export default HorizontalLine;
