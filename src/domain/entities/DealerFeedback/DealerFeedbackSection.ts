import {FeedbackQuestion, FeedbackQuestionProps} from './FeedbackQuestion';



export type DealerFeedbackSectionInput = {
  sec_id: number;
  sec_desc: string;
  sec_ques: ( FeedbackQuestionProps | FeedbackQuestion)[];
};

export type DealerFeedbackSectionProps = {
  sec_id: number;
  sec_desc: string;
  sec_ques: FeedbackQuestion[];
};

export class DealerFeedbackSection {
  private readonly secId: number;
  private readonly secDesc: string;
  private readonly secQuestions: FeedbackQuestion[];

  constructor(props: DealerFeedbackSectionInput) {
    this.secId = props.sec_id;
    this.secDesc = props.sec_desc;
    this.secQuestions = (props.sec_ques || []).map(q => {
      if (q instanceof FeedbackQuestion) {
        return q;
      }
      const type = (q as any).ques_type as 'checkbox' | 'rating' | 'textbox' | undefined;
      return new FeedbackQuestion({
        ques_id: (q as any).ques_id,
        ques_desc: (q as any).ques_desc,
        ques_type: type || undefined,
      });
    });
  }

  public get SectionId(): number {
    return this.secId;
  }

  public get SectionDescription(): string {
    return this.secDesc;
  }

  public get Questions(): FeedbackQuestion[] {
    return this.secQuestions;
  }
}

