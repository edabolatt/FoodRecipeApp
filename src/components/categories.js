import React from 'react';
import { View, Text , ScrollView, TouchableOpacity, Image} from 'react-native';
import { categoryData } from '../constants';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { CachedImage } from '../helpers/image';



export default function Categories({categories,activeCategory, handleChangeCategory}) {

    return (
        <View>
            <ScrollView 
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{paddingHorizontal: 15}}
            >
                {
                    categories.map((cat,index) => {

                        let isActive =  cat.strCategory == activeCategory;
                        let activeButtonClass = isActive? '#8f3b76': 'black';
                        return(
                            <TouchableOpacity
                            key={index}
                            onPress={() => handleChangeCategory(cat.strCategory)}
                            style = {{flexDirection: 'column', alignItems: 'center'}}
                            >
                                <View style = {{borderRadius: 9999, padding: 6} + activeButtonClass}>
                                    {/*<Image source= {{uri: cat.strCategoryThumb}} 
                                              style = {{width: hp(6), height: hp(6), borderRadius: 9999 , marginTop: 5, marginRight:15, marginLeft:15}}
                                    />*/}
                                    <CachedImage 
                                        uri = {cat.strCategoryThumb}
                                        style = {{width: hp(6), height: hp(6), borderRadius: 9999 , marginTop: 5, marginRight:15, marginLeft:15}}
                                    />

                                </View>
                                <Text style= {{color: '#553772', fontSize: hp(1.6), fontWeight: 'bold'}}>
                                        {cat.strCategory}
                                </Text>



                            </TouchableOpacity>
                        )
                    })
                }

            </ScrollView>
        </View>
    )
}
