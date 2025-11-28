import { StatusBar } from 'expo-status-bar';
import React ,{useState, useEffect, Component} from 'react';
import { View, Text, ScrollView, TouchableOpacity , Image} from 'react-native';
import { CachedImage } from '../helpers/image';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import Loading from '../components/loading';
import YoutubeIframe from 'react-native-youtube-iframe';



export default function RecipeDetailScreen(props) {
    let item = props.route.params;
    const [isFavourite, setIsFavourite] = useState(false);
    const navigation = useNavigation();
    const [meal, setMeal] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getMealData(item.idMeal);
    }, [])

    const getMealData = async ( id ) => {
        try {
            const response = await axios.get(`https://themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
            //console.log('got meal data: ', response.data);
            if (response && response.data) {
                setMeal(response.data.meals[0]);
                setLoading(false);
            }
        } catch (err) {
            console.log('error: ', err.message);
        }
    };

    const ingredientsIndexes = (meal) =>{
        if(!meal) return [];
        let indexes = [];
        for (let i=1; i<=20; i++){
            if(meal['strIngredient' + i]){
                indexes.push(i);
            }
        }
        return indexes;
    }

    const getYoutubeVideoId = url => {
        const regex = /[?&]v=([^&]+)/;
        const match = url.match(regex);
        if (match && match[1]) {
            return match[1];
        }
        return null;
    }

    return (
        <ScrollView style = {{backgroundColor: '#c7417b', flex:1}}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{paddingBottom: 30}}
        >
        <StatusBar style = {"light"}/>

        <View style = {{flexDirection: 'row', justifyContent: 'center'}}>
            <CachedImage
                uri = {item.strMealThumb}
                style = {{width: wp(98), height: hp(50), borderRadius: 53, borderBottomLeftRadius: 40, borderBottomRightRadius: 40, marginTop: 4}}
            />   
        </View>

        <View style = {{width: '100%',position: 'absolute',flexDirection: 'row',justifyContent: 'space-between',alignItems: 'center', paddingTop:56}}>
            <TouchableOpacity onPress = {()=> navigation.goBack()}>
            <Image
                source={require('../../assets/images/pngwing.com.png')}
                style={{ height: hp(3.5), width: hp(6.5), padding: 8,borderRadius: 9999,marginLeft: 20, }}
            />
            </TouchableOpacity>
            <TouchableOpacity onPress = {()=> setIsFavourite(!isFavourite)}>
            <Image
                source={isFavourite
                        ? require('../../assets/images/pinkheart.png')
                        : require('../../assets/images/grayheart.png')}
                style={{ height: hp(5.5), width: hp(5.9),marginRight: 20, size:3 }}
            />
            </TouchableOpacity>
                </View>

                    {
                        loading? (
                        <Loading size= "large" style={{marginTop: 16}} />
                        ):(
                <View style={{ paddingHorizontal: 16, flex: 1, justifyContent: 'space-between', paddingTop: 32 }}>
                    <View style={{ marginBottom: 8 }}>
                        <Text style={{ fontSize: hp(3), fontWeight: 'bold', flex: 1, color: '#1f306e' }}>
                            {meal?.strMeal}
                         </Text>
                        <Text style={{ fontSize: hp(2), fontWeight: 'medium', flex: 1, color: '#1f306e' }}>
                            {meal?.strArea}
                        </Text>
                    </View>

  
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
    
                        <View style={{ alignItems: 'center', justifyContent: 'center', borderRadius: 9999 }}>
                            <View
                                 style={{
                                         height: hp(11),
                                         width: hp(6.5),
                                         backgroundColor: 'white',
                                         justifyContent: 'center',
                                         alignItems: 'center',
                                         borderRadius: 9999,
                                         paddingVertical: 8
                                        }}
                            >
                                <Image
                                    source={require('../../assets/images/time.png')}
                                    style={{ height: hp(4.5), width: hp(4.5), padding: 8, borderRadius: 9999 }}
                                />
                                <Text style={{ fontSize: hp(2), fontWeight: 'bold', marginTop: 5 }}>35</Text>
                                <Text style={{ fontSize: hp(1.3), fontWeight: 'bold', marginTop: 5 }}>Mins</Text>
                            </View>
                        </View>

    
                        <View style={{ alignItems: 'center', justifyContent: 'center', borderRadius: 9999 }}>
                            <View
                                style={{
                                    height: hp(11),
                                    width: hp(6.5),
                                    backgroundColor: 'white',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    borderRadius: 9999,
                                    paddingVertical: 8
                                }}
                            >
                                <Image
                                    source={require('../../assets/images/people.png')}
                                    style={{ height: hp(4.5), width: hp(4.5), padding: 8, borderRadius: 9999 }}
                                />
                                <Text style={{ fontSize: hp(2), fontWeight: 'bold', marginTop: 5 }}>2</Text>
                                <Text style={{ fontSize: hp(1.3), fontWeight: 'bold', marginTop: 5 }}>People</Text>
                            </View>
                        </View>

    
                        <View style={{ alignItems: 'center', justifyContent: 'center', borderRadius: 9999 }}>
                            <View
                                style={{
                                    height: hp(11),
                                    width: hp(6.5),
                                    backgroundColor: 'white',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    borderRadius: 9999,
                                    paddingVertical: 8
                                }}
                            >
                                <Image
                                    source={require('../../assets/images/fire.png')}
                                    style={{ height: hp(4.5), width: hp(4.5), padding: 8, borderRadius: 9999 }}
                                />
                                <Text style={{ fontSize: hp(2), fontWeight: 'bold', marginTop: 5 }}>135</Text>
                                <Text style={{ fontSize: hp(1.3), fontWeight: 'bold', marginTop: 5 }}>Cal</Text>
                            </View>
                        </View>

    
                    <View style={{ alignItems: 'center', justifyContent: 'center', borderRadius: 9999 }}>
                        <View
                            style={{
                                height: hp(11),
                                width: hp(6.5),
                                backgroundColor: 'white',
                                justifyContent: 'center',
                                alignItems: 'center',
                                borderRadius: 9999,
                                paddingVertical: 8
                            }}
                        >
                            <Image
                                source={require('../../assets/images/square.png')}
                                style={{ height: hp(4.5), width: hp(4.5), padding: 8, borderRadius: 9999 }}
                            />
                            <Text style={{ fontSize: hp(1.3), fontWeight: 'bold', marginTop: 5 }}>Easy</Text>
                        </View>
                    </View>
                </View>
                
                <View style={{marginBottom:10}}>
                    <Text style={{fontSize: hp(2.5), fontWeight: 'bold', flex: 1, marginTop: 15,marginBottom:10, color: '#1f306e'}}>
                            Ingredients
                    </Text>
                    <View style={{marginLeft: 12, marginBottom: 8}}> 
                            {
                                ingredientsIndexes(meal).map(i=>{
                                    return(
                                        <View key={i} style={{flexDirection: 'row', alignItems: 'flex-start',marginRight: 16}}>
                                            <View style={{height: hp(1.5), width: hp(1.5), backgroundColor: 'white', borderRadius: 9999, marginTop:10}}/>

                                            <View style={{flexDirection: 'row', alignItems: 'flex-start',marginRight: 8}}>
                                                <Text style ={{marginLeft: 8 , fontWeight: 'bold',fontSize: hp(1.7)}}> {meal['strMeasure' + i]} </Text>
                                                <Text style={{fontWeight: 'bold', fontSize: hp(1.7)}}> {meal['strIngredient' + i]} </Text>
                                            </View>
                                        </View>
                                    )
                                })
                            }
                    </View>

                </View>

                <View style={{marginBottom:16}}>
                    <Text style={{fontSize: hp(2.5), fontWeight: 'bold', flex: 1, marginTop: 2,marginBottom: 10, color: '#1f306e'}}>
                            Instructions
                    </Text>
                    <Text style={{fontSize: hp(1.8)}}>
                            {
                                meal?.strInstructions
                            }
                    </Text>
                </View>

                {
                    meal.strYoutube && (
                        <View style={{marginBottom: 16}}>
                            <Text style={{fontSize: hp(2.5), fontWeight: 'bold', flex: 1, marginTop: 2,marginBottom: 10, color: '#1f306e'}}>
                                Recipe Video
                            </Text>

                            <View>
                                <YoutubeIframe
                                    videoId= {getYoutubeVideoId(meal.strYoutube)}
                                    height={hp(30)}
                                />
                            </View>
                        </View>
                    )
                }

            </View>
            )
         }

        </ScrollView>
    )
}
