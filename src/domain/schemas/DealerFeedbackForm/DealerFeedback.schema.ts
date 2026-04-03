import * as yup from 'yup';

export const DealerFeedbackBaseShape = {
  textbox: yup.string().trim().required('Required'),
  rating: yup.number().required('Required'),
  checkbox: yup.string().required('Required'),
};

export const DealerFeedbackSchema = yup.object().shape(DealerFeedbackBaseShape);

export const buildDealerFeedbackSectionSchema = (section: any) => {
  const questions = section?.Questions ?? section?.sec_ques ?? [];
  const shape: Record<string, yup.AnySchema> = {};

  questions.forEach((q: any) => {
    const id = q?.QuestionId ?? q?.ques_id;
    const type = q?.QuestionType ?? q?.ques_type;
    if (!id) {
      return;
    }
    const key = typeof type === 'string' ? type.toLowerCase() : '';
    if (key === 'textbox') {
      shape[id] = DealerFeedbackBaseShape.textbox;
    } else if (key === 'rating') {
      shape[id] = DealerFeedbackBaseShape.rating;
    } else if (key === 'checkbox') {
      shape[id] = DealerFeedbackBaseShape.checkbox;
    }
  });

  return yup.object().shape(shape);
};
