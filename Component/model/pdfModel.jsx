// Component/model/pdfModel.jsx
// Component/model/pdfModel.js

import React, {useState, useEffect} from 'react';
import {Alert, Text, View, TouchableOpacity, Image, FlatList, ScrollView, Linking} from 'react-native';
import Modal from 'react-native-modal';
import AntDesign from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {useIsFocused} from '@react-navigation/native';
import kn from '../i18n/kn.json';

function PdfModalView() {
  const isFocused = useIsFocused();
  const [ModalVisible, setModalVisible] = useState(false);
  const [pdfData, setPdfData] = useState([]);

  const toggle = () => {
    setModalVisible(!ModalVisible);
  };

  useEffect(() => {
    let active = true;

    const fetchSavedPdf = async () => {
      try {
        const userDetails = await AsyncStorage.getItem('UserInfo');
        if (!userDetails) {
          if (active) {
            setPdfData([]);
            Alert.alert(kn.error, kn.pdfSignInRequired);
          }
          return;
        }

        const userInformation = JSON.parse(userDetails);
        const email = userInformation?.user?.email;
        if (!email) {
          throw new Error('Stored profile does not include an email.');
        }

        const url =
          'https://shineastrology.in/tamiljathagam-API/public/api/purchased-Kannada-Jathagam-Pdf-list';
        const data = {email};
        const response = await axios.post(url, data);

        if (!response?.data?.status) {
          throw new Error(response?.data?.message || 'PDF list request failed.');
        }

        if (active) {
          setPdfData(
            Array.isArray(response.data.data) ? response.data.data : [],
          );
        }
      } catch (error) {
        if (!active) return;
        setPdfData([]);
        console.warn('Saved PDF list could not be loaded:', error?.message);
        Alert.alert(kn.error, kn.pdfListLoadFailed);
      }
    };

    fetchSavedPdf();

    return () => {
      active = false;
    };
  }, [isFocused]);

  const handleDownload = async file => {
    if (!file) {
      Alert.alert(kn.error, kn.pdfOpenFailed);
      return;
    }

    const url = `https://shineastrology.in/tamiljathagam-API/public/kannada_jathagam_app_pdf/${encodeURIComponent(file)}`;
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.warn('Saved PDF could not be opened:', error?.message);
      Alert.alert(kn.error, kn.pdfOpenFailed);
    }
  };

  

  return (
    <ScrollView style={{flex:1}}>
      {/* {console.log('pdf data is ',Pdfdata)} */}
      <TouchableOpacity onPress={toggle}>
        <Image
          style={{height: 60, width: 60}}
          source={require('../../Image/dowload.png')}
        />
      </TouchableOpacity>

      <Modal
        isVisible={ModalVisible}
        // animationIn = 'slideInRight'
        // animationOut = 'slideOutRight'
        backdropOpacity={0.4}
        onBackdropPress={() => setModalVisible(false)}
        backdropColor="skyblue"
        onBackButtonPress={() => setModalVisible(false)}
        style={{
          flex: 1,
          justifyContent: 'flex-start',
          backgroundColor: 'white',
          margin: 0,
        }}>
        <View
          style={{
            backgroundColor: 'white',
            width: '100%',
            alignSelf: 'flex-end',
            paddingVertical: 20,
            borderTopLeftRadius: 40,
            borderTopRightRadius: 40,
          }}>
          <View style={{flexDirection: 'row', gap: 10, marginLeft: 30}}>
            <Text style={{fontSize: 16}}>{kn.pdfListTitle}</Text>
            
          </View>
          <View>
            <Text
              style={{
                marginTop: 20,
                fontSize: 16,
                borderBottomWidth: 0.5,
                paddingLeft: 20,
                paddingBottom: 10,
              }}>
              {kn.pdfListTitle}
            </Text>
          </View>

          <View style={{gap: 10, padding: 10}}>
  {pdfData.length > 0 ? (
    <FlatList
      data={pdfData}
      keyExtractor={(item, index) => `${item.pdf_file_name || 'pdf'}-${index}`}
      renderItem={({item}) => {
        const fileName = item.pdf_file_name || '';
        const displayName = fileName.toLowerCase().endsWith('.pdf')
          ? fileName
          : `${fileName}.pdf`;
        return (

          <View
            style={{
              alignItems: 'flex-end',
              height: 50,
              borderRadius: 10,
              width: '100%',
              backgroundColor: '#fff',
              elevation: 3,
              padding: 10,
              justifyContent: 'center',
              marginBottom:20
              
            }}>
              {/* {console.log('item',item.pdf_file_name)} */}
                {/* {item.pdf_file_name =="" || item.pdf_file_name == null ?"": */}
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text style={{flex: 1}} numberOfLines={1}>{displayName}</Text>
            {/* numberofLines={1} ellipseMode="tail" */}
           <TouchableOpacity onPress={() => handleDownload(fileName)}>
                <AntDesign
                  style={{paddingHorizontal: 10}}
                  name="download"
                  size={20}
                  color="black"
                />
              </TouchableOpacity>

              <TouchableOpacity
              onPress={() => handleDownload(fileName)}
                style={{
                  borderRadius: 5,
                  backgroundColor: '#6cd9e0',
                  width: 100,
                  height:39,
                  marginLeft: 5,
                }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: 'bold',
                    textAlign: 'center',
                    padding: 10,
                    color: 'white',
                  }}>
                  {kn.open}
                </Text>
              </TouchableOpacity>
            </View>
            {/* } */}
          </View>
          
        );
      }}
    />
  ) : (
    <Text>{kn.noDataFound}</Text>
  )}
</View>

          <TouchableOpacity
            style={{
              // marginTop: 20,
              backgroundColor: '#A81C1E',
              marginHorizontal: 60,
              padding: 10,
              borderRadius: 20,
              elevation: 5,
            }}
            onPress={toggle}>
            <Text style={{textAlign: 'center', fontSize: 16, color: 'white'}}>
              {kn.close}
            </Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </ScrollView>
  );
}

export default PdfModalView;
