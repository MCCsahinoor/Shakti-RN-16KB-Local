import React, {useEffect, useState} from 'react';
import { View, Text, Animated } from 'react-native';
import {Colors, Fonts} from '../../../theme/theme';
import {ISecondarySalesData} from '../../../../domain/repositories/IDashboardRepository';
import { homeStyles } from '../HomeStyle/Home.Style';

interface SalesSecondaryProps {
  salesSecondaryData: ISecondarySalesData;
}

const AnimatedNumber = ({
  value,
  duration = 3000,
}: {
  value: number;
  duration?: number;
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const translateY = useState(new Animated.Value(20))[0];
  const opacity = useState(new Animated.Value(0))[0];

  useEffect(() => {
    let startValue = displayValue;
    const endValue = value || 0;
    const startTime = Date.now();

    // Reset animation values
    translateY.setValue(20);
    opacity.setValue(0);

    // Start animations
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();

    const updateValue = () => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const currentValue = Math.floor(
        startValue + (endValue - startValue) * progress,
      );
      setDisplayValue(currentValue);

      if (progress < 1) {
        requestAnimationFrame(updateValue);
      }
    };

    requestAnimationFrame(updateValue);
  }, [value]);

  return (
    <Animated.Text
      style={[
        homeStyles.salesSecondaryNumber,
        {
          transform: [{translateY}],
          opacity,
        },
      ]}>
      {displayValue}
    </Animated.Text>
  );
};

const SalesSecondary: React.FC<SalesSecondaryProps> = ({
  salesSecondaryData,
}) => {
  return (
    <>
      {/* // Express Painting Leads */}
      <View style={homeStyles.salesSecondaryContainerTable}>
        <Text style={homeStyles.salesSecondaryTableTitle}>Express Painting Leads</Text>
        <View style={homeStyles.salesSecondaryTableContainer}>
          <View style={homeStyles.salesSecondaryTableRow}>
            <Text
              style={[
                homeStyles.salesSecondaryTableHeader,
                homeStyles.salesSecondaryTableHeaderFlex2,
              ]}>
              Business
            </Text>
            <Text style={homeStyles.salesSecondaryTableHeader}>Received</Text>
            <Text style={homeStyles.salesSecondaryTableHeader}>Converted</Text>
            <Text style={[homeStyles.salesSecondaryTableHeader, homeStyles.salesSecondaryTableHeaderFlex15]}>Job Value(₹)</Text>
          </View>
          <View style={homeStyles.salesSecondaryTableRow}>
            <Text
              style={[
                homeStyles.salesSecondaryTableCell,
                homeStyles.salesSecondaryTableCellFlex2,
              ]}>
              Berger Given Leads
            </Text>
            <Text style={homeStyles.salesSecondaryTableCell}>
              {salesSecondaryData?.XpLeads?.Received_Berger_Leads || 0}
            </Text>
            <Text style={homeStyles.salesSecondaryTableCell}>
              {salesSecondaryData?.XpLeads?.Converted_Berger_Leads || 0}
            </Text>
            <Text style={[homeStyles.salesSecondaryTableCell, homeStyles.salesSecondaryTableCellFlex15]}>
              {salesSecondaryData?.XpLeads?.Job_Value_Berger_Leads || 0.0}
            </Text>
          </View>

          <View style={homeStyles.salesSecondaryTableRow}>
            <Text
              style={[
                homeStyles.salesSecondaryTableCell,
                homeStyles.salesSecondaryTableCellFlex2,
              ]}>
              Own Leads
            </Text>
            <Text style={homeStyles.salesSecondaryTableCell}>
              {salesSecondaryData?.XpLeads?.Received_Other_Leads || 0}
            </Text>
            <Text style={homeStyles.salesSecondaryTableCell}>
              {salesSecondaryData?.XpLeads?.Converted_Other_Lead || 0}
            </Text>
            <Text style={[homeStyles.salesSecondaryTableCell, homeStyles.salesSecondaryTableCellFlex15]}>
              {salesSecondaryData?.XpLeads?.Job_Value_Other_Lead || 0.0}
            </Text>
          </View>
          <View style={[homeStyles.salesSecondaryTableRow, homeStyles.salesSecondaryTotalRow]}>
            <Text
              style={[
                homeStyles.salesSecondaryTableCell,
                homeStyles.salesSecondaryTotalText,
                homeStyles.salesSecondaryTotalTextFlex2,
              ]}>
              Total
            </Text>
            <Text style={[homeStyles.salesSecondaryTableCell, homeStyles.salesSecondaryTotalText]}>
              {salesSecondaryData?.XpLeads?.Total_XPL_Recieved || 0}
            </Text>
            <Text style={[homeStyles.salesSecondaryTableCell, homeStyles.salesSecondaryTotalText]}>
              {salesSecondaryData?.XpLeads?.Total_XPL_Converted || 0}
            </Text>
            <Text style={[homeStyles.salesSecondaryTableCell, homeStyles.salesSecondaryTotalText, homeStyles.salesSecondaryTotalTextFlex15]}>
              {salesSecondaryData?.XpLeads?.Total_XPL_JobValue || 0.0}
            </Text>
          </View>
        </View>
      </View>

      {/* //Painter */}
      <View style={homeStyles.salesSecondaryContainer}>
        <Text style={homeStyles.salesSecondaryTitleText}>Painter</Text>
        <View style={homeStyles.salesSecondaryRow}>
          <View style={homeStyles.salesSecondaryCard}>
            <Text style={homeStyles.salesSecondaryNumber}>
              <AnimatedNumber
                value={salesSecondaryData?.Painter?.Register_Painter || 0}
              />
            </Text>
            <Text style={homeStyles.salesSecondaryLabel}>Registered</Text>
          </View>
          <View style={homeStyles.salesSecondaryCard}>
            <Text style={homeStyles.salesSecondaryNumber}>
              <AnimatedNumber
                value={salesSecondaryData?.Painter?.Participant_Painter || 0}
              />
            </Text>
            <Text style={homeStyles.salesSecondaryLabel}>Participated</Text>
          </View>
        </View>
        <View style={homeStyles.salesSecondaryRow}>
          <View style={homeStyles.salesSecondaryCard}>
            <Text style={homeStyles.salesSecondaryNumber}>
              <AnimatedNumber value={salesSecondaryData?.Painter?.AMP || 0} />
            </Text>
            <Text style={homeStyles.salesSecondaryLabel}>Active Master{'\n'}Painter</Text>
          </View>
          <View style={homeStyles.salesSecondaryCard}>
            <Text style={homeStyles.salesSecondaryNumber}>
              <AnimatedNumber value={salesSecondaryData?.Painter?.KC || 0} />
            </Text>
            <Text style={homeStyles.salesSecondaryLabel}>Key{'\n'}Contractor</Text>
          </View>
          <View style={homeStyles.salesSecondaryCard}>
            <Text style={homeStyles.salesSecondaryNumber}>
              <AnimatedNumber value={salesSecondaryData?.Painter?.XC || 0} />
            </Text>
            <Text style={homeStyles.salesSecondaryLabel}>Expert{'\n'}Contractor</Text>
          </View>
        </View>
      </View>

      {/* // Builder / Engineer / Architect / Interior Designer */}
      <View style={homeStyles.salesSecondaryContainer}>
        <Text style={homeStyles.salesSecondaryTitleText}>
          Builder / Engineer / Architect / Interior Designer
        </Text>
        <View style={homeStyles.salesSecondaryRow}>
          <View style={homeStyles.salesSecondaryCard}>
            <Text style={homeStyles.salesSecondaryNumber}>
              <AnimatedNumber
                value={salesSecondaryData?.IDEA?.Register_IDEA || 0}
              />
            </Text>
            <Text style={homeStyles.salesSecondaryLabel}>Registered</Text>
          </View>
          <View style={homeStyles.salesSecondaryCard}>
            <Text style={homeStyles.salesSecondaryNumber}>
              <AnimatedNumber
                value={salesSecondaryData?.IDEA?.Participant_IDEA || 0}
              />
            </Text>
            <Text style={homeStyles.salesSecondaryLabel}>Participated</Text>
          </View>
        </View>
      </View>

      {/* // Retail Project Leads */}
      <View style={homeStyles.salesSecondaryContainerTable}>
        <Text style={homeStyles.salesSecondaryTableTitle}>Retail Project Leads</Text>
        <View style={homeStyles.salesSecondaryTableContainer}>
          <View style={homeStyles.salesSecondaryTableRow}>
            <Text
              style={[
                homeStyles.salesSecondaryTableHeader,
                homeStyles.salesSecondaryTableHeaderFlex2,
              ]}>
              Business
            </Text>
            <Text style={homeStyles.salesSecondaryTableHeader}>Received</Text>
            <Text style={homeStyles.salesSecondaryTableHeader}>Converted</Text>
            <Text style={[homeStyles.salesSecondaryTableHeader, homeStyles.salesSecondaryTableHeaderFlex15]}>Job Value(₹)</Text>
          </View>
          <View style={homeStyles.salesSecondaryTableRow}>
            <Text
              style={[
                homeStyles.salesSecondaryTableCell,
                homeStyles.salesSecondaryTableCellFlex2,
              ]}>
              Berger Given Leads
            </Text>
            <Text style={homeStyles.salesSecondaryTableCell}>
              {salesSecondaryData?.RetailProjectLeads?.Received_Berger_Leads ||
                0}
            </Text>
            <Text style={homeStyles.salesSecondaryTableCell}>
              {salesSecondaryData?.RetailProjectLeads?.Converted_Berger_Leads ||
                0}
            </Text>
            <Text style={[homeStyles.salesSecondaryTableCell, homeStyles.salesSecondaryTableCellFlex15]}>
              {salesSecondaryData?.RetailProjectLeads?.Job_Value_Berger_Leads ||
                0.0}
            </Text>
          </View>

          <View style={homeStyles.salesSecondaryTableRow}>
            <Text
              style={[
                homeStyles.salesSecondaryTableCell,
                homeStyles.salesSecondaryTableCellFlex2,
              ]}>
              Own Leads
            </Text>
            <Text style={homeStyles.salesSecondaryTableCell}>
              {salesSecondaryData?.RetailProjectLeads?.Received_Other_Leads ||
                0}
            </Text>
            <Text style={homeStyles.salesSecondaryTableCell}>
              {salesSecondaryData?.RetailProjectLeads?.Converted_Other_Lead ||
                0}
            </Text>
            <Text style={[homeStyles.salesSecondaryTableCell, homeStyles.salesSecondaryTableCellFlex15]}>
              {salesSecondaryData?.RetailProjectLeads?.Job_Value_Other_Lead ||
                0.0}
            </Text>
          </View>
          <View style={[homeStyles.salesSecondaryTableRow, homeStyles.salesSecondaryTotalRow]}>
            <Text
              style={[
                homeStyles.salesSecondaryTableCell,
                homeStyles.salesSecondaryTotalText,
                homeStyles.salesSecondaryTotalTextFlex2,
              ]}>
              Total
            </Text>
            <Text style={[homeStyles.salesSecondaryTableCell, homeStyles.salesSecondaryTotalText]}>
              {salesSecondaryData?.RetailProjectLeads?.Total_XPL_Recieved || 0}
            </Text>
            <Text style={[homeStyles.salesSecondaryTableCell, homeStyles.salesSecondaryTotalText]}>
              {salesSecondaryData?.RetailProjectLeads?.Total_XPL_Converted || 0}
            </Text>
            <Text style={[homeStyles.salesSecondaryTableCell, homeStyles.salesSecondaryTotalText, homeStyles.salesSecondaryTotalTextFlex15]}>
              {salesSecondaryData?.RetailProjectLeads?.Total_XPL_JobValue ||
                0.0}
            </Text>
          </View>
        </View>
      </View>
    </>
  );
};

export default SalesSecondary;
