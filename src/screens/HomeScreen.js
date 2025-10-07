import { Alert, StyleSheet, Text, View } from 'react-native'
import React, { useContext, useState } from 'react'
import CircularProgressBar from '../component/HomeScreenComponent/CircularProgressBar'
import TimeDate from '../component/HomeScreenComponent/TimeDate'
import DrinkBtn from '../component/HomeScreenComponent/DrinkBtn'
import HorizontalLine from '../component/HomeScreenComponent/HorizontalLine'
import HistorySettingBtn from '../component/HomeScreenComponent/HistorySettingBtn'
import { AppContext } from '../Context/Context'

const HomeScreen = () => {
 
  const{interval,current,total}=useContext(AppContext)

   const [currentCup, setCurrentCup] = useState(0)

  const DrinkBtnPress = () => {
  if (total === currentCup) {
    Alert.alert("Goal Completed");
  } else {
    setCurrentCup(currentCup + current);
    Alert.alert(`Congrats! You drink ${current} ml`);
  }
};
  console.log(`${current} value `)
  console.log(`${currentCup} is the`)

  return (
    <View style={styles.container}>
      <Text style={styles.paniTxt}>Pani  Reminder</Text>
      <TimeDate/>
      <CircularProgressBar currentCup ={currentCup}/>
      <DrinkBtn DrinkBtnPress ={DrinkBtnPress} currentCup ={currentCup}/>
      <Text style={styles.reminderTxt}>Next Reminder in: {interval} hr</Text>
      <HorizontalLine/>
      <HistorySettingBtn/>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container:{
    flex:1,
    padding:24
  },
  paniTxt:{
    fontSize:34,
    fontWeight:"500",
  },
  reminderTxt:{
    marginTop:50,
    fontSize:28,
    textAlign:"center"
    
  }
})