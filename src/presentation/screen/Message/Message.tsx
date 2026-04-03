import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import { Colors, Fonts } from '../../theme/theme';
import { UserMessageUseCase } from '../../../domain/useCases/Dashboard/UserMessage.useCase';
import { DashboardRepository } from '../../../infrastructure/repositories/Dashboard/Dashboard.repository';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import CustomButton from '../../components/AllInputs/CustomButtons';
import CustomCards from '../../components/CustomCards';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';
import NoDataFound from '../../components/NoDataFound';
import { IUserMessageData } from '../../../domain/repositories/IDashboardRepository';
import RenderHtml, { HTMLContentModel, HTMLElementModel } from 'react-native-render-html';
import { UserMessageEntities } from '../../../domain/entities/Dashboard/UserMessage.entities';
import { isHtmlContent } from '../../utils/isHtmlContent';

interface MessageProps {
  navigation: any;
}

const Message: React.FC<MessageProps> = ({ navigation }) => {
  const messageUseCase = new UserMessageUseCase(new DashboardRepository());
  const [messageData, setMessageData] = useState<UserMessageEntities[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
 
  useEffect(() => {
    getMessage();
  }, []);

  const getMessage = async () => {
    try {
      setIsLoading(true);
      const message: IUserMessageData = await messageUseCase.execute();
      if (message.NoOfRecord > 0 && message.Data) {
        setMessageData(message.Data);
      } else {
        setMessageData([]);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsLoading(false);
    }
  }

  const handleGoToHome = () => {
    navigation.navigate('DrawerStack', {
      screen: 'Home',
    });
  }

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
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Message'}
        borderRadius={10}
      />
      <ScrollView>
        {isLoading ? (
          <View style={{ padding: 10 }}>
            <CustomShimmerEffect count={5} height={200} width="100%" borderRadius={8} />
          </View>
        ) : (
          <View style={{ padding: 10 }}>
            {messageData && messageData.length > 0 ? (
              <>
                {messageData.map((item: UserMessageEntities) => (
                  <View key={item.MsgId} style={{ marginBottom: 10 }}>
                    <CustomCards >
                      <View style={{ padding: 10, flexDirection: 'row', alignItems: 'center' }}>
                        <Image source={require('../../assets/images/chat.png')} style={{ width: 30, height: 30 }} />
                        <View style={{ marginLeft: 10, width: '85%' }}>
                          <Text style={{ color: Colors.primary_shades_bg_5, fontSize: 16, fontFamily: Fonts.PoppinsMedium }}>{item.MsgSubject}</Text>
                          {isHtmlContent(item.MsgContent) ? (
                            <RenderHtml
                              contentWidth={50}
                              source={{ html: item.MsgContent }} 
                              customHTMLElementModels={customHTMLElementModels}
                              renderersProps={renderersProps}
                              renderers={customRenderers}
                            />
                          ) : (
                            <Text style={{
                              fontSize: 12,
                              marginBottom: 15,
                              lineHeight: 18,
                              color: Colors.color_dark_gray,
                              fontFamily: Fonts.PoppinsRegular,
                              textAlign: 'justify',
                              paddingRight: 10,
                            }}>
                              {item.MsgContent}
                            </Text>
                          )}
                        </View>
                      </View>
                    </CustomCards>
                  </View>
                ))}
              </>
            ) : (
              <NoDataFound isApiCall={true} />
            )}
          </View>
        )
        }

      </ScrollView >
      <View style={styles.footer}>
        <View style={{ width: '100%' }}>
          <CustomButton
            title={"Skip To Home"}
            onPress={handleGoToHome}
            type={'Flat'}
            paddingVertical={10}
            paddingHorizontal={12}
            fontSize={16}
            isAPICall={false}
            disabled={false}
            bgColor={Colors.primary_shades_bg_5}
            fontFamily={Fonts.PoppinsMedium}
            radius={0}
            useGradient={true}
            gradientColors={[
              Colors.primary_shades_bg_2,
              Colors.primary_shades_bg_5,
            ]}
          />
        </View>
      </View>
    </View >
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    width: '100%',
  },
});

export default Message;
