export interface aadharCardKycDataProps {
  profile_image: string;
  full_name: string;
  dob: string;
}

export class aadharCardKycData {
  private readonly profile_image: string;
  private readonly full_name: string;
  private readonly dob: string;

  constructor(props: aadharCardKycDataProps) {
    this.profile_image = props.profile_image;
    this.full_name = props.full_name;
    this.dob = props.dob;
  }

  public get profileImage(): string {
    return this.profile_image;
  }

  public get fullName(): string {
    return this.full_name;
  }
  public get DateOfBirth(): string {
    return this.dob;
  }
}
