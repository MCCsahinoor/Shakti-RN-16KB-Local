import * as yup from 'yup';

export const TmsBookingSchema = yup.object().shape({
    trip_pick_up_address: yup.string().required('PickUp Address is required'),
    trip_destination_address: yup.string().required('Destination Address is required'),
    approx_distance_in_km: yup.string().required('Trip Distance is required'),
    approx_time_in_hour: yup.string().required('Trip Duration is required'), 
    number_of_person: yup.string().required('Number of Person is required'),
    booked_for: yup.string().required('Primary Traveler Name is required'),
    booked_for_mobile: yup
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
    booked_for_email: yup
        .string()
        .required('Email is required')
        .matches(
            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            'Please enter a valid email address'
        ),
    trip_days: yup.string().required('Trip Days is required'),
    trip_date: yup.string().required('Trip Date is required'),
    trip_time: yup.string().required('Trip Time is required'),
    remarks: yup.string().optional(),
});