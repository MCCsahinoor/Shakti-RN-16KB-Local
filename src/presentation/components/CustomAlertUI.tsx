import React, { FC, memo, useEffect, useState } from 'react';
import { Pressable, Text, View, StyleSheet, Image, Modal, ScrollView } from 'react-native';
import LottieView from 'lottie-react-native';
import CustomToastUI from './CustomToastUI';
import { Colors, Fonts } from '../theme/theme';
import CustomButton from './AllInputs/CustomButtons';
import { SafeAreaView } from 'react-native-safe-area-context';
import RenderHtml, { HTMLContentModel, HTMLElementModel } from 'react-native-render-html';

const icons = {
  alert:
    'https://bpilmobile.bergerindia.com/VIRTUAL_DOCS/SUVIDHA_API/Application/Application_Image/lotty/alert.json',
  document:
    'https://bpilmobile.bergerindia.com/VIRTUAL_DOCS/SUVIDHA_API/Application/Application_Image/lotty/document.json',
  success:
    'https://bpilmobile.bergerindia.com/VIRTUAL_DOCS/SUVIDHA_API/Application/Application_Image/lotty/successAnimation.json',
};
export interface I_CustomAlertUI {
  skipNow: Function;
  confirmAction: Function;
  allowSkip: Boolean;
  headerText: string;
  confirmActionButtonText: string;
  subHeaderText?: string;
  skipButtonText?: string;
  isAPICall?: any;
  bothSolidButton?: any;
  iconName?: string | 'alert';
  htmlMessage?: boolean;
  hideModal?: Function;
  modalVisible?: boolean;
  onBackdropPress?: Function;
}
//Dynamic  icon view
const getIcon = (iconName?: string) => {
  return icons[iconName as keyof typeof icons] || icons.alert;
};
const CustomAlertUI: FC<I_CustomAlertUI> = ({
  modalVisible,
  skipNow,
  confirmAction,
  allowSkip,
  headerText,
  subHeaderText,
  confirmActionButtonText,
  skipButtonText,
  isAPICall,
  bothSolidButton,
  iconName,
  hideModal,
  htmlMessage,
  onBackdropPress,
}) => {
  const iconSource = getIcon(iconName);

  const customHTMLElementModels = {
    ul: HTMLElementModel.fromCustomModel({
      tagName: 'ul',
      mixedUAStyles: {
        marginLeft: 5,
        width: '95%',
        textAlign: 'justify',
        fontSize: 10,
      },
      contentModel: HTMLContentModel.block,
    }),
    li: HTMLElementModel.fromCustomModel({
      tagName: 'li',
      mixedUAStyles: {
        textAlign: 'justify',
        marginBottom: 10,
        fontSize: 12,
      },
      contentModel: HTMLContentModel.block,
    }),
    p: HTMLElementModel.fromCustomModel({
      tagName: 'p',
      mixedUAStyles: {
        marginLeft: 0,
        fontSize: 9,
        marginBottom: 10,
      },
      contentModel: HTMLContentModel.block,
    }),
  };
  const renderersProps = {
    img: {
      enableExperimentalPercentWidth: true,
    },
  };

  const customRenderers = {
    p: ({ tnode }: any) => {
      const getTextContent = (node: any): string => {
        if (node.type === 'text') {
          return node.data || '';
        }
        if (node.children && node.children.length > 0) {
          return node.children.map((child: any) => getTextContent(child)).join('');
        }
        return '';
      };

      return (
        <Text style={{
          fontSize: 12,
          marginBottom: 15,
          lineHeight: 18,
          color: Colors.color_dark_gray,
          fontFamily: Fonts.PoppinsRegular,
          textAlign: 'justify',
          paddingRight: 10,
        }}>
          {getTextContent(tnode)}
        </Text>
      );
    },
    img: ({ tnode }: any) => {
      const { src } = tnode.attributes;
      const [imageError, setImageError] = useState(false);
      return !imageError ? (
        <Image
          style={{ width: '100%', height: 100 }}
          source={{ uri: src.startsWith('//') ? `https:${src}` : src }}
          onError={() => setImageError(true)}
        />
      ) : (
        <Image
          style={{ width: '100%', height: 100 }}
          source={{
            uri: 'https://bpilmobile.bergerindia.com/VIRTUAL_DOCS/SUVIDHA_API/Application/Application_Image/no_image_available.jpg',
          }}
        />
      );
    },
  };


  return (
    <SafeAreaView>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        statusBarTranslucent={true}>
        <Pressable onPress={() => onBackdropPress ? onBackdropPress() : hideModal?.()}>
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <View
                style={{ alignItems: 'center', marginTop: -30, marginBottom: 0 }}>
                <LottieView
                  // source={iconSource}
                  source={{ uri: iconSource }}
                  style={{ width: 100, height: 70, transform: 'scale(1.4)' }}
                  autoPlay
                  loop
                />
              </View>

              {headerText !== '' && (
                <Text style={styles.modalText}>{headerText}</Text>
              )}
              {subHeaderText &&
                (htmlMessage ?
                  <ScrollView
                    style={{ height: 120, width: '100%', marginTop: 10 }}
                    showsVerticalScrollIndicator={true}
                    showsHorizontalScrollIndicator={false}
                  >
                    <RenderHtml
                      contentWidth={50}
                      source={{ html: subHeaderText }}
                      customHTMLElementModels={customHTMLElementModels}
                      renderersProps={renderersProps}
                      renderers={customRenderers}
                    />
                  </ScrollView>
                  : (
                    <Text style={styles.modalSubText}> {subHeaderText} </Text>
                  ))} 
              <SafeAreaView edges={['bottom']}>
                <View style={styles.fixedButton}>
                  {allowSkip && (
                    <View style={{ width: '45%' }}>
                      <CustomButton
                        title={skipButtonText ? skipButtonText : 'Skip for now'}
                        onPress={() => skipNow()}
                        type={'Stroked'}
                        key={'skip'}
                        paddingVertical={10}
                        paddingHorizontal={5}
                        fontSize={13}
                        disabled={isAPICall}
                        bgColor={Colors.primary_shades_bg_5}
                        isAPICall={false}
                        radius={8}
                      />
                    </View>
                  )}
                  <View style={{ width: allowSkip ? '45%' : '100%' }}>
                    <CustomButton
                      title={confirmActionButtonText}
                      onPress={() => confirmAction()}
                      type={'Flat'}
                      key={'skip'}
                      paddingVertical={10}
                      paddingHorizontal={5}
                      fontSize={13}
                      disabled={isAPICall}
                      bgColor={Colors.primary_shades_bg_5}
                      isAPICall={false}
                      radius={8}
                      useGradient={true}
                      gradientColors={[
                        Colors.primary_shades_bg_2,
                        Colors.primary_shades_bg_5,
                      ]}
                    />
                  </View>
                </View>
              </SafeAreaView>
            </View>
          </View>
        </Pressable>
        <CustomToastUI />
      </Modal>
    </SafeAreaView>
  );
};

export default memo(CustomAlertUI);

const styles = StyleSheet.create({
  profileInfo: {
    padding: 10,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalView: {
    position: 'absolute',
    bottom: 60,
    backgroundColor: 'white',
    borderRadius: 5,
    padding: 10,
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: '90%',
  },
  modalText: {
    marginBottom: 0,
    marginTop: 5,
    color: Colors.primary_shades_bg_2,
    fontFamily: Fonts.RobotoMedium,
    fontSize: 15,
    textAlign: 'center',
  },
  fixedButton: {
    backgroundColor: Colors.full_white,
    paddingHorizontal: 5,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  centeredView: {
    alignItems: 'center',
    backgroundColor: 'rgba(52, 52, 52, 0.5)',
    height: '100%',
    marginTop: 'auto',
  },
  modalSubText: {
    color: Colors.color_dark_gray,
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 5,
  },
  customComponentsContainer: {
    marginTop: 10,
    paddingHorizontal: 10,
  },
});
