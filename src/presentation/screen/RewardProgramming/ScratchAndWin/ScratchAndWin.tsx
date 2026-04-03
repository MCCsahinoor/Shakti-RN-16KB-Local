import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  Animated,
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {Colors, Fonts} from '../../../theme/theme';
import {useImage} from '@shopify/react-native-skia';
import {ScratchAndWinRepository} from '../../../../infrastructure/repositories/RewardProgramming/ScratchAndWin/ScratchAndWinRepository';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import GiftCard from '../Components/GiftCard';
import LottieView from 'lottie-react-native';
import ScratchCard from '../../../components/ScratchCard/ScratchCard';
import LinearGradient from 'react-native-linear-gradient';
import CharacterStampsShimmer from '../Components/CharacterStampsShimmer';
import TotalCashShimmer from '../Components/TotalCashShimmer';
import QualifiedCardsShimmer from '../Components/QualifiedCardsShimmer ';
import ConsumedCardsShimmer from '../Components/ConsumedCardsShimmer';
import NoDataFound from '../../../components/NoDataFound';
import {I_Dealer_Scratch_card_Update_Scratch_Request} from '../../../../domain/repositories/IRewardProgrammingRepository';
import {styles} from '../styles';
const giftIcons = [require('../../../assets/images/gift.png')];
const {width} = Dimensions.get('window');
interface ScratchCardItem {
  eh_hdr_id: number;
  eh_total_amount: number;
  desc: string;
  display_id: string;
  dt: string;
  character_stamp: string | null;
  gift_card_yn: string;
  gift_desc?: any;
  gift_img: string | null;
  future_card_yn: string;
  future_card_msg: string;
  icon?: any;
}
interface TotalConsumed {
  tot_weekly_cash: number;
  tot_scratchcard_cash: number;
}
interface CharacterStamp {
  cs_char: string;
  cnt: number;
}
interface ScratchCardData {
  pendingScratchCardList: ScratchCardItem[];
  qualifiedScratchCardList: ScratchCardItem[];
  consumedScratchCardList: ScratchCardItem[];
  total_consumed: TotalConsumed;
  word_counts: CharacterStamp[];
  sinceDate: any;
}
const ScratchAndWin = ({navigation}: any) => {
  const [data, setData] = useState<ScratchCardData>({
    pendingScratchCardList: [],
    qualifiedScratchCardList: [],
    consumedScratchCardList: [],
    total_consumed: {tot_weekly_cash: 0, tot_scratchcard_cash: 0},
    word_counts: [],
    sinceDate: {},
  });
  const [selectedCard, setSelectedCard] = useState<ScratchCardItem | null>(
    null,
  );
  const [isScratched, setIsScratched] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const scratchImage = useImage(
    require('../../../assets/images/paint-bucket.png'),
  );
  const isAllDataEmpty =
    (!data.qualifiedScratchCardList ||
      data.qualifiedScratchCardList.length === 0) &&
    (!data.consumedScratchCardList ||
      data.consumedScratchCardList.length === 0) &&
    (!data.word_counts || data.word_counts.every(stamp => stamp.cnt === 0)) &&
    (!data.total_consumed ||
      (data.total_consumed.tot_scratchcard_cash === 0 &&
        data.total_consumed.tot_weekly_cash === 0)) &&
    (!data.sinceDate || Object.keys(data.sinceDate).length === 0);

  useEffect(() => {
    loadData();
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ]),
    );
    pulseAnimation.start();
    return () => pulseAnimation.stop();
  }, []);

  // useEffect(() => {
  //     loadData();
  // }, [])
  const loadData = async () => {
    try {
      setIsLoading(true);
      const repo = new ScratchAndWinRepository();
      const response = await repo.DealerScratchcardGetPending();
      const dsArray = response.data;
      const table1 =
        dsArray.find((item: any) => item.Key === 'Table1')?.Value || [];
      const table2 =
        dsArray.find((item: any) => item.Key === 'Table2')?.Value || [];
      const table3 =
        dsArray.find((item: any) => item.Key === 'Table3')?.Value || [];
      const table4 =
        dsArray.find((item: any) => item.Key === 'Table4')?.Value || [];
      const table5 =
        dsArray.find((item: any) => item.Key === 'Table5')?.Value || [];
      const qualifiedCards: ScratchCardItem[] = table1.map((item: any) => ({
        eh_hdr_id: item.eh_hdr_id,
        eh_total_amount: item.eh_total_amount,
        desc: item.desc,
        display_id: item.display_id,
        dt: item.dt,
        character_stamp: item.character_stamp,
        gift_card_yn: item.gift_card_yn,
        gift_desc: item.gift_desc,
        gift_img: item.gift_img,
        future_card_yn: item.future_card_yn,
        future_card_msg: item.future_card_msg,
        icon: giftIcons[Math.floor(Math.random() * giftIcons.length)],
      }));
      const consumedCards: ScratchCardItem[] = table2.map((item: any) => ({
        eh_hdr_id: item.eh_hdr_id,
        eh_total_amount: item.eh_total_amount,
        desc: item.desc,
        display_id: item.display_id,
        dt: item.dt,
        character_stamp: item.character_stamp,
        gift_card_yn: item.gift_card_yn,
        gift_desc: item.gift_desc,
        gift_img: item.gift_img,
        future_card_yn: item.future_card_yn,
        future_card_msg: item.future_card_msg,
      }));
      const characterStamps: CharacterStamp[] = table4.map((item: any) => ({
        cs_char: item.cs_char,
        cnt: item.cnt,
      }));
      const totalCash: TotalConsumed =
        table3.length > 0
          ? {
              tot_weekly_cash: table3[0].tot_weekly_cash,
              tot_scratchcard_cash: table3[0].tot_scratchcard_cash,
            }
          : {
              tot_weekly_cash: 0,
              tot_scratchcard_cash: 0,
            };
      setData(prev => ({
        ...prev,
        qualifiedScratchCardList: qualifiedCards,
        consumedScratchCardList: consumedCards,
        word_counts: characterStamps,
        total_consumed: totalCash,
        sinceDate: table5.length > 0 ? table5[0].Column1 : {},
      }));
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsLoading(false);
    }
  };
  const handleScratchComplete = async () => {
    setIsScratched(true);

    if (selectedCard?.eh_hdr_id) {
      try {
        const repo = new ScratchAndWinRepository();
        const reqData: I_Dealer_Scratch_card_Update_Scratch_Request = {
          HdrId: selectedCard.eh_hdr_id,
        };
        const res = await repo.DealerScratchcardUpdateScratch(reqData);

        // if (res?.data?.en) {
        //     CommonToastModel('success', res.data.en, 3000);
        //     await loadData();
        // }
      } catch (error: any) {
        CommonToastModel(
          'error',
          error.message || 'Failed to update scratch.',
          4000,
        );
      }
    }
  };

  const showCount = (index: number) => {
    const stamp = data.word_counts[index];
    Alert.alert(
      'Character Stamp',
      `You have earned total ${stamp.cnt} character stamp '${stamp.cs_char}'`,
    );
  };
  const openScratchCard = (item: ScratchCardItem) => {
    setSelectedCard(item);
  };
  const renderCharacterStamps = () => {
    const isLoadingStamps = data.word_counts.length === 0;

    if (isLoading) {
      return <CharacterStampsShimmer />;
    }
    if (!data.word_counts || data.word_counts.length === 0) return null;

    return (
      <View style={styles.characterStampsContainer}>
        <Text style={styles.stampsTitle}>Collect Character Stamps</Text>
        <Text style={styles.stampsSubtitle}>
          Complete "BERGER INDIASTER" to win bonus rewards!
        </Text>
        {[0, 4, 11].map((start, row) => (
          <View style={styles.stampRow} key={row}>
            {data.word_counts
              .slice(start, start + (row === 1 ? 7 : 4))
              .map((stamp, index) => {
                const fullIndex = start + index;
                return (
                  <TouchableOpacity
                    key={fullIndex}
                    style={[
                      styles.stampItem,
                      stamp.cnt > 0 ? styles.brightStamp : styles.fadeStamp,
                    ]}
                    onPress={() => showCount(fullIndex)}>
                    <Text
                      style={[
                        styles.stampText,
                        stamp.cnt > 0
                          ? styles.brightStampText
                          : styles.fadeStampText,
                      ]}>
                      {stamp.cs_char}
                    </Text>
                    {stamp.cnt > 0 && (
                      <Text style={styles.stampCount}>{stamp.cnt}</Text>
                    )}
                  </TouchableOpacity>
                );
              })}
          </View>
        ))}
      </View>
    );
  };

  const renderTotalCashSection = () => {
    const isLoadingCash = data.total_consumed?.tot_scratchcard_cash === 0;

    if (isLoading) {
      return <TotalCashShimmer />;
    }
    if (!data.total_consumed || data.total_consumed.tot_scratchcard_cash === 0)
      return null;

    return (
      <View style={styles.totalCashContainer}>
        <View style={styles.totalCashCard}>
          <View style={styles.totalCashContent}>
            <View style={styles.cashInfo}>
              <Text style={styles.totalCashLabel}>Total Scratch Card Cash</Text>
              <Text style={styles.totalCashAmount}>
                ₹ {data.total_consumed?.tot_scratchcard_cash || 0}
              </Text>
            </View>
            <Image
              source={require('../../../assets/images/money-bag.png')}
              style={styles.cashIcon}
            />
          </View>
        </View>
      </View>
    );
  };

  const renderQualifiedCards = () => {
    if (isLoading) {
      return <QualifiedCardsShimmer />;
    }
    if (
      !data.qualifiedScratchCardList ||
      data.qualifiedScratchCardList.length === 0
    )
      return null;

    return (
      <View style={styles.cardsSection}>
        <Text style={styles.sectionTitle}>Available Scratch Cards</Text>
        <Text style={styles.sectionSubtitle}>
          Tap to scratch and reveal your reward!
        </Text>
        <View style={styles.cardsGrid}>
          {data.qualifiedScratchCardList.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.cardContainer}
              onPress={() => openScratchCard(item)}>
              <View
                style={{
                  borderRadius: 12,
                  padding: 5,
                  alignItems: 'center',
                  minHeight: 50,
                }}>
                <GiftCard date={item.dt} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  };
  const renderConsumedCards = () => {
    if (isLoading) {
      return <ConsumedCardsShimmer />;
    }

    if (
      !data.consumedScratchCardList ||
      data.consumedScratchCardList.length === 0
    )
      return <NoDataFound isApiCall={true} />;

    return (
      <View style={styles.cardsSection}>
        <Text style={styles.sectionTitle}>Consumed Scratch Cards</Text>
        <View style={styles.cardsGrid}>
          {data.consumedScratchCardList.map((item, index) => {
            const {gift_img, eh_total_amount, dt} = item;
            return (
              <Pressable
                key={index}
                style={{width: '48%', marginVertical: 8}}
                onPress={() => {}}>
                <LinearGradient
                  colors={[
                    Colors.primary_tints_bg_4,
                    Colors.primary_tints_bg_2,
                  ]}
                  style={{
                    borderRadius: 12,
                    height: 150,
                    width: 150,
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                  <Image
                    source={
                      gift_img
                        ? {uri: gift_img}
                        : require('../../../assets/images/rupee-min.png')
                    }
                    style={{
                      height: 60,
                      width: 60,
                      resizeMode: 'contain',
                      borderRadius: 8,
                      marginTop: 5,
                    }}
                  />
                  {eh_total_amount !== 0 && (
                    <Text
                      style={{
                        fontSize: 18,
                        color: Colors.full_white,
                        fontFamily: Fonts.PoppinsMedium,
                      }}>
                      ₹{eh_total_amount}
                    </Text>
                  )}
                  <Text
                    style={{
                      fontSize: 14,
                      color: Colors.full_white,
                      fontFamily: Fonts.PoppinsMedium,
                      marginBottom: 10,
                    }}>
                    {dt}
                  </Text>
                </LinearGradient>
              </Pressable>
            );
          })}
        </View>
      </View>
    );
  };
  const renderContent = () => {
    if (isLoading) {
      return (
        <>
          {renderCharacterStamps()}
          {renderTotalCashSection()}
          {renderQualifiedCards()}
          {renderConsumedCards()}
        </>
      );
    }
    if (isAllDataEmpty) {
      return <NoDataFound isApiCall={true} />;
    }
    return (
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}>
        {renderCharacterStamps()}
        {renderTotalCashSection()}
        {renderQualifiedCards()}
        {renderConsumedCards()}
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Scratch and Win'}
        height={100}
      />
      {renderContent()}
      {selectedCard && scratchImage && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScratchCard
              width={isScratched ? 320 : 300}
              height={isScratched ? 510 : 300}
              content={
                <View style={styles.card}>
                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={async () => {
                      setIsScratched(false);
                      setSelectedCard(null);
                      if (isScratched) {
                        setIsLoading(true);
                        await loadData();
                      }
                    }}>
                    <Text style={styles.closeButtonText}>×</Text>
                  </TouchableOpacity>

                  <View style={{backgroundColor: Colors.full_white}}>
                    <View style={{paddingHorizontal: 15}}>
                      <View
                        style={{
                          display: 'flex',
                          justifyContent: 'center',
                          flexDirection: 'row',
                          width: '100%',
                        }}>
                        <View
                          style={{
                            width: 250,
                            height: 250,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                          <LottieView
                            source={{
                              uri: 'https://bpilmobile.bergerindia.com/VIRTUAL_DOCS/SUVIDHA_API/Application/Application_Image/lotty/confetti.json',
                            }}
                            style={{
                              width: 160,
                              height: 160,
                              position: 'absolute',
                              transform: 'scale(1.5)',
                            }}
                            autoPlay
                            loop
                          />
                          <Image
                            source={require('../../../assets/images/imageBg.png')}
                            style={{
                              height: 250,
                              width: 250,
                              borderRadius: 8,
                              resizeMode: 'contain',
                              position: 'absolute',
                            }}
                          />

                          {selectedCard.eh_total_amount > 0 ? (
                            <View style={{backgroundColor: 'white'}}>
                              <View
                                style={{
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                }}>
                                <Image
                                  source={require('../../../assets/images/rupee-min.png')}
                                  style={{
                                    height: 60,
                                    width: 60,
                                    borderRadius: 8,
                                    resizeMode: 'contain',
                                  }}
                                />
                              </View>
                              <Text style={styles.pointsEarn}>
                                ₹ {selectedCard.eh_total_amount}
                              </Text>
                            </View>
                          ) : (
                            <View style={{backgroundColor: 'white'}}>
                              <View
                                style={{
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                }}>
                                <Image
                                  source={
                                    selectedCard.gift_img
                                      ? {uri: selectedCard.gift_img}
                                      : require('../../../assets/images/rupee-min.png')
                                  }
                                  style={{
                                    height: 100,
                                    width: 100,
                                    borderRadius: 8,
                                    resizeMode: 'contain',
                                  }}
                                />
                              </View>
                              {/* <Text style={styles.pointsEarn}>{gift_desc}</Text> */}
                            </View>
                          )}
                        </View>
                      </View>

                      <View>
                        {selectedCard.eh_total_amount > 0 ||
                        (selectedCard.eh_total_amount === 0 &&
                          selectedCard.gift_desc.toLowerCase() !==
                            'better luck next time') ? (
                          <>
                            <Text style={styles.headerScrach}>
                              {'Congratulations'}
                            </Text>
                            <Text style={styles.subHeaderScrach}>
                              {'You have won a scratch card'}
                            </Text>
                            <Text style={styles.subHeaderScrach}>
                              {selectedCard.gift_desc}
                            </Text>
                            {/* {selectedCard.eh_total_amount > 0 ? (
                                                        // <Text style={styles.pointsEarn}>₹{selectedCard.eh_total_amount}</Text>
                                                        <></>
                                                    ) : <></>} */}
                          </>
                        ) : (
                          <>
                            <Text style={styles.headerScrach}>
                              {selectedCard.gift_desc}
                            </Text>
                            <Text style={styles.subHeaderScrach}>
                              {'Try again for a chance to win'}
                            </Text>
                          </>
                        )}
                      </View>

                      <View>
                        <View style={styles.productDetails}>
                          <Text style={styles.productInfo}>
                            {selectedCard.desc}
                          </Text>
                          <Text style={styles.productInfo}>
                            {selectedCard.display_id} | {selectedCard.dt}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              }
              scratchColor="#1c0b4dff"
              scratchThreshold={0.7}
              pathWidth={50}
              pathHeight={50}
              onScratchComplete={handleScratchComplete}
            />
          </View>
        </View>
      )}
    </View>
  );
};

export default ScratchAndWin;
