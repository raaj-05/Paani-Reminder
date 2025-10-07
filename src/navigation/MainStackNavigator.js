import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import SettingScreen from "../screens/SettingScreen";
import HistoryScreen from "../screens/HistoryScreen";

const Stack = createNativeStackNavigator();

const MainStackNavigator = ()=>{
    return(
        
            <Stack.Navigator  screenOptions={{ headerShown: false }}>
                <Stack.Screen name="HomeScreen" component={HomeScreen}  />
                <Stack.Screen name="SettingScreen" component={SettingScreen}/>
                <Stack.Screen name="HistoryScreen" component={HistoryScreen}/>
            </Stack.Navigator>
        

    )
}

export default MainStackNavigator;