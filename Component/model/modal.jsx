// Component/model/modal.jsx

import React, {useState, useEffect} from 'react';
import {Alert, Text, View, TouchableOpacity, Image, Linking} from 'react-native';
import Modal from 'react-native-modal';
import {Modalmenu} from '../Data/List';
import AntDesign from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';
import kn from '../i18n/kn.json';

function ModalView({handlescroll}) {
  const [isModalVisible, setModalVisible] = useState(false);
  const [Email, setEmail] = useState('');
  const [photo, setPhoto] = useState('');

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const [scrolllist,setscrolllist] = useState(0);

  useEffect(()=>{
    if(scrolllist!=0) {
     
      handlescroll(scrolllist)
      setModalVisible(false);
    }
  },[scrolllist, handlescroll])

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const storedProfile = await AsyncStorage.getItem('UserInfo');
        if (!storedProfile) return;

        const userInfo = JSON.parse(storedProfile);
        setEmail(userInfo?.user?.givenName || userInfo?.user?.name || '');
        setPhoto(userInfo?.user?.photo || '');
      } catch (error) {
        console.warn('Profile information could not be loaded:', error?.message);
        Alert.alert(kn.error, kn.tryAgain);
      }
    };

    loadProfile();
  },[])

  const contactSupport = () => {
    Linking.openURL('tel:+919787420717').catch(error => {
      console.warn('Support call could not be started:', error?.message);
      Alert.alert(kn.error, kn.tryAgain);
    });
  };

  return (
   
    <View style={{}}>
        <TouchableOpacity onPress={toggleModal}>
           {/* <Text style={{textAlign:'center',fontSize:17}}>Menu</Text> */}
           <Image  style={{height:70,width:60}} source={require("../../Image/menu-icon.png")} />
           </TouchableOpacity>
     
      <Modal isVisible={isModalVisible}
      // animationIn = 'slideInRight'
      // animationOut = 'slideOutRight'
      backdropOpacity = {0.4}
      onBackdropPress = {toggleModal}
      backdropColor = 'skyblue'
      onBackButtonPress={toggleModal}
      style={{
        flex:1,
        justifyContent:'flex-end',
        margin:0
      }}>
        <View style={{backgroundColor:"white",width:'100%',alignSelf:'flex-end',paddingVertical:20,borderTopLeftRadius:40,borderTopRightRadius:40}}>
        <View style={{flexDirection:'row',gap:10,marginLeft:30}}>
        
               {photo ? (
                 <Image source={{uri:photo}} style={{height:50,width:50,borderRadius:50}} />
               ) : (
                 <AntDesign name="user" size={40} color="#173D32" />
               )}
             
                <Text style={{fontSize:19,fontWeight:"bold",padding:10}}>{Email}</Text>
                {/* <AntDesign name='sharealt' size={20} color='black'/> */}
                </View>
          <View >
            {Modalmenu.map((item,index)=>(
                <>
            
              <View>
              <TouchableOpacity onPress={() => setscrolllist(index+1)}>
                <Text style={{marginTop:20,fontSize:18,borderBottomWidth:0.5,paddingLeft:20,paddingBottom:10,fontWeight:"bold"}}>{item.data}</Text>
              </TouchableOpacity>
              
                </View>
                </>
            ))}
          </View>
          <TouchableOpacity onPress={contactSupport}>
          <Text style={{fontSize:16,padding:20}}>{kn.support}: +919787420717 </Text></TouchableOpacity>
       <TouchableOpacity style={{marginTop:20,backgroundColor:"#e40f13",marginHorizontal:60,padding:10,borderRadius:20,elevation:5}} onPress={toggleModal}>
       
        <Text style={{textAlign:'center',fontSize:16,color:"white"}}>{kn.close}</Text>
        </TouchableOpacity>
          
          </View>
          
        
        
      </Modal>
      </View>
    
  );
}

export default ModalView;