import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useDispatch} from 'react-redux';
import {Colors, Fonts} from '../../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import CustomCards from '../../../../components/CustomCards';
import {XpLeadListItem as XpLeadListItemType} from '../../../../../domain/entities/XpLeadEntry/XpLeadList.entities';
import {AppDispatch} from '../../../../store';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../../store/reducers/alertSlice';

interface XpLeadListItemProps {
  item: XpLeadListItemType;
  onCall: (item: XpLeadListItemType) => void;
  onNavigateToQuotation?: (item: XpLeadListItemType) => void;
}

const XpLeadListItem: React.FC<XpLeadListItemProps> = ({
  item,
  onCall,
  onNavigateToQuotation,
}) => {
  const dispatch = useDispatch<AppDispatch>();

  const handleCallPress = () => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Call Confirmation',
        subHeaderText: 'Are you sure you want to call this contact?',
        confirmActionButtonText: 'YES',
        skipButtonText: 'NO',
        allowSkip: true,
        iconName: 'call',
        onConfirm: () => {
          onCall(item);
          dispatch(hideAlert());
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  return (
    <View style={styles.cardWrapper}>
      <CustomCards>
        {/* Gradient Header */}
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
          style={styles.headerGradient}>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <FontAwesome6
                name="briefcase"
                size={16}
                color={Colors.full_white}
                style={styles.headerIcon}
              />
              <Text style={styles.leadIdText} numberOfLines={1}>
                {item?.LeadId || '--'}
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* Content Section */}
        <View style={styles.content}>
          {/* Contact Person */}
          <View style={styles.detailRow}>
            <Icon name="person" size={14} color={Colors.primary_shades_bg_5} />
            <View style={styles.detailContent}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <View style={{flex: 1}}>
                  <Text style={styles.label}>Contact Person</Text>
                  <Text style={styles.value} numberOfLines={1}>
                    {item?.ContactName || '--'}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.callButton}
                  onPress={handleCallPress}
                  activeOpacity={0.7}>
                  <Icon
                    name="call"
                    size={14}
                    color={Colors.primary_shades_bg_6}
                  />
                  <Text style={styles.callButtonText}>Click to Call</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Painter Name */}
          <View style={styles.detailRow}>
            <Icon name="brush" size={14} color={Colors.primary_shades_bg_5} />
            <View style={styles.detailContent}>
              <Text style={styles.label}>Painter Name</Text>
              <Text style={styles.value} numberOfLines={1}>
                {item?.PainterName || '--'}
              </Text>
            </View>
          </View>

          {/* Address */}
          <View style={styles.detailRow}>
            <Icon
              name="location"
              size={14}
              color={Colors.primary_shades_bg_5}
            />
            <View style={styles.detailContent}>
              <Text style={styles.label}>Address</Text>
              <Text style={styles.value} numberOfLines={5}>
                {item?.ContactAddress || '--'}
              </Text>
            </View>
          </View>

          {/* Two Column Status Layout */}
          <View style={styles.statusGrid}>
            {/* Row 1: Appointment Date & Visit Status */}
            <View style={styles.statusRow}>
              <View style={styles.statusItem}>
                <Icon
                  name="calendar"
                  size={14}
                  color={Colors.primary_shades_bg_5}
                />
                <View style={styles.statusContent}>
                  <Text style={styles.label}>Appointment Date</Text>
                  <Text style={styles.value} numberOfLines={2}>
                    {item?.AppointmentDate || '--'}
                  </Text>
                </View>
              </View>

              <View style={styles.statusItem}>
                <Icon
                  name={
                    item?.IsVisitRunning === 'True'
                      ? 'checkmark-circle'
                      : 'close-circle'
                  }
                  size={18}
                  color={
                    item?.IsVisitRunning === 'True'
                      ? Colors.GreenColor
                      : Colors.color_gray
                  }
                />
                <View style={styles.statusContent}>
                  <Text style={styles.label}>Visit Status</Text>
                  <Text
                    style={[
                      styles.value,
                      {
                        color:
                          item?.IsVisitRunning === 'True'
                            ? Colors.GreenColor
                            : Colors.color_dark_gray,
                      },
                    ]}
                    numberOfLines={1}>
                    {item?.IsVisitRunning === 'True'
                      ? 'Running'
                      : 'Not Running'}
                  </Text>
                </View>
              </View>
            </View>

            {/* Row 2: Lead Status & Quotation Status */}
            <View style={styles.statusRow}>
              <View style={styles.statusItem}>
                <Icon
                  name="bookmark"
                  size={14}
                  color={Colors.primary_shades_bg_5}
                />
                <View style={styles.statusContent}>
                  <Text style={styles.label}>Lead Status</Text>
                  <Text style={styles.value} numberOfLines={2}>
                    {item?.LeadStatus || '--'}
                  </Text>
                </View>
              </View>

              {item?.QuotationStatus && (
                <TouchableOpacity
                  style={styles.statusItem}
                  onPress={() =>
                    item?.QuotationStatus.toLowerCase() === 'shared' &&
                    onNavigateToQuotation &&
                    onNavigateToQuotation(item)
                  }
                  activeOpacity={
                    item?.QuotationStatus.toLowerCase() === 'shared' &&
                    onNavigateToQuotation
                      ? 0.7
                      : 1
                  }
                  disabled={
                    !(
                      item?.QuotationStatus.toLowerCase() === 'shared' &&
                      onNavigateToQuotation
                    )
                  }>
                  <Icon
                    name="document-text"
                    size={14}
                    color={Colors.primary_shades_bg_5}
                  />
                  <View style={styles.statusContent}>
                    <Text style={styles.label}>Quotation Status</Text>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                      <Text style={styles.value} numberOfLines={1}>
                        {item?.QuotationStatus}
                      </Text>
                      {item?.QuotationStatus.toLowerCase() === 'shared' &&
                        onNavigateToQuotation && (
                          <Icon
                            name="arrow-redo-circle"
                            size={20}
                            color={Colors.primary_shades_bg_5}
                            style={{marginLeft: 6}}
                          />
                        )}
                    </View>
                  </View>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </CustomCards>

      <View style={styles.leadSoucerBadge}>
        <Text style={styles.LeadSourceText}>{item.LeadSourceName}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardWrapper: {
    marginBottom: 10,
    overflow: 'visible',
    position: 'relative',
    marginTop: 15,
  },
  headerGradient: {
    borderRadius: 8,
    overflow: 'visible',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerIcon: {
    marginRight: 6,
  },
  leadIdText: {
    fontSize: 12,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 18,
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary_tints_bg_2 + '20',
    paddingHorizontal: 6,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 3,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_6 + '30',
  },

  leadSoucerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.GreenColor,
    position: 'absolute',
    right: 10,
    top: -12,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
    gap: 3,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_10,
  },
  callButtonText: {
    fontSize: 10,
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsSemiBold,
  },

  LeadSourceText: {
    fontSize: 10,
    color: Colors.full_white,
    lineHeight: 18,

    fontFamily: Fonts.PoppinsSemiBold,
  },
  content: {
    padding: 10,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.color_dark_gray + '30',
  },
  detailContent: {
    flex: 1,
    marginLeft: 8,
  },
  label: {
    fontSize: 10,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsSemiBold,
    marginBottom: 2,
  },
  value: {
    fontSize: 13,
    color: Colors.color_dark_grayThree,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 17,
  },
  statusGrid: {
    marginTop: 0,
  },
  statusRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  statusItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 6,
    backgroundColor: Colors.color_gray + '08',
    borderRadius: 6,
  },
  statusContent: {
    flex: 1,
    marginLeft: 6,
  },
});

export default XpLeadListItem;
