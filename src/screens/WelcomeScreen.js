import React , {useEffect} from 'react';
import { View, Text, StyleSheet , Image} from 'react-native';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';

export default function WelcomeScreen() {

    const navigation = useNavigation();

    useEffect(()=>{

        setTimeout(()=> navigation.navigate('Home'), 2500)

    },[])

    return (

        <View style ={styles.welcomescreen}>

            <StatusBar style= 'light' />

            <View>
                 <Image source = {require('../../assets/images/welcome.png')}
                                  style = {{width: hp(28), height: hp(40)}} />
            </View>

            <View style = {styles.welcomescreenwrite}>
                <Text style ={{color: '#1f306e', fontWeight: 'bold', fontSize: 60, marginTop: 24}}>
                    FOODIE
                </Text>
                <Text style ={{color: '#1f306e', fontWeight: 'bold', fontSize: 20, marginTop: 10}}>
                    Food is always right!
                </Text>
            </View>


        </View>
        
    
    );
}

const styles = StyleSheet.create({
    welcomescreen: {
        flex: 1,
        backgroundColor: '#f5487f',
        justifyContent: 'center',
        alignItems: 'center',
    },

    welcomescreenwrite: {
        justifyContent: 'center',
        alignItems: 'center',
    }

});