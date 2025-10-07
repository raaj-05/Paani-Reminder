import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import SettingScreen from '../../screens/SettingScreen'
import { useNavigation } from '@react-navigation/native';

const HistorySettingBtn = () => {
   const navigation = useNavigation()
  return (
    <View style={styles.container}>
      <TouchableOpacity  onPress={()=> navigation.navigate('SettingScreen')}>
        <Text style={styles.clickabletxt}>Setting</Text>
     </TouchableOpacity>
     <TouchableOpacity onPress={()=>navigation.navigate('HistoryScreen')}>
        <Text style={styles.clickabletxt}>History</Text>
     </TouchableOpacity>
    </View>
  )
}

export default HistorySettingBtn

const styles = StyleSheet.create({
    container:{
        flexDirection:"row",
        justifyContent:"space-around"
    },
    clickabletxt:{
        fontSize:24,
        fontWeight:"400"
    }
})