import React, { useContext, useState } from 'react';
import { StyleSheet } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { AppContext } from '../../Context/Context';
import { View } from 'react-native/types_generated/index';

  const CupSize = ({cupSize, setCupSize}) => {
     const data = [
     { label: '100 ml', value: '100' },
     { label: '200 ml', value: '200' },
     { label: '250 ml', value: '250' },
     { label: '500 ml', value: '500' },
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
        placeholder="Cup Size (ml)"
        value={cupSize?.toString()}
        onChange={item => {
          setCupSize(Number(item.value)); 
          console.log(cupSize)
        }}
      />
     
    );
  };

  export default CupSize;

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
