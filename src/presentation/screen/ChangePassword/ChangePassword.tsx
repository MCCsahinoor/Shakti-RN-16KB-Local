import {
  ScrollView,
  View,
} from 'react-native';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import CustomInputField from '../../components/AllInputs/CustomInputField';
import CustomButton from '../../components/AllInputs/CustomButtons';
import { Colors } from '../../theme/theme';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { ChangePasswordSchema } from '../../../domain/schemas/ChangePassword/ChangePassword.schema';
import { useState } from 'react';
import { AuthRepository } from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { changePasswordRepository } from '../../../infrastructure/repositories/ChangePassword/ChangePasswordRepository';
import { I_ChangePassword_Request } from '../../../domain/repositories/IChangePasswordRepository';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../store';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../store/reducers/alertSlice';
import LottieView from 'lottie-react-native';
import { GetChangePasswordUseCase } from '../../../domain/useCases/ChangePassword/ChangePassword.UseCase';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

interface FormData {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const ChangePassword = ({ navigation }: any) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const authRepository = new AuthRepository();
  const passwordRepository = new changePasswordRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const getPasswordDataUseCase = new GetChangePasswordUseCase(
    passwordRepository,
  );
  const {
    control,
    handleSubmit,
    formState: { errors, touchedFields },
    watch,
    setValue,
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(ChangePasswordSchema) as any,
    mode: 'onChange',
    defaultValues: {
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const onSubmit = (data: FormData) => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Confirm Action',
        subHeaderText: 'Are you sure you want to change your password?',
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          changePasswordHandler(data.newPassword, data.oldPassword);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  // function for changing password
  const changePasswordHandler = async (
    Password: string,
    ExistingPassword: string,
  ) => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;

      const data: I_ChangePassword_Request = {
        Password: Password,
        ExistingPassword: ExistingPassword,
      };
      const passwordData = await getPasswordDataUseCase.execute(data);
      const msgdata = passwordData.Msg;
      if (passwordData.NoOfRecord > 0) {
        CommonToastModel('success', msgdata, 3000);
        reset({
          oldPassword: '',
          newPassword: '',
          confirmPassword: '',
        });
      } else {
        CommonToastModel('error', msgdata, 3000);
      }
    } catch (error: any) {
      CommonToastModel('success', error.message, 3000);
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAwareScrollView
      enableOnAndroid
      extraScrollHeight={0}
      resetScrollToCoords={{ x: 0, y: 0 }}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ flexGrow: 1 }}>
      <ScrollView style={{ backgroundColor: Colors.pageBackground, flex: 1 }}>
        <CustomInnerPageHeader
          navigation={navigation}
          headerTitle={'Change Password'}
        />

        <LottieView
          autoPlay
          loop
          style={{
            height: 250,
            width: 250,
            justifyContent: 'center',
            alignSelf: 'center',
            marginTop: 25,
          }}
          source={require('../../assets/lotty/password.json')}
        />

        <View style={{ marginTop: 16, padding: 20, gap: 10 }}>
          <Controller
            control={control}
            name="oldPassword"
            render={({ field: { onChange, value } }) => (
              <CustomInputField
                label=" Old Password"
                requiredStar={true}
                value={value}
                onChangeText={onChange}
                multiline={false}
                error={errors.oldPassword?.message}
                isFloatingLabel={false}
              />
            )}
          />
          <Controller
            control={control}
            name="newPassword"
            render={({ field: { onChange, value } }) => (
              <CustomInputField
                label="Create Password"
                requiredStar={true}
                value={value}
                onChangeText={onChange}
                multiline={false}
                error={errors.newPassword?.message}
                isFloatingLabel={false}
              />
            )}
          />
          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, value } }) => (
              <CustomInputField
                label="Confirm Password"
                requiredStar={true}
                value={value}
                onChangeText={onChange}
                multiline={false}
                error={errors.confirmPassword?.message}
                isFloatingLabel={false}
              />
            )}
          />
          <CustomButton
            title="SUBMIT"
            onPress={handleSubmit(onSubmit)}
            isAPICall={isLoading}
            disabled={isLoading}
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
            iconName="send-o"
            iconFamily="FontAwesome"
            iconPosition="left"
          />
        </View>
      </ScrollView>
    </KeyboardAwareScrollView>
  );
};

export default ChangePassword;
