import React, { useContext, useState } from 'react';
import { StyleSheet } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { AppContext } from '../../Context/Context';



  const ReminderInterval = ({reminderInterval, setReminderInterval}) => {
    const data = [
    { label: '1 hr', value: '1' },
    { label: '2 hr', value: '2' },
    { label: '3 hr', value: '3' },
    { label: '4 hr', value: '4' },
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
        placeholder="Reminder Interval (hour)"
        value={reminderInterval?.toString()}
        onChange={item => {
          setReminderInterval(Number(item.value));
        }}
      />
    );
  };

  export default ReminderInterval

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
