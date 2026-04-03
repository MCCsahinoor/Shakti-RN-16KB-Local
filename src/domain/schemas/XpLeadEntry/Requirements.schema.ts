import * as yup from 'yup';

export const XpLeadRequirementsSchema = yup.object().shape({
  int_ext_type: yup
    .string()
    .required('Interior/Exterior selection is mandatory.')
    .test(
      'at-least-one-type',
      'Interior/Exterior selection is mandatory.',
      value => {
        if (!value) return false;
        return value.trim().length > 0;
      },
    ),

  carpetArea: yup.string().when('int_ext_type', {
    is: (val: string) => val && val.includes('Interior'),
    then: schema =>
      schema.required('Carpet Area is mandatory when Interior is selected.'),
    otherwise: schema => schema.notRequired(),
  }),

  noOfRooms: yup.string().when('int_ext_type', {
    is: (val: string) => val && val.includes('Interior'),
    then: schema =>
      schema.required(
        'No of Rooms to be painted is Mandatory when Interior is selected.',
      ),
    otherwise: schema => schema.notRequired(),
  }),

  noOfFloors: yup.string().when('int_ext_type', {
    is: (val: string) => val && val.includes('Exterior'),
    then: schema =>
      schema.required('No of Floors is Mandatory when Exterior is selected.'),
    otherwise: schema => schema.notRequired(),
  }),

  paintingType: yup.string().required('Painting Type selection is mandatory.'),

  typeOfSite: yup.string().required('Type of Site is mandatory.'),

  promoCode: yup.string().notRequired(),
});
