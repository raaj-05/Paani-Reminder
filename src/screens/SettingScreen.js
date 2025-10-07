import { StyleSheet, Text, View , TextInput, Alert} from 'react-native';
import React, { useContext, useState } from 'react';
import DailyGoal from '../component/SettingScreenComponent/DailyGoal';
import CupSize from '../component/SettingScreenComponent/CupSize';
import ReminderInterval from '../component/SettingScreenComponent/ReminderInterval';
import SaveSettingBtn from '../component/SettingScreenComponent/SaveSettingBtn';
import { AppContext } from '../Context/Context';
import { useNavigation } from '@react-navigation/native';


const SettingScreen = () => {
  const navigation = useNavigation()

  const {setCurrent,setTotal,setInterval}= useContext(AppContext)

  const [dailyGoal, setDailyGoal] = useState(null)
  const [cupSize, setCupSize] = useState(null)
  const [reminderInterval, setReminderInterval] = useState(null)

  const handleSave =()=>{
     if (!dailyGoal || !cupSize || !reminderInterval) {
    Alert.alert('Missing Fields', 'Please fill out all fields before saving.');
    return; 
  }

  setTotal(parseInt(dailyGoal));
  setCurrent(parseInt(cupSize));
  setInterval(parseInt(reminderInterval));
  
  Alert.alert('Success', 'Settings saved successfully!');
  navigation.navigate('HomeScreen');

  }

  return (
    <View style={styles.container}>
      <Text style={styles.settingTxt}>Setting</Text>
      <DailyGoal dailyGoal={dailyGoal} setDailyGoal={setDailyGoal}/>
      <CupSize cupSize={cupSize} setCupSize={setCupSize}/>
      <ReminderInterval reminderInterval={reminderInterval} setReminderInterval={setReminderInterval}/>
      <SaveSettingBtn handleSave={handleSave}/>
    </View>
  );
};

export default SettingScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  settingTxt: {
    fontSize: 34,
    fontWeight: '500',
  },
});
