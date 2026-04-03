import React, {useCallback, useEffect, useState} from 'react';
import {View, Text, ScrollView, Image, Dimensions, Linking} from 'react-native';
import RenderHtml, {
  HTMLContentModel,
  HTMLElementModel,
} from 'react-native-render-html';
import styles from './style';
import ColorShadeCard from '../ColorCatalogue/Components/ColorShadeCard';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../../store';
import {ProductRepository} from '../../../../infrastructure/repositories/utility/ProductsRepository';
import {GetBrandDetailsUseCase} from '../../../../domain/useCases/Products/BrandDetails.usecase';
import {ColorCatalogueRepository} from '../../../../infrastructure/repositories/utility/ColorCatalogueRepository';
import {GetShadeListUseCase} from '../../../../domain/useCases/colorCatalogue/ShadeList.usecase';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {setFilter} from '../../../store/reducers/filterSlice';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {Colors, Fonts} from '../../../theme/theme';
import CustomUltraTable from '../../../components/CustomUltraTable';

const {width} = Dimensions.get('window');

interface BaseShadeItem {
  shade_code: string;
  shade_name: string;
  shade_color_r: number;
  shade_color_g: number;
  shade_color_b: number;
  shade_card_desc: string;
}
interface ProcessedShadeItem extends BaseShadeItem {
  key: string;
  backgroundColor: string;
}

const ProductsDetails = ({route, navigation}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const repository = new ProductRepository();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const getBrandDetailsUseCase = new GetBrandDetailsUseCase(repository);
  const shadeList = new ColorCatalogueRepository();
  const shadeListData = new GetShadeListUseCase(shadeList);
  const {brandId} = route.params;
  const [getDetails, setDetails] = useState<any>(null);
  const [searchColorShade, setsearchColorShade] = useState('');
  const [showLoader, setShowLoader] = useState(false);
  const [colorShowLoader, setColorShowLoader] = useState(false);
  const [loadedColorShadeList, setLoadedColorShadeList] = useState([]);
  const [FlatListShowLoader, setFlatListShowLoader] = useState(false);
  const [getUserGroupCode, setUserGroupCode] = useState('');
  const [shadeListItem, setColorItemShade] = useState<ProcessedShadeItem[]>([]);
  const [getPregressPercent, setGetPregressPercent] = useState(0);
  const [selectedDownloadIndex, setSelectedDownloadIndex] = useState<
    number | null
  >(null);
  const {loadMoreData, hasMore, loadMore, resetLoadMore} = useSearchAndLoadMore(
    shadeListItem,
    [],
    {itemsPerPage: 18, onlyLoadMore: true},
  );

  const TABLE_COLUMNS = [
    {
      header: 'Property',
      dataKey: 'Property',
      width: 2,
      cellType: 'TEXT' as const,
      renderCell: (item: any) => (
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Image
            source={
              item.image?.[0]?.url
                ? {uri: item.image[0].url}
                : require('../../../assets/images/no-picture.png')
            }
            style={{height: 30, width: 30, marginRight: 5}}
          />
          <Text style={styles.colTitle}>{item.name}</Text>
        </View>
      ),
    },
    {
      header: 'Description',
      dataKey: 'description',
      width: 2,
      cellType: 'TEXT' as const,
      renderCell: (item: any) => (
        <Text style={styles.colTitleSecond}>{item.value}</Text>
      ),
    },
  ];

  const getBrandDetailsList = async () => {
    try {
      const data = await getBrandDetailsUseCase.execute({
        brands: [brandId],
        site_id: '',
        depot_codes: [135],
      });
      return data.shadeCardList[0];
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setShowLoader(true);
      const result = await getBrandDetailsList();
      if (result) setDetails(result);
      setShowLoader(false);
    };
    fetchData();
  }, []);

  const customHTMLElementModels = {
    ul: HTMLElementModel.fromCustomModel({
      tagName: 'ul',
      mixedUAStyles: {
        marginLeft: 5,
        width: '95%',
        textAlign: 'left',
      },
      contentModel: HTMLContentModel.block,
    }),
    p: HTMLElementModel.fromCustomModel({
      tagName: 'p',
      mixedUAStyles: {
        marginLeft: 0,
      },
      contentModel: HTMLContentModel.block,
    }),
  };
  const renderersProps = {
    img: {
      enableExperimentalPercentWidth: true,
    },
  };
  const customRenderers = {
    p: ({tnode}: any) => {
      const getTextContent = (node: any): string => {
        if (node.type === 'text') {
          return node.data || '';
        }
        if (node.children && node.children.length > 0) {
          return node.children
            .map((child: any) => getTextContent(child))
            .join('');
        }
        return '';
      };

      return (
        <Text
          style={{
            fontSize: 12,
            marginBottom: 15,
            lineHeight: 18,
            color: Colors.color_dark_gray,
            fontFamily: Fonts.PoppinsRegular,
            textAlign: 'justify',
            paddingRight: 10,
          }}>
          {getTextContent(tnode)}
        </Text>
      );
    },
    img: ({tnode}: any) => {
      const {src} = tnode.attributes;
      const [imageError, setImageError] = useState(false);
      return !imageError ? (
        <Image
          style={{width: '100%', height: 100}}
          source={{uri: src.startsWith('//') ? `https:${src}` : src}}
          onError={() => setImageError(true)}
        />
      ) : (
        <Image
          style={{width: '100%', height: 100}}
          source={{
            uri: 'https://bpilmobile.bergerindia.com/VIRTUAL_DOCS/SUVIDHA_API/Application/Application_Image/no_image_available.jpg',
          }}
        />
      );
    },
  };

  const processShadeList = (shadeList: BaseShadeItem[]): ProcessedShadeItem[] =>
    shadeList.map((shade, index) => ({
      ...shade,
      key: `${shade.shade_code}_${index}`,
      backgroundColor: `rgb(${shade.shade_color_r}, ${shade.shade_color_g}, ${shade.shade_color_b})`,
    }));

  const groupShadesByCard = (
    shades: ProcessedShadeItem[],
  ): ProcessedShadeItem[] => {
    const grouped = shades.reduce(
      (acc: Record<string, ProcessedShadeItem[]>, shade) => {
        if (!acc[shade.shade_card_desc]) {
          acc[shade.shade_card_desc] = [];
        }
        acc[shade.shade_card_desc].push(shade);
        return acc;
      },
      {},
    );

    return (Object.values(grouped) as ProcessedShadeItem[][]).flat();
  };

  const getAllshade = async () => {
    try {
      setShowLoader(true);
      const getShadeListData = await shadeListData.execute({
        brand_id: brandId,
        search_keyword: searchColorShade,
        shade_card_id: 0,
      });
      if (getShadeListData?.shadeList?.length > 0) {
        dispatch(setFilter({isOpen: false}));
        const processed = processShadeList(getShadeListData.shadeList);
        setColorItemShade(groupShadesByCard(processed));
        resetLoadMore();
      } else {
        setColorItemShade([]);
      }
    } catch {
      CommonToastModel('error', 'Something went wrong!', 3000);
      setColorItemShade([]);
    } finally {
      setShowLoader(false);
    }
  };

  const GetReachEnd = (ReachEnd: boolean) => {
    if (ReachEnd && hasMore) {
      setFlatListShowLoader(true);
      loadMore();
    } else {
      setFlatListShowLoader(false);
    }
  };

  const onRefresh = useCallback(() => {
    resetLoadMore();
  }, []);

  useEffect(() => {
    if (brandId && (searchColorShade === '' || searchColorShade.length >= 3)) {
      getAllshade();
    }
  }, [brandId, searchColorShade]);

  const download = (file: string, index: number) => {
    if (getPregressPercent === 0) {
      setSelectedDownloadIndex(index);
      Linking.openURL(file).catch(() => {
        CommonToastModel('error', 'Failed to open file', 5000);
      });
    } else {
      CommonToastModel('error', 'File not found', 5000);
    }
  };

  return (
    <>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle="Products Details"
        height={100}
      />
      {showLoader && !getDetails ? (
        <View style={{padding: 20}}>
          <CustomShimmerEffect
            borderRadius={8}
            height={25}
            width="100%"
            count={2}
          />
          <View style={{marginTop: 5}}>
            <CustomShimmerEffect
              borderRadius={8}
              height={200}
              width="100%"
              count={1}
            />
          </View>
          <View style={{marginTop: 5}}>
            <CustomShimmerEffect
              borderRadius={8}
              height={50}
              width="80%"
              count={5}
            />
          </View>
        </View>
      ) : (
        getDetails && (
          <ScrollView style={{backgroundColor: '#fff'}}>
            <View style={styles.container}>
              <Text style={styles.headerText}>{getDetails.brand_name}</Text>
              <Text style={styles.paraText}>{getDetails.brand_short_desc}</Text>
              <Image
                source={
                  getDetails.brand_media?.[0]?.url
                    ? {uri: getDetails.brand_media[0].url}
                    : require('../../../assets/images/no-picture.png')
                }
                style={{
                  height: 250,
                  width: '100%',
                  resizeMode: 'contain',
                  borderRadius: 8,
                  marginVertical: 20,
                }}
              />
              <Text style={styles.filterParaTitle}>Color Shades</Text>
              <CustomInputField
                placeholder="Search by Keyword.."
                label="Search Color Shade"
                value={searchColorShade}
                onChangeText={(val: any) => setsearchColorShade(val)}
                requiredStar={false}
                isFloatingLabel={false}
              />
              <View style={{height: 300}}>
                {showLoader ? (
                  <CustomShimmerEffect
                    borderRadius={8}
                    height={50}
                    width="100%"
                    count={1}
                  />
                ) : (
                  <ColorShadeCard
                    loadedColorShadeList={loadMoreData}
                    ReachEndFlag={GetReachEnd}
                    onRefresh={onRefresh}
                    showLoader={FlatListShowLoader}
                    hasMore={hasMore}
                    nestedScrollEnabled={true}
                    paddingRight={7}
                  />
                )}
              </View>

              <View style={{marginTop: 20}}>
                <Text style={styles.filterParaTitle}>Overview</Text>
                {(getDetails.b2b_brand_desc || getDetails.brand_desc) && (
                  <RenderHtml
                    contentWidth={width}
                    source={{
                      html:
                        getUserGroupCode === 'PAINTER'
                          ? getDetails.b2b_brand_desc
                          : getDetails.brand_desc,
                    }}
                    customHTMLElementModels={customHTMLElementModels}
                    renderersProps={renderersProps}
                    renderers={customRenderers}
                  />
                )}
              </View>

              <View style={{marginVertical: 20}}>
                <Text style={styles.filterParaTitle}>Specifications</Text>
                <CustomUltraTable
                  data={getDetails.brand_metafields}
                  columns={TABLE_COLUMNS}
                  fontSize={10}
                  autoAdjustRowHeight={true}
                />
              </View>
            </View>
            {getDetails?.downloadables?.length > 0 && (
              <View style={{marginBottom: 20}}>
                <View style={{flexDirection: 'row', flexWrap: 'wrap', gap: 10}}>
                  {getDetails.downloadables.map((item: any, index: number) => (
                    <View
                      key={index}
                      style={{width: '48%', paddingHorizontal: 10}}>
                      <CustomButton
                        title={item.desc}
                        onPress={() => download(item.url, index)}
                        paddingVertical={8}
                        paddingHorizontal={12}
                        fontSize={13}
                        disabled={false}
                        isAPICall={false}
                        radius={6}
                        type="Raised"
                        bgColor={Colors.primary_shades_bg_5}
                        iconName="download"
                        iconFamily="FontAwesome5"
                        iconPosition="left"
                      />
                    </View>
                  ))}
                </View>
              </View>
            )}
          </ScrollView>
        )
      )}
    </>
  );
};

export default ProductsDetails;
