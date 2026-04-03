import * as yup from 'yup';

export const XpLeadAddressDetailsSchema = yup.object().shape({
  residentialAddress: yup
    .string()
    .required('Flat, House no, Building, Company, Apartment is mandatory.')
    .min(3, 'Address must be at least 3 characters long.'),

  streetAddress: yup
    .string()
    .required('Area, Colony, Street, Sector, Village is mandatory.')
    .min(3, 'Address must be at least 3 characters long.'),

  landmark: yup.string().required('Landmark is mandatory.'),

  lookingFor: yup
    .string()
    .required('Painting/Waterproofing selection is mandatory.')
    .test(
      'at-least-one-category',
      'Painting/Waterproofing selection is mandatory.',
      value => {
        if (!value) return false;
        return value.trim().length > 0;
      },
    ),
});

