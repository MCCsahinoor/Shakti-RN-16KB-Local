import * as yup from 'yup';

export const ProspectDeatilsSchema = yup.object().shape({
  customerName: yup.string().required('customer Name is required'),
  siteAddress: yup.string().required('Site Address is required'),
  siteCity: yup.string().required('Site City is required'),

  town: yup.string().required('Town is required'),
  state: yup.string().required('State is required'),
  pin: yup.string().required('PinCode is required'),
  mobileNo: yup.string().required('MobileNo is required'),
  //   mobileNo: yup.string().required('Owner Name is required'),
  landmark: yup.string().required('Landmark is required'),
  projectValue: yup.string().required('ProjectValue is required'),
});
