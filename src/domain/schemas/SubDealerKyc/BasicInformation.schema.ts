import * as yup from 'yup';

export const SubDealerBasicInformationSchema = yup.object().shape({
  shopName: yup.string().required('Name is required'),
  shopAddress1: yup.string().required('Shop Address is Mandatory.'),
  shopAddress2: yup.string(),
  city: yup.string().required('City is Mandatory.'),
  state: yup.string().required('State selection is Mandatory.'),
  pin: yup
    .string()
    .required('Pincode is Mandatory.')
    .matches(/^[1-9][0-9]{5}$/, 'Invalid Pincode.'),
  ownerName: yup.string().required('Owner Name is Mandatory.'),

  mobileNo: yup
    .string()
    .required('Mobile No. is Mandatory.')
    .matches(/^[6789]\d{9}$/, 'Invalid Mobile No.'),
  alternateMobileNo: yup
    .string()
    .nullable()
    .notRequired()
    .test('valid-alternate-mobile', 'Invalid Alternate Mobile No.', value => {
      if (!value) return true;
      return /^[6789]\d{9}$/.test(value);
    }),

  emailId: yup
    .string()
    .required('Email is required')
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      'Invalid email address',
    ),
  whatsappMobileNo: yup
    .string()
    .nullable()
    .notRequired()
    .test('valid-whatsapp-mobile', 'Invalid WhatsApp Mobile No.', value => {
      if (!value) return true;
      return /^[6789]\d{9}$/.test(value);
    }),
});
