export type FeedbackQuestionProps = {
  ques_id: number;
  ques_desc: string;
  ques_type: 'checkbox' | 'rating' | 'textbox' | undefined;
};

export class FeedbackQuestion {
  private readonly quesId: number;
  private readonly quesDesc: string;
  private readonly quesType: 'checkbox' | 'rating' | 'textbox' | undefined;

  constructor(props: FeedbackQuestionProps) {
    this.quesId = props.ques_id;
    this.quesDesc = props.ques_desc;
    this.quesType = props.ques_type;
  }

  public get QuestionId(): number {
    return this.quesId;
  }

  public get QuestionText(): string {
    return this.quesDesc;
  }

  public get QuestionType(): 'checkbox' | 'rating' | 'textbox' | undefined {
    return this.quesType;
  }
}
