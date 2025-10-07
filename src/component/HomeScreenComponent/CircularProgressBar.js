import { StyleSheet, Text, View } from 'react-native';
import React, { useContext, useState } from 'react';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { AppContext } from '../../Context/Context';


const CircularProgressBar = ({currentCup}) => {
  const {current, total} = useContext(AppContext);
 
  
  const percentage = total > 0 ? (currentCup / total) * 100 : 0;

  console.log(percentage)
  console.log(total)
  console.log(current)
  return (
    <View style={styles.CircularProgressBar}>
      <AnimatedCircularProgress
        size={210}
        width={15}
        fill={percentage} 
        tintColor="#00e0ff"
        backgroundColor="#d6e1ecff"
        rotation={180}
      >
        {fill => {
          return (
            <View style={styles.centerItem}>
               <Icon name="water-drop" size={50} color="#00e0ff" />
              <Text style ={styles.percentageTxt}>{currentCup} / {total} ml</Text>
            </View>
          );
        }}
      </AnimatedCircularProgress>
    </View>
  );
};

export default CircularProgressBar;

const styles = StyleSheet.create({
  CircularProgressBar: {
    alignItems: 'center',
    marginTop: 45,
  },
  centerItem: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  percentageTxt:{
    fontSize:18,
    fontWeight:"bold",
    paddingTop:8
  }
});
