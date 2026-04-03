import {DealerFeedbackDetailAnswerEntity, DealerFeedbackDetailAnswerProps} from './DealerFeedbackDetailAnswer';
import {DealerFeedbackSection} from './DealerFeedbackSection';
import {FeedbackQuestion} from './FeedbackQuestion';

export type DealerFeedbackDetailSectionProps = {
  sec_id: number;
  sec_desc: string;
  answers: DealerFeedbackDetailAnswerProps[];
};

export class DealerFeedbackDetailSectionEntity {
  private readonly id: number;
  private readonly desc: string;
  private readonly answersList: DealerFeedbackDetailAnswerEntity[];
  private readonly section: DealerFeedbackSection;
  private readonly answersMap: Record<string | number, string>;

  constructor(props: DealerFeedbackDetailSectionProps) {
    this.id = props.sec_id;
    this.desc = props.sec_desc;
    this.answersList = (props.answers || []).map(a => new DealerFeedbackDetailAnswerEntity(a));

    // Build answers map and section questions
    const answers: Record<string | number, string> = {};
    const questions = this.answersList.map(ans => {
      answers[ans.QuestionId] = ans.Answer ?? '';
      return new FeedbackQuestion({
        ques_id: ans.QuestionId,
        ques_desc: ans.QuestionText,
        ques_type: ans.QuestionType as any,
      });
    });
    this.answersMap = answers;
    this.section = new DealerFeedbackSection({
      sec_id: this.id,
      sec_desc: this.desc,
      sec_ques: questions,
    });
  }

  get SectionId(): number {
    return this.id;
  }

  get SectionDescription(): string {
    return this.desc;
  }

  get Answers(): DealerFeedbackDetailAnswerEntity[] {
    return this.answersList;
  }

  get Section(): DealerFeedbackSection {
    return this.section;
  }

  get AnswersMap(): Record<string | number, string> {
    return this.answersMap;
  }
}
