import { Text, TouchableOpacity, View } from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { StyleSheet } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { Colors, Fonts } from '../../../theme/theme';
import { useEffect, useState } from 'react';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { SellOutRepository } from '../../../../infrastructure/repositories/Miscellaneous/SellOutRepository';
import { SellOutDetailsProps } from '../../../../domain/entities/Miscellaneous/SellOut/SellOutDetails';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Icon from 'react-native-vector-icons/Feather';
import LottieView from 'lottie-react-native';
import LinearGradient from 'react-native-linear-gradient';
import { GetSellOutDetailsUseCase } from '../../../../domain/useCases/Miscellaneous/SellOut/SellOutDetails.UseCase';
import SellOutDetailsShimmer from './Component/sellOutDetailsShimmer';

const SellOutDetails = ({ navigation, route }: any) => {
  const {
    year,
    month,
    SchemeCode,
    painetrGuid,
    schemeName,
    schemePeriod,
    schemeDoc,
    isDownloading,
    onPress,
  } = route.params || {};
  const [isLoading, setIsLoading] = useState(true);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const sellOutDetailsRepository = new SellOutRepository();
  const sellOutDetailsUseCase = new GetSellOutDetailsUseCase(
    sellOutDetailsRepository,
  );
  const [sellOutDetails, setSellOutDetails] = useState<SellOutDetailsProps[]>(
    [],
  );

  const fetchSellOutDetails = async () => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;
      const params = {
        SchemeId: SchemeCode,
        DealerCode: userDetails.default_dlr_code,
        PainterId: painetrGuid,
        Year: year,
        Month: month,
      };
      const sellOutDetails = await sellOutDetailsUseCase.execute(params);
      const sellOutDetailsdata = sellOutDetails.data || [];
      setSellOutDetails(sellOutDetailsdata);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (SchemeCode && painetrGuid && year && month) {
      fetchSellOutDetails();
    }
  }, []);

  return (
    <View>
      <CustomInnerPageHeader
        headerTitle={'Sellout Scheme'}
        navigation={navigation}
        height={270}
        children={
          <>
            <View style={styles.compactSchemeCard}>
              <LinearGradient
                colors={[Colors.full_white, Colors.primary_tints_bg_10]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.compactCardGradient}>
                <View style={styles.compactCardContent}>
                  <View style={styles.compactNameSection}>
                    <Text style={styles.compactSchemeName}>{schemeName}</Text>
                  </View>
                  <View style={styles.compactCodeDateRow}>
                    <View style={styles.compactSchemeCodeChip}>
                      <Text style={styles.compactSchemeCodeText}>{SchemeCode}</Text>
                    </View>
                    <View style={styles.spacer} />
                    <View style={styles.compactPeriodContainer}>
                      <View style={styles.compactCalendarIcon}>
                        <FontAwesome5
                          name="calendar-alt"
                          size={12}
                          color={Colors.primary_shades_bg_4}
                        />
                      </View>
                      <Text style={styles.compactPeriodText}>{schemePeriod}</Text>
                    </View>
                  </View>
                  {sellOutDetails.length > 0 && (
                    <View style={styles.compactParametersSection}>
                      {sellOutDetails.map((item: any, i: number) => (
                        <View key={i} style={styles.compactParameterItem}>
                          <View style={styles.compactParameterBullet} />
                          <Text style={styles.compactSchemeParameterText}>
                            {item.SchemeParam}
                          </Text>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              </LinearGradient>
            </View>
            <View style={styles.compactDownloadSection}>
              <LinearGradient
                colors={[Colors.primary_tints_bg_9, Colors.full_white]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.compactDownloadGradient}>
                <View style={styles.compactDownloadContent}>
                  <View style={styles.compactDownloadTextContainer}>
                    <FontAwesome5
                      name="file-download"
                      size={14}
                      color={Colors.primary_shades_bg_4}
                      style={styles.compactDownloadIcon}
                    />
                    <Text style={styles.compactDownloadText}>Download Documents</Text>
                  </View>

                  <TouchableOpacity
                    style={[
                      styles.compactDownloadButton,
                      isDownloading && styles.compactDownloadingButton,
                    ]}
                    onPress={() => onPress(schemeDoc, SchemeCode)}
                    disabled={isDownloading}>
                    {isDownloading ? (
                      <View style={styles.compactDownloadingContainer}>
                        <LottieView
                          source={require('../../../assets/lotty/downloading.json')}
                          loop
                          autoPlay
                          style={styles.compactDownloadingAnimation}
                        />
                      </View>
                    ) : (
                      <LinearGradient
                        colors={[Colors.primary_shades_bg, Colors.primary_shades_bg_2]}
                        style={styles.compactDownloadButtonGradient}>
                        <Icon
                          name="download"
                          size={16}
                          color={Colors.full_white}
                        />
                      </LinearGradient>
                    )}
                  </TouchableOpacity>
                </View>
              </LinearGradient>
            </View>
          </>
        }
      />

      {isLoading ? (
        <View style={{ marginHorizontal: 14, marginTop: 10 }}>
          <CustomShimmerEffect
            count={3}
            customComponent={<SellOutDetailsShimmer />}
            height={350}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <View style={styles.simpleDetailsContainer}>
          {sellOutDetails.length > 0 &&
            sellOutDetails.map((item: any, i: number) => (
              <View key={i} style={styles.simpleDetailCard}>
                <View style={styles.simpleHeader}>
                  <Text style={styles.simpleParameterName}>
                    {item.SchemeParam}
                  </Text>
                  <FontAwesome
                    name={item.Status === 'Q' ? 'thumbs-up' : 'thumbs-down'}
                    size={18}
                    color={item.Status === 'Q' ? Colors.GreenColor : Colors.RedColor}
                  />
                </View>
                <View style={styles.simpleDataRow}>
                  <View style={styles.simpleDataItem}>
                    <Text style={styles.simpleDataLabel}>Target</Text>
                    <Text style={styles.simpleDataValue}>{item.Target || '0'}</Text>
                  </View>

                  <View style={styles.simpleDivider} />

                  <View style={styles.simpleDataItem}>
                    <Text style={styles.simpleDataLabel}>Actual</Text>
                    <Text style={styles.simpleDataValue}>{item.Actual || '0'}</Text>
                  </View>

                  <View style={styles.simpleDivider} />

                  <View style={styles.simpleDataItem}>
                    <Text style={styles.simpleDataLabel}>Reward</Text>
                    <Text style={styles.simpleRewardValue}>₹{item.Reward || '0'}</Text>
                  </View>
                </View>
              </View>
            ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  compactSchemeCard: {
    marginHorizontal: 12,
    marginVertical: 6,
    borderRadius: 12,
    shadowColor: Colors.primary_shades_bg_6,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 4,
  },
  compactCardGradient: {
    borderRadius: 12,
    padding: 1,
  },
  compactCardContent: {
    backgroundColor: Colors.full_white,
    borderRadius: 11,
    padding: 14,
  },
  compactNameSection: {
    marginBottom: 6,
  },
  compactSchemeName: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.textColor,
    lineHeight: 20,
  },
  compactCodeDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
  spacer: {
    flex: 1,
  },
  compactSchemeCodeChip: {
    backgroundColor: Colors.primary_tints_bg_9,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: Colors.primary_tints_bg_6,
  },
  compactSchemeCodeText: {
    fontSize: 10,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_4,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  compactPeriodContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  compactCalendarIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.primary_tints_bg_8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 5,
  },
  compactPeriodText: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.lightGreyText,
    flex: 1,
  },
  compactParametersSection: {
    marginTop: 4,
  },
  compactParameterItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  compactParameterBullet: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.GreenColor,
    marginRight: 8,
  },
  compactSchemeParameterText: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.GreenColor,
    flex: 1,
    lineHeight: 16,
  },
  compactDownloadSection: {
    marginHorizontal: 12,
    marginVertical: 6,
    borderRadius: 10,
    shadowColor: Colors.primary_shades_bg_6,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 2,
  },
  compactDownloadGradient: {
    borderRadius: 10,
    padding: 1,
  },
  compactDownloadContent: {
    backgroundColor: Colors.full_white,
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  compactDownloadTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  compactDownloadIcon: {
    marginRight: 8,
  },
  compactDownloadText: {
    fontSize: 13,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_4,
    flex: 1,
  },
  compactDownloadButton: {
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: Colors.primary_shades_bg,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  compactDownloadingButton: {
    opacity: 0.7,
  },
  compactDownloadButtonGradient: {
    width: 34,
    height: 34,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  compactDownloadingContainer: {
    width: 34,
    height: 34,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.primary_tints_bg_9,
    borderRadius: 8,
  },
  compactDownloadingAnimation: {
    width: 26,
    height: 26,
  },
  simpleDetailsContainer: {
    marginTop: 16,
    marginHorizontal: 14,
  },
  simpleDetailCard: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    marginBottom: 12,
    padding: 16,
    shadowColor: Colors.color_gray,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary_shades_bg_4,
  },
  simpleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.primary_tints_bg_8,
  },
  simpleParameterName: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.textColor,
    flex: 1,
  },
  simpleDataRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  simpleDataItem: {
    flex: 1,
    alignItems: 'center',
  },
  simpleDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.primary_tints_bg_8,
    marginHorizontal: 8,
  },
  simpleDataLabel: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.lightGreyText,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  simpleDataValue: {
    fontSize: 16,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.textColor,
  },
  simpleRewardValue: {
    fontSize: 16,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.GreenColor,
  },
});

export default SellOutDetails;
