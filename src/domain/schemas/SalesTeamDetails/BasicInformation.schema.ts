import * as yup from 'yup';

export const BasicInformationSchema = yup.object().shape({
  // dstId: yup.string().optional(),
  person: yup.string().required('Name is required'),
  mobileNumber: yup
    .string()
    .required('Mobile Number is required')
    .matches(/^\d{10}$/, 'Mobile Number must be exactly 10 digits')
    .test(
      'not-repeating-digits',
      'Mobile Number cannot have all repeating digits',
      value => {
        if (!value) return false;
        return !/^(\d)\1{9}$/.test(value);
      },
    ),

  dob: yup
    .string()
    .required(' Enter the correct DOB ')
    .test('is-18+', 'You must be at least 18 years old', function (value) {
      if (!value) return false;
      const dob = new Date(value);
      const today = new Date();
      const ageDate = new Date(
        dob.getFullYear() + 18,
        dob.getMonth(),
        dob.getDate(),
      );
      return today >= ageDate;
    }),
});
