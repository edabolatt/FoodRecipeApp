import React from 'react';
import { View, Text, Pressable, Image } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import MasonryList from '@react-native-seoul/masonry-list';
import { mealData } from '../constants';
import Loading from './loading';
import { CachedImage } from '../helpers/image';
import { useNavigation } from '@react-navigation/native';

export default function Recipes({categories, meals}) {
    const navigation = useNavigation();
    return (
        <View style = {{marginHorizontal: 16, marginBottom: 12}}>
            <Text style = {{fontSize: hp(3), fontWeight: '600', color: '#553772', marginTop: 16, marginBottom:15}}>Recipes</Text>
            <View>
                {
                    categories.length==0 || meals.length== 0? (
                        <Loading size="large" style={{marginTop:20}} />
                    ): (

                        <MasonryList
                            data={meals}
                            keyExtractor={(item) => item.idMeal}
                            numColumns={2}
                            showsVerticalScrollIndicator={false}
                            renderItem={({item, i}) => <RecipeCard item = {item} index={i} navigation = {navigation} />}
                            //refreshing={isLoadingNext}
                            //onRefresh={() => refetch({first: ITEM_CNT})}
                            onEndReachedThreshold={0.1}
                            //onEndReached={() => loadNext(ITEM_CNT)}
                        />
                    )
                }
            </View>
        </View>
    )
}

const RecipeCard = ({item,index,navigation}) => {
    let isEven = index %2 == 0;
    return (
        <View>
            <Pressable
                style = {{width: '100%',display: 'flex',justifyContent: 'center',marginBottom: 16, paddingLeft: isEven? 0:8, paddingRight: isEven? 8:0 }}
                onPress = {() => navigation.navigate('RecipeDetail', {...item})}
            >
                {/*<Image 
                    source = {{uri: item.strMealThumb}}
                    style = {{width: '100%', height:index%3==0? hp(25): hp(35), backgroundColor: 'rgba(0, 0, 0, 0.05)', borderRadius: 35}}
                /> */}
                <CachedImage 

                     uri = {item.strMealThumb}
                     style = {{width: '100%', height:index%3==0? hp(25): hp(35), backgroundColor: 'rgba(0, 0, 0, 0.05)', borderRadius: 35}}
                
                />

                <Text style={{fontWeight: '600', marginLeft: 8, color: '#1f306e', fontSize: hp(1.5)}}>
                    {
                        item.strMeal.length>20? item.strMeal.slice(0,20) + '...': item.strMeal
                    }

                </Text>

            </Pressable>
        </View>
    )
}
