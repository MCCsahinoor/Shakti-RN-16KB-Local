export type DealerFeedbackAnswerLovResponse = {
  lov_type: string;
  lov_code: string;
  lov_value: string;
  lov_shrt_desc: string;
  lov_value_seq: number;
};

export class DealerFeedbackAnswerLov {
  private readonly code: string;
  private readonly value: string;
  private readonly shortDesc: string;
  private readonly seq: number;

  constructor(props: DealerFeedbackAnswerLovResponse) {
    this.code = props.lov_code;
    this.value = props.lov_value;
    this.shortDesc = props.lov_shrt_desc;
    this.seq = props.lov_value_seq;
  }

  public get Code(): string {
    return this.code;
  }

  public get Value(): string {
    return this.value;
  }

  public get ShortDesc(): string {
    return this.shortDesc;
  }

  public get Sequence(): number {
    return this.seq;
  }
}

