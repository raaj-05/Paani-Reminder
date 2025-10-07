import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useContext } from 'react'
import { AppContext } from '../../Context/Context'

const DrinkBtn = ({DrinkBtnPress,currentCup}) => {

  return (
    <View>
      <TouchableOpacity style={styles.drinkBtn} onPress={DrinkBtnPress}>
        <Text style ={styles.drinkTxt}>Drinked : {currentCup}ml</Text>
      </TouchableOpacity>
    </View>
  )
}

export default DrinkBtn;

const styles = StyleSheet.create({
    drinkBtn:{
        alignItems:"center",
        marginTop:65,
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