import React, {useCallback, useEffect, useRef, useState} from 'react';
import {View, StyleSheet} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../store/rootReducer';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {Colors, Fonts} from '../../../theme/theme';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {XpLeadsRepository} from '../../../../infrastructure/repositories/XpLeads/XpLeadsRepository';
import {PainterList} from '../../../../domain/entities/XpLeadEntry/XpLeadEntryPainterList.entities';
import {
  setFinalSubmit,
  setLeadEntry,
} from '../../../store/reducers/xpLeadEntrySlice';
import CustomKeywordDropdown from '../../../components/AllInputs/CustomKeywordDropdown';

interface FinalSubmitProps {
  onNext?: () => void;
  onSubmit?: () => any;
}

const FinalSubmit: React.FC<FinalSubmitProps> = ({onNext, onSubmit}) => {
  const dispatch = useDispatch();
  const pinCode = useSelector(
    (state: RootState) => state.XpLeadEntryDetails?.basicInfo?.pinCode || '',
  );

  const [searchKeyWordInput, setSearchKeyWordInput] = useState('');
  const [painterList, setPainterList] = useState<PainterList[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const [selectedPainterName, setSelectedPainterName] = useState('');
  const [selectedPainterGuid, setSelectedPainterGuid] = useState('');

  const xpLeadsRepository = new XpLeadsRepository();
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  const xpLeadEntryDetails = useSelector(
    (state: RootState) => state.XpLeadEntryDetails,
  );

  const onSelectPainterName = (painter: PainterList) => {
    setSearchKeyWordInput(painter.PainterName);
    setSelectedPainterName(painter.PainterName);
    setSelectedPainterGuid(painter.PainterGuid);
  };

  const SearchPainterList = async (keyword: string) => {
    try {
      if (keyword && keyword.length > 2) {
        setIsSearching(true);
        const params = {
          pin_code: pinCode || '',
          search_str: keyword || '',
        };
        console.log('this is params', params);
        const res = await xpLeadsRepository.SearchPainterList(params);
        console.log('this is res', res);
        const items: PainterList[] = res?.Painters ?? [];
        if (items.length > 0) {
          setPainterList(items);
        } else {
          setPainterList([]);
        }
      }
    } catch (e) {
      setPainterList([]);
    } finally {
      setIsSearching(false);
    }
  };

  //   useEffect(() => {
  //     if (debounceTimer.current) {
  //       clearTimeout(debounceTimer.current);
  //     }
  //     if (searchKeyWordInput && searchKeyWordInput.length > 0) {
  //       debounceTimer.current = setTimeout(() => {
  //         SearchPainter(searchKeyWordInput);
  //       }, 500);
  //     } else {
  //       setPainterList([]);
  //     }
  //     return () => {
  //       if (debounceTimer.current) {
  //         clearTimeout(debounceTimer.current);
  //       }
  //     };
  //   }, [searchKeyWordInput, SearchPainter]);

  const handleSubmit = () => {
    if (!selectedPainterGuid || !selectedPainterName) {
      CommonToastModel('error', 'Please select a Painter', 2500);
      return;
    }
    const finalSubmitData = {
      painterName: selectedPainterName,
      painterCode: selectedPainterGuid,
    };
    console.log('this is finalSubmitData', finalSubmitData);
    dispatch(setFinalSubmit({painter: finalSubmitData}));
    onSubmit?.();
    // CommonToastModel('success', 'Painter selected', 2000);
  };

  const onBackPress = () => {
    dispatch(
      setLeadEntry({
        ...xpLeadEntryDetails,
        selectedTab: 'Requirements',
      }),
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <CustomKeywordDropdown
          label={'Painter'}
          requiredStar={true}
          dataList={painterList}
          setSelectedValue={value => {
            onSelectPainterName(value);
          }}
          selectedValue={
            painterList?.find(
              item =>
                item?.PainterGuid?.toLowerCase() ===
                selectedPainterGuid?.toLowerCase(),
            ) || {}
          }
          onKeywordChanged={(keyword: string) => {
            SearchPainterList(keyword);
          }}
          lovValue={'PainterName'}
          readOnly={false}
          IsKeywordSearchLoading={isSearching}
        />

        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              width: '100%',
              marginTop: 20,
            }}>
            <View style={{width: '48%'}}>
              <CustomButton
                title="BACK"
                onPress={onBackPress}
                isAPICall={false}
                disabled={false}
                radius={8}
                fontSize={14}
                paddingVertical={12}
                paddingHorizontal={24}
                type="Flat"
                bgColor={Colors.primary_shades_bg_4}
                useGradient={true}
                gradientColors={[
                  Colors.primary_shades_bg_2,
                  Colors.primary_shades_bg_5,
                ]}
                iconName="arrow-left"
                iconFamily="FontAwesome"
                iconPosition="left"
              />
            </View>
            <View style={{width: '48%'}}>
              <CustomButton
                title="Submit"
                onPress={handleSubmit}
                type="Flat"
                paddingVertical={12}
                paddingHorizontal={24}
                fontSize={14}
                disabled={false}
                bgColor={Colors.color_medium_green}
                isAPICall={false}
                radius={8}
                useGradient={true}
                gradientColors={[Colors.GreenColor, Colors.color_dark_green]}
                iconName="send-o"
                iconFamily="FontAwesome"
                iconPosition="left"
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.full_white,
    padding: 12,
  },
  card: {
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.color_light_gray || '#E5E5E5',
  },
  label: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 14,
    color: Colors.textColor,
    marginBottom: 8,
  },
  required: {
    color: Colors.RedColor,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionsRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary_shades_bg_5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnText: {
    color: '#fff',
    fontSize: 20,
    lineHeight: 20,
    marginTop: -2,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  loadingText: {
    color: Colors.lightGreyText || '#666',
    fontSize: 12,
  },
  dropdown: {
    marginTop: 8,
    maxHeight: 200,
    borderWidth: 1,
    borderColor: Colors.color_light_gray || '#E5E5E5',
    borderRadius: 8,
    overflow: 'hidden',
  },
  listItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: Colors.full_white,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.color_light_gray || '#E5E5E5',
  },
  listItemText: {
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsRegular,
    fontSize: 14,
  },
  footer: {
    marginTop: 12,
    alignItems: 'flex-start',
  },
});

export default FinalSubmit;
