import React, {useEffect, useState, memo} from 'react';
import {Text, View, StyleSheet, ViewStyle, TextStyle} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Colors, Fonts} from '../theme/theme';
import LinearGradient from 'react-native-linear-gradient';

export interface StepItem {
  icon: string;
  label: string;
  tabCode: string;
}

export interface StepperProps {
  pageName: StepperPage;
  stepData: {
    selectedTab: string;
    validatedTabs: string[];
  };
  customSteps?: StepItem[];
}

export enum StepperPage {
  SalesTeamDetails = 'SalesTeamDetails',
  SubDealerKyc = 'SubDealerKyc',
  XpLeadEntry = 'XpLeadEntry',
}

const SALES_TEAM_DETAILS_STEPS: StepItem[] = [
  {
    icon: 'person-circle-outline',
    label: 'Basic Information',
    tabCode: 'basicInformation',
  },
  {
    icon: 'card-outline',
    label: 'Bank Information',
    tabCode: 'bankInformation',
  },
  {
    icon: 'id-card-outline',
    label: 'ID Proof Information',
    tabCode: 'idProof',
  },
];

const SUBDEALER_KYC_DETAILS_STEPS: StepItem[] = [
  {
    icon: 'person-circle-outline',
    label: 'Basic Information',
    tabCode: 'basicInformation',
  },
  {
    icon: 'card-outline',
    label: 'Bank Information',
    tabCode: 'bankInformation',
  },
  {
    icon: 'id-card-outline',
    label: 'ID Proof Information',
    tabCode: 'idProof',
  },
];

export const XP_LEAD_ENTRY_STEPS: StepItem[] = [
  {
    icon: 'person-circle-outline',
    label: 'Basic Info',
    tabCode: 'BasicInformation',
  },
  {
    icon: 'location-outline',
    label: 'Address',
    tabCode: 'AddressDetails',
  },
  {
    icon: 'document-text-outline',
    label: 'Requirements',
    tabCode: 'Requirements',
  },
  {
    icon: 'checkmark-done-circle-outline',
    label: 'Final Submit',
    tabCode: 'FinalSubmit',
  },
];
const getStepsForPage = (pageName: StepperPage): StepItem[] => {
  switch (pageName) {
    case StepperPage.SalesTeamDetails:
      // default:
      return SALES_TEAM_DETAILS_STEPS;
    case StepperPage.SubDealerKyc:
      // default:
      return SUBDEALER_KYC_DETAILS_STEPS;
    case StepperPage.XpLeadEntry:
      // default:
      return XP_LEAD_ENTRY_STEPS;
  }
};

interface StepIconBoxProps {
  icon: string;
  label: string;
  isActive: boolean;
  isValidated: boolean;
  showLine: boolean;
}

const StepIconBox = memo(
  ({icon, label, isActive, isValidated, showLine}: StepIconBoxProps) => (
    <View style={styles.stepContainer}>
      {showLine && <View style={styles.absoluteLine} />}
      <View style={styles.iconLabelContainer}>
        <View
          style={[
            styles.iconCircle,
            isActive ? styles.activeIconCircle : styles.inactiveIconCircle,
            isValidated && !isActive && styles.validatedIconCircle,
          ]}>
          {isActive ? (
            <LinearGradient
              colors={[Colors.color_GradHead_green, Colors.color_medium_green]}
              style={styles.gradientCircle}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}>
              <Ionicons name={icon} size={22} color={Colors.full_white} />
            </LinearGradient>
          ) : isValidated ? (
            <LinearGradient
              colors={[Colors.color_medium_green, Colors.color_green]}
              style={styles.gradientCircle}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}>
              <Ionicons name="checkmark" size={20} color={Colors.full_white} />
            </LinearGradient>
          ) : (
            <Ionicons name={icon} size={22} color={Colors.color_gray} />
          )}
        </View>
        <Text style={[styles.label, isActive && styles.activeLabel]}>
          {label}
        </Text>
      </View>
    </View>
  ),
);

const CustomStepper = ({pageName, stepData, customSteps}: StepperProps) => {
  const [steps, setSteps] = useState<StepItem[]>(
    customSteps || getStepsForPage(pageName),
  );

  useEffect(() => {
    setSteps(customSteps || getStepsForPage(pageName));
  }, [pageName, customSteps]);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {steps.map((step, idx) => (
          <StepIconBox
            key={step.tabCode}
            icon={step.icon}
            label={step.label}
            isValidated={!!stepData?.validatedTabs?.includes(step.tabCode)}
            isActive={stepData?.selectedTab === step.tabCode}
            showLine={idx !== steps.length - 1}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: -10,
    marginBottom: 10,
    // paddingHorizontal: 10,
    // paddingTop: 20,
    // paddingBottom: 10,
    // backgroundColor: Colors.full_white,
    // borderRadius: 8,
    // marginHorizontal: 10,
    // shadowColor: Colors.dark_black,
    // shadowOffset: {
    //   width: 0,
    //   height: 4,
    // },
    // shadowOpacity: 0.1,
    // shadowRadius: 8,
    // elevation: 6,
    // borderWidth: 1,
    // borderColor: Colors.color_light_gray,
    // marginBottom: 10,
  } as ViewStyle,
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    width: '100%',
  } as ViewStyle,
  stepContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    flex: 1,
    position: 'relative',
    zIndex: 1,
    minWidth: 90,
    paddingBottom: 8,
  } as ViewStyle,
  iconLabelContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    width: '100%',
    position: 'relative',
  } as ViewStyle,
  iconCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 44,
    height: 44,
    borderRadius: 22,
    marginBottom: 6,
    backgroundColor: Colors.full_whiteLTwo,
    borderWidth: 1,
    borderColor: Colors.color_light_gray,
  } as ViewStyle,
  activeIconCircle: {
    backgroundColor: Colors.full_white,
    borderColor: Colors.primary_shades_bg,
    borderWidth: 2,
  } as ViewStyle,
  inactiveIconCircle: {
    backgroundColor: Colors.full_whiteLTwo,
    borderWidth: 1,
    borderColor: Colors.color_light_gray,
  } as ViewStyle,
  validatedIconCircle: {
    backgroundColor: Colors.greenLightBackgroundColor,
    borderColor: Colors.color_medium_green,
    borderWidth: 2,
  } as ViewStyle,
  gradientCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  label: {
    fontSize: 13,
    color: Colors.full_white + 95,
    textAlign: 'center',
    marginTop: 2,
    fontWeight: '500',
    maxWidth: 90,
  } as TextStyle,
  activeLabel: {
    color: '#6FC276',
    fontWeight: '700',
  } as TextStyle,
  absoluteLine: {
    position: 'absolute',
    top: 22,
    left: '67.5%',
    width: '100%',
    height: 3,
    backgroundColor: Colors.color_light_gray,
    zIndex: 0,
    marginLeft: -5,
  } as ViewStyle,
});

export default CustomStepper;
