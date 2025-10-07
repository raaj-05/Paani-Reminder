import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'


const SaveSettingBtn = ({handleSave}) => {
  return (
    <View>
      <TouchableOpacity style={styles.drinkBtn} onPress={handleSave}>
        <Text style ={styles.drinkTxt}>Save </Text>
      </TouchableOpacity>
    </View>
  )
}

export default SaveSettingBtn 

const styles = StyleSheet.create({
    drinkBtn:{
        alignItems:"center",
        marginTop:40,
        height:49,
        backgroundColor:"#00e0ff",
        borderRadius:12
    },
    drinkTxt:{
        flex:1,
        textAlignVertical:"center",
        fontWeight:"500",
        fontSize:25,
        color:"#ffff"
    }
})