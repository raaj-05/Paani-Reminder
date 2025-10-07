import React, { useContext, useState } from 'react';
import { StyleSheet } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { AppContext } from '../../Context/Context';


 
  const DailyGoal = ({dailyGoal, setDailyGoal}) => {
    

     const data = [
    { label: '1000 ml', value: '1000' },
    { label: '2000 ml', value: '2000' },
    { label: '3000 ml', value: '3000' },
    { label: '4000 ml', value: '4000' },
  ];

    

    return (
      <Dropdown
        style={styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        iconStyle={styles.iconStyle}
        data={data}
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder="Daily Goal (ml)"
        value={dailyGoal?.toString()}
        onChange={item => {
          setDailyGoal(Number(item.value));
        }}
      />
    );
  };

  export default DailyGoal;

  const styles = StyleSheet.create({
    dropdown: {
      margin: 16,
      height: 50,
      borderBottomColor: 'black',
      borderBottomWidth: 0.5,
    },
    icon: {
      marginRight: 5,
    },
    placeholderStyle: {
      fontSize: 16,
    },
    selectedTextStyle: {
      fontSize: 16,
    },
    iconStyle: {
      width: 20,
      height: 20,
    },
  });
