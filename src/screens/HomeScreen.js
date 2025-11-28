import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Image, TextInput } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Categories from '../components/categories';
import axios from 'axios';
import Recipes from '../components/recipes';

export default function HomeScreen() {
    const [activeCategory, setActiveCategory] = useState('Beef');
    const [categories, setCategories] = useState([]);
    const [meals, setMeals ] = useState([]);

    useEffect(() => {
        getCategories();
        getRecipes();
    }, []) 

    const handleChangeCategory = category =>{
        getRecipes(category);
        setActiveCategory(category);
        setMeals([]);
    }

    const getCategories = async () => {
        try {
            const response = await axios.get('https://themealdb.com/api/json/v1/1/categories.php');
            //console.log('got categories: ', response.data);
            if (response && response.data) {
                setCategories(response.data.categories); 
            }
        } catch (err) {
            console.log('error: ', err.message);
        }
    };
    const getRecipes = async ( category = "Beef" ) => {
        try {
            const response = await axios.get(`https://themealdb.com/api/json/v1/1/filter.php?c=${category}`);
            //console.log('got recipes: ', response.data);
            if (response && response.data) {
                setMeals(response.data.meals);
            }
        } catch (err) {
            console.log('error: ', err.message);
        }
    };

    return (
        <View style={{ backgroundColor: '#f5487f', flex: 1 }}>
            <StatusBar style="light" />
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 50 }}>
                <View style={{ position: 'absolute', top: 60, left: 10 }}>
                    <Image
                        source={require('../../assets/images/lady.png')}
                        style={{ height: hp(5), width: hp(5.5) }}
                    />
                </View>

                <View style={{ position: 'absolute', top: 60, right: 10 }}>
                    <Image
                        source={require('../../assets/images/notification.png')}
                        style={{ height: hp(5), width: hp(5.5) }}
                    />
                </View>

                <View style={{ position: 'absolute', top: 130, left: 10 }}>
                    <Text style={{ fontSize: hp(2.0), color: '#1f306e', fontWeight: 'bold' }}>Hello,</Text>
                    <View>
                        <Text style={{ fontSize: hp(3.8), color: '#1f306e', fontWeight: 'bold' }}>
                            Make your own food
                        </Text>
                    </View>
                    <Text style={{ fontSize: hp(3.8), color: '#1f306e', fontWeight: 'bold' }}>
                        stay at
                        <Text style={{ fontSize: hp(3.8), color: '#8f3b76' }}> home</Text>
                    </Text>
                </View>

                <View
                    style={{
                        marginLeft: 16,
                        marginRight: 16,
                        flexDirection: 'row',
                        alignItems: 'center',
                        borderRadius: 9999,
                        backgroundColor: 'rgba(0, 0, 0, 0.05)',
                        padding: 6,
                        marginTop: 250,
                    }}
                >
                    <TextInput
                        placeholder="Search any recipe"
                        placeholderTextColor={'white'}
                        style={{ fontSize: hp(1.7), marginBottom: 4, paddingLeft: 12, letterSpacing: 1 }}
                    />
                    <View style={{ backgroundColor: 'white', borderRadius: 9999, padding: 12, left: 170 }}>
                        <Image
                            source={require('../../assets/images/icons8-search-64.png')}
                            style={{ height: hp(2.5), width: hp(2.5) }}
                        />
                    </View>
                </View>

                <View>
                   { categories.length > 0 && <Categories categories={categories} activeCategory={activeCategory} handleChangeCategory={handleChangeCategory} />}
                </View>

                <View>
                    <Recipes meals= {meals} categories={categories}/>
                </View>

            </ScrollView>
        </View>
    );
}