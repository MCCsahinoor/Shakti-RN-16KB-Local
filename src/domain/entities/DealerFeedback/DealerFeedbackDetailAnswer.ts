export type DealerFeedbackDetailAnswerProps = {
  ques_id: number;
  ques_desc: string;
  ques_type: string;
  answer: string;
};

export class DealerFeedbackDetailAnswerEntity {
  private readonly id: number;
  private readonly desc: string;
  private readonly type: string;
  private readonly ans: string;

  constructor(props: DealerFeedbackDetailAnswerProps) {
    this.id = props.ques_id;
    this.desc = props.ques_desc;
    this.type = props.ques_type;
    this.ans = props.answer;
  }

  get QuestionId(): number {
    return this.id;
  }

  get QuestionText(): string {
    return this.desc;
  }

  get QuestionType(): string {
    return this.type;
  }

  get Answer(): string {
    return this.ans;
  }
}
