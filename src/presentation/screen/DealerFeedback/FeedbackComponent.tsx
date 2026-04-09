import React, { useCallback, useMemo, useState, useRef, useEffect } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View, Image } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { Colors } from '../../theme/theme';
import { COMMON_APP_ROUTE_NAME } from '../../routes/CommonAppRoutes';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import CustomButton from '../../components/AllInputs/CustomButtons';
import FeedbackShimmer from './Components/FeedbackShimmer';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../store';
import { nextSection, prevSection, setTotalSections, resetInitialState } from '../../store/reducers/feedbackSectionSlice';
import { hideAlert, showAlertWithCallbacks } from '../../store/reducers/alertSlice';
import { useFocusEffect } from '@react-navigation/native';
import { DealerFeedbackRepository } from '../../../infrastructure/repositories/DealerFeedback/DealerFeedbackRepository';
import { GetDealerFeedbackQuestionsUseCase } from '../../../domain/useCases/DealerFeedback/GetDealerFeedbackQuestions';
import { GetDealerFeedbackAnswerLovUseCase } from '../../../domain/useCases/DealerFeedback/GetDealerFeedbackAnswerLov';
import { InsertDealerFeedbackUseCase } from '../../../domain/useCases/DealerFeedback/InsertDealerFeedback';
import { InsertDealerFeedbackRequest } from '../../../infrastructure/repositories/DealerFeedback/DealerFeedbackRepository.interface';
import { useUserDetails } from '../../hooks/userDetailsHooks';
import { buildDealerFeedbackSectionSchema } from '../../../domain/schemas/DealerFeedbackForm/DealerFeedback.schema';
import { DealerFeedbackSection, DealerFeedbackSectionProps } from '../../../domain/entities/DealerFeedback/DealerFeedbackSection';
import { FeedbackQuestion } from '../../../domain/entities/DealerFeedback/FeedbackQuestion';
import { GetDealerFeedbackDetailsUseCase } from '../../../domain/useCases/DealerFeedback/GetDealerFeedbackDetails';
import { feedbackStyles as styles } from './FeedbackStyles';


const FeedbackComponent: React.FC<any> = ({ navigation, route }) => {
  const answersRef = useRef<Record<string | number, number | string>>({});
  const scrollViewRef = useRef<ScrollView | null>(null);
  const scrollPositionsRef = useRef<Record<number, number>>({});
  const [answers, setAnswers] = useState<Record<string | number, number | string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Demo payload (replace with API response)
  const demoSectionsData: DealerFeedbackSectionProps[] = []
  const [sections, setSections] = useState<DealerFeedbackSection[]>(demoSectionsData.map(s => new DealerFeedbackSection(s)));
  const dealerFeedbackRepository = new DealerFeedbackRepository();
  const dealerFeedbackQuestionsUseCase = new GetDealerFeedbackQuestionsUseCase(dealerFeedbackRepository);
  const dealerFeedbackDetailsUseCase = new GetDealerFeedbackDetailsUseCase(dealerFeedbackRepository);
  const dealerFeedbackAnswerLovUseCase = new GetDealerFeedbackAnswerLovUseCase(dealerFeedbackRepository);
  const insertDealerFeedbackUseCase = new InsertDealerFeedbackUseCase(dealerFeedbackRepository);
  const { userDetails, fetchUserDetails } = useUserDetails();
  const { currentSection, totalSections } = useSelector((state: RootState) => state.feedbackSection);
  const dispatch = useDispatch<AppDispatch>();
  const progress = totalSections ? Math.min(1, currentSection / totalSections) : 0;
  const [isLoading, setIsLoading] = useState(true);
  const [isAnswerLoading, setIsAnswerLoading] = useState(true);
  const [ratingOptions, setRatingOptions] = useState<RatingOption[]>([]);
  type RatingOption = { value: string | number; label: string; icon: any; color: string };
  type SectionSource = DealerFeedbackSection | DealerFeedbackSectionProps;

  const hdrId = route?.params?.hdrId;
  const otherFeedback = route?.params?.otherFeedback;
  const isViewMode = !!hdrId;

  useFocusEffect(
    useCallback(() => {

      if (isViewMode) {
        fetchDetailSections();
      } else {

        fetchSections();
      }
      fetchAnswerLov();

      return () => {
        setIsLoading(true);
        setIsAnswerLoading(true);
        answersRef.current = {};
        setAnswers({});
        scrollPositionsRef.current = {};
        dispatch(resetInitialState());
      };
    }, []),
  );

  const fetchSections = async () => {
    try {
      setIsLoading(true);
      if (!userDetails) {
        await fetchUserDetails();
      }
      const data = await dealerFeedbackQuestionsUseCase.execute();
      const list = data && data.length > 0 ? data : [];
      if (list.length > 0) {
        const hydrated = appendOtherToLastSection(list as SectionSource[]);
        setSections(hydrated);
        dispatch(setTotalSections(hydrated.length || 1));
      } else {
        setSections([]);
        dispatch(setTotalSections(1));
      }
    } catch (error) {
      setIsLoading(false);
      console.log(error);
      const fallback = demoSectionsData.map(s => new DealerFeedbackSection(s));
      const hydrated = appendOtherToLastSection(fallback as SectionSource[]);
      setSections(hydrated);
      dispatch(setTotalSections(hydrated.length || 1));
    } finally {
      setIsLoading(false);

    }
  };

  const fetchDetailSections = async () => {
    try {
      setIsLoading(true);
      const res = await dealerFeedbackDetailsUseCase.execute({ hdr_id: hdrId || '' });
      const mappedSections = res.sections || [];
      // setSections(mappedSections);
      //  dispatch(setTotalSections(mappedSections.length || 1));
      //  answersRef.current = res.answers || {};
      //  setAnswers(res.answers || {});


      if (mappedSections.length > 0) {
        const hydrated = appendOtherToLastSection(mappedSections as SectionSource[]);
        setSections(hydrated);
        dispatch(setTotalSections(hydrated.length || 1));
        let answers = res.answers || {};
        answers.other = otherFeedback;
        answersRef.current = answers || {};
        setAnswers(answers || {});
      } else {
        setSections([]);
        answersRef.current = {};
        setAnswers({});
        dispatch(setTotalSections(1));
      }


    } catch (error) {
      setSections([]);
      dispatch(setTotalSections(1));
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAnswerLov = async () => {
    try {
      setIsAnswerLoading(true);
      const data = await dealerFeedbackAnswerLovUseCase.execute();
      if (data && data.length > 0) {
        setRatingOptions(mapLovToRatingOptions(data));
      } else {
        setRatingOptions([]);
      }
    } catch (error) {
      setRatingOptions([]);
    } finally {
      setIsAnswerLoading(false);
    }
  };

  const mapLovToRatingOptions = (items: any[]): RatingOption[] => {
    if (!items?.length) {
      return [];
    }
    const visualMap: Record<string, { color: string; icon: any }> = {
      'Extremely Unsatisfied': {
        color: '#F26363',
        icon: require('../../assets/images/extremelyUnsatisfied.png'),
      },
      Unsatisfied: {
        color: '#F79D5C',
        icon: require('../../assets/images/Unsatisfied.png'),
      },
      Neutral: {
        color: '#FFCA5C',
        icon: require('../../assets/images/Neutral.png'),
      },
      Satisfied: {
        color: '#4EC971',
        icon: require('../../assets/images/Satisfied.png'),
      },
      'Extremely Satisfied': {
        color: '#22C55E',
        icon: require('../../assets/images/extremelySatisfied.png'),
      },
    };
    const neutralFallback = {
      label: 'Neutral',
      value: 'Neutral',
      icon: require('../../assets/images/Neutral.png'),
      color: '#FFCA5C',
    };

    return [...items]
      .sort((a, b) => (a?.Sequence || a?.lov_value_seq || 0) - (b?.Sequence || b?.lov_value_seq || 0))
      .map((lov, idx) => {
        const label = (lov?.Value || '').trim();
        const code = (lov as any)?.Code || `option-${idx + 1}`;
        const visual = visualMap[label];
        const fallback = neutralFallback;
        return {
          value: code,
          label: label || '',
          icon: visual?.icon || fallback.icon,
          color: visual?.color || fallback.color || '#FFCA5C',
        };
      });
  };




  const normalizeSection = (sec: SectionSource) => {
    if (sec instanceof DealerFeedbackSection) {
      return {
        sec_id: sec.SectionId,
        sec_desc: sec.SectionDescription,
        sec_ques: sec.Questions,
      };
    }
    return sec;
  };

  const appendOtherToLastSection = (items: SectionSource[] = []): DealerFeedbackSection[] => {
    if (!items.length) {
      return [];
    }
    const lastIndex = items.length - 1;
    return items.map((sec, idx) => {
      const normalized = normalizeSection(sec);
      const existing = normalized.sec_ques || [];
      const hasOther = existing.some(q => (q as any)?.ques_id === 'other');
      const shouldAppend = idx === lastIndex && !hasOther;
      const secQues = shouldAppend
        ? [...existing, { ques_id: 'other', ques_desc: 'Any other feedback', ques_type: 'textbox' } as any]
        : existing;
      return new DealerFeedbackSection({
        ...normalized,
        sec_ques: secQues,
      });
    });
  };

  const renderQuestion = (q: FeedbackQuestion, idx: number): React.ReactElement => {
    const numberLabel = idx + 1;
    if (q.QuestionType === 'rating') {
      const current = answers[q.QuestionId] as number;
      return (
        <View key={q.QuestionId} style={styles.questionCard}>
          <View style={styles.questionHeader}>
            <View style={styles.questionNumberCircle}>
              <Text style={styles.questionNumberText}>{numberLabel}</Text>
            </View>
            <Text style={styles.questionText}>{q.QuestionText}</Text>
          </View>
          <View style={styles.starRow}>
            {[1, 2, 3, 4, 5].map(value => {
              const isActive = (current || 0) >= value;
              return (
                <TouchableOpacity
                  key={value}
                  activeOpacity={0.85}
                  style={styles.starButton}
                  disabled={isViewMode}
                  onPress={() => !isViewMode && selectAnswer(q.QuestionId, value)}>
                  <FontAwesome name="star" size={28} color={isActive ? '#F2C94C' : '#C6CDD5'} />
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      );
    }

    if (q.QuestionType === 'textbox') {
      return (
        <View key={q.QuestionId} style={styles.questionCard}>
          <View style={styles.questionHeader}>
            <View style={styles.questionNumberCircle}>
              <Text style={styles.questionNumberText}>{numberLabel}</Text>
            </View>
            <Text style={styles.questionText}>{q.QuestionText}</Text>
          </View>
          <TextInput
            style={styles.textArea}
            placeholder="Share your thoughts..."
            placeholderTextColor={Colors.color_medium_gray}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            value={(answers[q.QuestionId] as string) || ''}
            editable={!isViewMode}
            onChangeText={text => !isViewMode && selectAnswer(q.QuestionId, text)}
          />
        </View>
      );
    }

    // checkbox -> emoji scale
    return (
      <View key={q.QuestionId} style={styles.questionCard}>
        <View style={styles.questionHeader}>
          <View style={styles.questionNumberCircle}>
            <Text style={styles.questionNumberText}>{numberLabel}</Text>
          </View>
          <Text style={styles.questionText}>{q.QuestionText}</Text>
        </View>
        <View style={styles.optionRow}>
          {ratingOptions.map(option => {
            const isActive = answers[q.QuestionId] === option.value;
            return (
              <View key={option.value} style={styles.optionContainer}>
                <TouchableOpacity
                  activeOpacity={0.9}
                  disabled={isViewMode}
                  style={[
                    styles.optionCard,
                    { borderColor: Colors.color_light_gray },
                    isActive && {
                      backgroundColor: option.color + '15',
                      borderColor: option.color,
                      shadowColor: option.color,
                      shadowOpacity: 0.16,
                    },
                  ]}
                  onPress={() => !isViewMode && selectAnswer(q.QuestionId, option.value)}>
                  <Image source={option.icon} style={styles.optionIcon} />
                </TouchableOpacity>
                <Text style={[styles.optionLabel, isActive && { color: Colors.primary_shades_bg }]}>
                  {option.label}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  const selectAnswer = (questionId: string | number, value: number | string) => {
    answersRef.current = { ...answersRef.current, [questionId]: value };
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };


  useEffect(() => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: 0, animated: false });
    }
  }, [currentSection]);


  const buildSectionSchema = (section: any) => {
    return buildDealerFeedbackSectionSchema(section);
  };

  const validateSection = async (section: any) => {
    try {
      const schema = buildSectionSchema(section);
      const latest = answersRef.current;
      await schema.validate(latest, { abortEarly: false });
      return true;
    } catch (err) {
      //  CommonToastModel('error', 'Please answer all questions in this section', 3000);
      CommonToastModel('error', 'Please give your all feedbacks', 3000);

      return false;
    }
  };

  const validateAll = async () => {
    for (const sec of sections) {
      const ok = await validateSection(sec);
      if (!ok) {
        return false;
      }
    }
    return true;
  };



  const buildPayload = (): InsertDealerFeedbackRequest => {
    if (userDetails) {
      console.log('userDetails', userDetails);

    }
    const depotCode =
      (userDetails as any)?.[0]?.appl_depot_code;

    const dealerCode =
      (userDetails as any)?.dealerCode;


    const allQuestions = sections.flatMap(sec => sec.Questions);
    const answersPayload = allQuestions
      .filter(q => String(q.QuestionId) !== 'other')
      .map(q => ({
        ques_id: q.QuestionId,
        ans: String(answersRef.current[q.QuestionId] ?? ''),
      }))
      .filter(item => item.ans !== '');

    const otherFeedback = (answersRef.current as any)?.other ? String((answersRef.current as any)?.other) : '';

    return {
      depot_code: depotCode || '',
      dealer_code: dealerCode || '',
      other_feedback: otherFeedback,
      answers: answersPayload,
    };
  };

  const submitFeedback = async () => {
    try {
      setIsSubmitting(true);
      const payload = buildPayload();
      const res = await insertDealerFeedbackUseCase.execute(payload);
      const isSuccess =
        res?.userValidYN === 'Y' && (res?.noOfRecord ?? 0) > 0;
      const msg = res?.msg || (isSuccess ? 'Thanks for the feedback.' : 'Failed to submit feedback');

      if (isSuccess) {
        //CommonToastModel('success', msg, 2000);
        navigation.replace('MainStack', {
          screen: COMMON_APP_ROUTE_NAME.DealerFeedbackSubmissionSuccess,
        });
      } else {
        CommonToastModel('error', msg, 3000);
      }
    } catch (error: any) {
      CommonToastModel('error', 'Failed to submit feedback', 3000);
    } finally {
      setIsSubmitting(false);
      dispatch(hideAlert());
    }
  };

  const handleSubmit = async () => {
    if (isSubmitting) {
      return;
    }
    const isValid = await validateAll();
    if (!isValid) {
      return;
    }
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Dealer Feedback',
        subHeaderText: 'Are you sure you want to submit the form?',
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: submitFeedback,
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const currentSectionData = sections[currentSection - 1] || sections[0];

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader navigation={navigation} headerTitle={'Dealer Feedback'} />
      {isLoading || isAnswerLoading ? (
        <FeedbackShimmer />
      ) : (
        <View style={styles.pageBody}>
          <View style={styles.topStatus}>
            <View style={styles.progressContainer}>
              <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
            </View>
            <View style={styles.topBadge}>
              <Text style={styles.sectionBadgeText}>
                Section {currentSection} of {totalSections}
              </Text>
            </View>
          </View>

          <ScrollView
            ref={scrollViewRef}
            style={{ flex: 1 }}
            //onScroll={handleScroll}
            scrollEventThrottle={16}>
            <View style={styles.contentContainer}>
              <View style={styles.sectionIntro}>
                <Text style={styles.sectionTitle}>{currentSectionData?.SectionDescription || ''}</Text>
              </View>
              <View style={styles.questionSection}>
                {currentSectionData?.Questions?.map((q: FeedbackQuestion, idx: number) => renderQuestion(q, idx))}
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <View style={styles.bottomActions}>
              {currentSection > 1 && !(isViewMode && currentSection === totalSections) && (
                <View style={{ flex: 1 }}>
                  <CustomButton
                    title="BACK"
                    onPress={() => {
                      dispatch(prevSection());
                    }}
                    disabled={currentSection === 1}
                    radius={0}
                    fontSize={14}
                    paddingVertical={14}
                    paddingHorizontal={12}
                    type="Flat"
                    iconName="arrow-left"
                    iconFamily="FontAwesome"
                    iconPosition="left"
                    isAPICall={false}
                    bgColor={Colors.primary_shades_bg_4}
                    useGradient={true}
                    gradientColors={[Colors.primary_shades_bg_2, Colors.primary_shades_bg_5]}
                  />
                </View>
              )}

              <View style={{ flex: 1 }}>
                {currentSection < totalSections && (
                  <CustomButton
                    title="NEXT"
                    onPress={async () => {
                      if (isViewMode) {
                        dispatch(nextSection());
                        return;
                      }
                      const ok = await validateSection(currentSectionData);
                      if (ok) {
                        dispatch(nextSection());
                      }
                    }}
                    isAPICall={false}
                    disabled={false}
                    radius={0}
                    fontSize={14}
                    paddingVertical={14}
                    paddingHorizontal={12}
                    type="Flat"
                    bgColor={Colors.primary_shades_bg_4}
                    iconName="arrow-right"
                    iconFamily="FontAwesome"
                    iconPosition="right"
                    useGradient={true}
                    gradientColors={[Colors.GreenColor, Colors.color_dark_green]}
                  />
                )}
                {isViewMode && currentSection === totalSections && (
                  <CustomButton
                    title="BACK"
                    onPress={() => {
                      dispatch(prevSection());
                    }}
                    disabled={currentSection === 1}
                    radius={0}
                    fontSize={14}
                    paddingVertical={14}
                    paddingHorizontal={12}
                    type="Flat"
                    iconName="arrow-left"
                    iconFamily="FontAwesome"
                    iconPosition="left"
                    isAPICall={false}
                    bgColor={Colors.primary_shades_bg_4}
                    useGradient={true}
                    gradientColors={[Colors.primary_shades_bg_2, Colors.primary_shades_bg_5]}
                  />
                )}
                {!isViewMode && currentSection === totalSections && (
                  <CustomButton
                    title={isSubmitting ? 'Submitting...' : 'Submit'}
                    onPress={handleSubmit}
                    isAPICall={false}
                    disabled={isSubmitting}
                    radius={0}
                    fontSize={14}
                    paddingVertical={14}
                    paddingHorizontal={12}
                    type="Flat"
                    useGradient={true}
                    iconFamily="FontAwesome"
                    bgColor={Colors.primary_shades_bg_4}
                    gradientColors={[Colors.GreenColor, Colors.color_dark_green]}
                    iconName="send-o"
                  />
                )}

              </View>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default FeedbackComponent;