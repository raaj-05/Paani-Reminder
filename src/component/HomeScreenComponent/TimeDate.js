import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';

const TimeDate = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer); 
  }, []);

  
  const date = currentTime.getDate();
  const month = currentTime.toLocaleString('default', { month: 'long' });
  const time = currentTime.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false, 
  });
  const day = currentTime.toLocaleDateString('en-US', {
    weekday: 'long', 
  });

  return (
    <View style={styles.dateContainer}>
      <Text style={styles.txt}>{day}, {month} {date}</Text>
      <Text style={[styles.txt , styles.time]}>{time}</Text>
    </View>
  );
};

export default TimeDate;

const styles = StyleSheet.create({
    dateContainer:{
        marginTop:8
    },
    txt:{
        fontSize:18
    },
    time:{
        fontWeight:"500", 
        fontSize:24
    }
});
