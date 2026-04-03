export interface digilockerAadharDetailsProps {
    validation_yn: string;
    aadhar_no: string;
    aadhar_unique_id: string;
    full_name: string;
    dob: string;
    gender: string;
    mobile_number: string;
}

export class digilockerAadharDetails {
    private readonly validation_yn: string;
    private readonly aadhar_no: string;
    private readonly aadhar_unique_id: string;
    private readonly full_name: string;
    private readonly dob: string;
    private readonly gender: string;
    private readonly mobile_number: string;

    constructor(props: digilockerAadharDetailsProps) {
        this.validation_yn = props.validation_yn;
        this.aadhar_no = props.aadhar_no;
        this.aadhar_unique_id = props.aadhar_unique_id;
        this.full_name = props.full_name;
        this.dob = props.dob;
        this.gender = props.gender;
        this.mobile_number = props.mobile_number;
    }

    public get validationYn(): string {
        return this.validation_yn;
    }

    public get aadharNo(): string {
        return this.aadhar_no;
    }

    public get aadharUniqueId(): string {
        return this.aadhar_unique_id;
    }

    public get fullName(): string {
        return this.full_name;
    }

    public get dateOfBirth(): string {
        return this.dob;
    }

    public get genderValue(): string {
        return this.gender;
    }

    public get mobileNumber(): string {
        return this.mobile_number;
    }
}
