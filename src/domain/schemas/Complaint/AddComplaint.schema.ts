import * as yup from 'yup';

export const AddComplaintSchema = yup.object().shape({
  complaintType: yup.object().required('Complaint type is required'),
  complaintSubType: yup.object().required('Complaint sub type is required'),
  complaintDesc: yup.string().required('Complaint description is required'),
  isAMC: yup.boolean().required(),
});
