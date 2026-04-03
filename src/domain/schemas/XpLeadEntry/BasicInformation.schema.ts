import * as yup from 'yup';

export const XpLeadBasicInformationSchema = yup.object().shape({
  salutation: yup.string().required('Salutation selection is mandatory.'),

  leadSource: yup.string().required('Lead Source selection is mandatory.'),

  firstName: yup.string().required('First Name is mandatory.'),

  lastName: yup.string().notRequired(),

  mobileNumber: yup
    .string()
    .required('Mobile No. is mandatory.')
    .test('valid-mobile', 'Mobile No. should be 10 digit.', value => {
      if (!value) return false;
      return value.length === 10;
    })
    .test('invalid-mobile-start', 'Invalid Mobile No.', value => {
      if (!value) return false;
      return value.charAt(0) !== '0';
    })
    .test('invalid-mobile-pattern', 'Invalid Mobile No.', value => {
      if (!value) return false;
      return value !== '0000000000' && value !== '9999999999';
    }),

  pinCode: yup
    .string()
    .required('Pin Code is mandatory.')
    .matches(/^\d{6}$/, 'Pin Code number should be 6 digits.'),

  city: yup.string().notRequired(),

  state: yup.string().notRequired(),

  otherLocality: yup.string().notRequired(),

  email: yup
    .string()
    .nullable()
    .notRequired()
    .test('valid-email', 'Invalid Email.', value => {
      if (!value) return true;
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }),

  selectedLanguage: yup.string().required('Language is mandatory.'),
});
