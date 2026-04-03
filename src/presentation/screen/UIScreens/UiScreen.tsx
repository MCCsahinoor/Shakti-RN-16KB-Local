import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  Text,
  Button,
  Linking,
  Alert,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {COMMON_APP_ROUTE_NAME} from '../../routes/CommonAppRoutes';
import {Colors, Fonts} from '../../theme/theme';
import CustomDatePicker from '../../components/AllInputs/CustomDatePicker';
import moment from 'moment';
import CustomTable, {TableColumn} from '../../components/CustomTable';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import CustomImageViewer from '../../components/CustomImageViewer';
import CustomButton from '../../components/AllInputs/CustomButtons';
import {getFileIcon} from '../../utils/getFileIcon';
import CustomInputField from '../../components/AllInputs/CustomInputField';
import CustomFabButton from '../../components/AllInputs/CustomFabButton';
import CustomSwitchBox from '../../components/AllInputs/CustomSwitchBox';
import CustomKeywordDropdown from '../../components/AllInputs/CustomKeywordDropdown';
import MainHeader from '../../components/Header/MainHeader';
import CustomDropdown from '../../components/AllInputs/CustomDropdown';
import CustomFilters, {IFilterItem} from '../../components/CustomFilters';
import {useDispatch} from 'react-redux';
import {useSelector} from 'react-redux';
import {AppDispatch} from '../../store';
import {RootState} from '../../store/rootReducer';
import {toggleFilter} from '../../store/reducers/filterSlice';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import CustomPageHeader from '../../components/Header/CustomPageHeader';
import CustomDateRangePicker from '../../components/AllInputs/CustomDateRangePicker';
import CustomMonthYearPicker from '../../components/AllInputs/CustomMonthYearPicker';
import LinearGradient from 'react-native-linear-gradient';
import CustomImageFilePicker from '../../components/CustomImageFilePicker';
import CustomNumberStepper from '../../components/CustomNumberStepper';
import {ScratchCard} from '../../components/ScratchCard';

const SAMPLE_TABLE_DATA = [
  {
    id: 1,
    name: 'iPhone 13 Pro',
    category: 'Electronics',
    subCategory: 'Phones',
    price: 999,
    stock: 50,
    status: 'In Stock',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S21',
    category: 'Electronics',
    subCategory: 'Phones',
    price: 899,
    stock: 0,
    status: 'Out of Stock',
  },
  {
    id: 3,
    name: 'MacBook Pro',
    category: 'Electronics',
    subCategory: 'Laptops',
    price: 1299,
    stock: 15,
    status: 'In Stock',
  },
  {
    id: 4,
    name: 'Wireless Earbuds',
    category: 'Electronics',
    subCategory: 'Accessories',
    price: 149,
    stock: 30,
    status: 'In Stock',
  },
  {
    id: 5,
    name: 'Smart Watch',
    category: 'Electronics',
    subCategory: 'Wearables',
    price: 299,
    stock: 0,
    status: 'Out of Stock',
  },
  {
    id: 6,
    name: 'Gaming Laptop',
    category: 'Electronics',
    subCategory: 'Laptops',
    price: 1499,
    stock: 8,
    status: 'Low Stock',
  },
  {
    id: 7,
    name: 'Bluetooth Speaker',
    category: 'Electronics',
    subCategory: 'Accessories',
    price: 79,
    stock: 25,
    status: 'In Stock',
  },
  {
    id: 8,
    name: 'Tablet Pro',
    category: 'Electronics',
    subCategory: 'Tablets',
    price: 799,
    stock: 12,
    status: 'In Stock',
  },
];

const TABLE_COLUMNS: TableColumn[] = [
  {
    header: 'Name',
    dataKey: 'name',
    width: 1.5,
    cellType: 'TEXT' as const,
  },
  {
    header: 'Category',
    dataKey: 'category',
    width: 1,
    cellType: 'TEXT' as const,
    colorConditions: [
      {
        fieldName: 'category',
        operator: 'EQUAL',
        compareValue: 'Electronics',
        color: Colors.primary_shades_bg,
      },
    ],
  },
  {
    header: 'Sub Category',
    dataKey: 'subCategory',
    width: 1,
    cellType: 'TEXT' as const,
  },
  {
    header: 'Price',
    dataKey: 'price',
    width: 0.8,
    cellType: 'NUMBER' as const,
    colorConditions: [
      {
        fieldName: 'price',
        operator: 'GREATER_THAN',
        compareValue: 900,
        color: Colors.RedColor,
      },
    ],
  },
  {
    header: 'Actions',
    dataKey: 'actions',
    width: 0.8,
    cellType: 'BUTTON' as const,
  },
];

interface UiScreenProps {
  navigation: any;
}

const UiScreen: React.FC<UiScreenProps> = ({navigation}) => {
  const [toDate, setToDate] = useState(moment().format('YYYY-MM-DD'));
  const [fromDate, setFromDate] = useState(moment().format('YYYY-MM-DD'));
  const [toDateVisible, setToDateVisible] = useState(false);
  const webUrl = 'https://zcs.diademtech.in/modern/';
  const [image, setImage] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showImageViewer, setShowImageViewer] = useState(false);
  const [file, setFile] = useState<{
    name: string;
    uri: string;
    type: string;
    size?: number;
    fileBase64?: string;
  } | null>(null);
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isImagePickerVisible, setIsImagePickerVisible] = useState(false);
  const handleSearch = () => {
    // Implement search logic
    console.log('Searching with:', {name, phoneNumber});
  };

  const handleReset = () => {
    setName('');
    setPhoneNumber('');
  };

  const filterItems: IFilterItem[] = [
    {
      id: 'region',
      width: 'half',
      component: (
        <CustomDropdown
          label="Region"
          dataList={[]}
          selectedValue={{
            id: 1,
            name: 'Region 1',
          }}
          setSelectedValue={() => {}}
          lovValue={'regionName'}
          placeholder={'Select Region'}
          requiredStar={true}
        />
      ),
    },
    {
      id: 'depot',
      width: 'half',
      component: (
        <CustomDropdown
          label="Depot"
          dataList={[]}
          selectedValue={{
            id: 1,
            name: 'Depot 1',
          }}
          setSelectedValue={() => {}}
          lovValue={'depotName'}
          placeholder={'Select Depot'}
          requiredStar={true}
        />
      ),
    },
    {
      id: 'Dealer Name/Code',
      width: 'full',
      component: (
        <CustomInputField
          requiredStar={false}
          isFloatingLabel={false}
          label="Dealer Name/Code"
          value={name}
          onChangeText={setName}
        />
      ),
    },
    {
      id: 'userType',
      width: 'full',
      component: (
        // <CustomSwitchBox
        //   defaultTrue={false}
        //   onPress={() => {}}
        //   boxheight={40}
        //   fontSize={13}
        //   disabled={false}
        //   options={[
        //     {title: 'Dealer', value: 'dealer'},
        //     {title: 'Customer', value: 'customer'},
        //     {title: 'Painter', value: 'painter'},
        //     {title: 'All', value: 'all'},
        //   ]}
        // />
        <></>
      ),
    },
  ];

  const actionButtons = (
    <>
      <CustomButton
        title="Reset"
        onPress={handleReset}
        paddingVertical={8}
        paddingHorizontal={16}
        fontSize={14}
        disabled={false}
        isAPICall={false}
        radius={8}
        type="Stroked"
        bgColor={Colors.primary_shades_bg_5}
        iconName="refresh"
        iconFamily="FontAwesome"
      />
      <CustomButton
        title="Search"
        onPress={handleSearch}
        paddingVertical={8}
        paddingHorizontal={16}
        fontSize={14}
        disabled={false}
        isAPICall={false}
        radius={8}
        type="Flat"
        bgColor={Colors.primary_shades_bg_5}
        useGradient={true}
        gradientColors={[
          Colors.primary_shades_bg_2,
          Colors.primary_shades_bg_5,
        ]}
        iconName="search"
        iconFamily="FontAwesome"
        iconPosition="left"
      />
    </>
  );

  const handleAction = (
    item: any,
    allData: any[],
    index: number,
    iconName?: string,
  ) => {
    if (iconName === 'edit') {
      Alert.alert(
        'Edit Item',
        `Do you want to edit ${item.name}?`,
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Edit',
            onPress: () => {
              // Add your edit logic here
              console.log('Edit item:', item);
            },
          },
        ],
        {cancelable: true},
      );
    } else if (iconName === 'trash-alt') {
      Alert.alert(
        'Delete Item',
        `Are you sure you want to delete ${item.name}?`,
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Delete',
            onPress: () => {
              // Add your delete logic here
              console.log('Delete item:', item);
            },
            style: 'destructive',
          },
        ],
        {cancelable: true},
      );
    }
  };

  const preViewData = (url: string) => {
    setPreviewUrl(url);
    setShowImageViewer(true);
  };

  const handleImageSelected = React.useCallback((img: string | null) => {
    setImage(img);
    setFile(null);
  }, []);

  const handleFileSelected = React.useCallback((f: any) => {
    setFile(f);
    setImage(null);
  }, []);

  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
    console.log('from', from, 'to', to);
  };

  useEffect(() => {
    console.log('selectedDate', selectedDate);
  }, [selectedDate]);

  const [revealedCards, setRevealedCards] = useState<Set<number>>(new Set());
  const handleScratchComplete = (cardId: number) => {
    setRevealedCards(prev => new Set([...prev, cardId]));
    Alert.alert('Congratulations!', 'You revealed the content!');
  };

  useEffect(() => {
    console.log('revealedCards', revealedCards);
  }, [revealedCards]);

  const [basicValue, setBasicValue] = useState(1);
  const [currencyValue, setCurrencyValue] = useState(1.0);
  const [quantityValue, setQuantityValue] = useState(5);
  const [customValue, setCustomValue] = useState(10);

  return (
    <>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'UI KIT'}
        height={100}
      />
      {/* <CustomFilters
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        filterItems={filterItems}
        actionButtons={actionButtons}
        title="Search Filters"
        showLocalSearch={true}
      /> */}
      <ScrollView style={styles.container}>
        <View style={styles.contentContainer}>
          <View>
            <View style={styles.uploadSection}>
              <View style={{flex: 1}}>
                <Text style={styles.sectionTitle}>File Upload</Text>
              </View>
              <TouchableOpacity
                onPress={() => setIsImagePickerVisible(true)}
                style={styles.premiumUploadButton}
                activeOpacity={0.85}
                accessibilityLabel="Upload"
                accessibilityRole="button">
                <LinearGradient
                  colors={[Colors.color_purple, Colors.primary_shades_bg]}
                  start={{x: 0, y: 0}}
                  end={{x: 1, y: 1}}
                  style={styles.premiumUploadGradient}>
                  <FontAwesome
                    name="cloud-upload"
                    size={16}
                    color={Colors.full_white}
                  />
                  <Text style={styles.premiumUploadText}>Upload</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
            {file && (
              <View style={styles.fileCard}>
                <View style={styles.fileHeader}>
                  <View style={styles.fileIconContainer}>
                    <FontAwesome
                      name={getFileIcon(file.type).name}
                      size={24}
                      color={getFileIcon(file.type).color}
                    />
                  </View>
                  <View style={styles.fileInfo}>
                    <Text style={styles.fileName} numberOfLines={2}>
                      {file.name}
                    </Text>
                    <Text style={styles.fileType}>
                      {file.type.split('/')[1]?.toUpperCase() || 'Document'}
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => setFile(null)}
                    activeOpacity={0.7}
                    accessibilityLabel="Remove file"
                    accessibilityRole="button">
                    <FontAwesome
                      name="times"
                      size={16}
                      color={Colors.RedColor}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            )}
            {image && (
              <View style={styles.imageCard}>
                <View style={styles.imageHeader}>
                  <Text style={styles.imageTitle}>Selected Image</Text>
                </View>
                <View style={styles.imageContainer}>
                  <Image
                    source={{uri: image}}
                    style={styles.image}
                    resizeMode="cover"
                  />
                  {/* Top-right: Remove icon */}
                  <TouchableOpacity
                    style={styles.cornerIconTopRight}
                    onPress={() => setImage(null)}
                    activeOpacity={0.7}
                    accessibilityLabel="Remove image"
                    accessibilityRole="button">
                    <FontAwesome
                      name="times"
                      size={16}
                      color={Colors.RedColor}
                    />
                  </TouchableOpacity>
                  {/* Bottom-left: Eye icon */}
                  <TouchableOpacity
                    style={styles.cornerIconBottomLeft}
                    onPress={() => preViewData(image)}
                    activeOpacity={0.7}
                    accessibilityLabel="Preview image"
                    accessibilityRole="button">
                    <FontAwesome
                      name="eye"
                      size={16}
                      color={Colors.primary_shades_bg}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Basic Number Stepper</Text>
            <CustomNumberStepper
              value={basicValue}
              onValueChange={setBasicValue}
              minValue={0}
              maxValue={10}
            />
            <Text style={styles.valueText}>Current value: {basicValue}</Text>
          </View>

          {/* Currency Number Stepper */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Currency Number Stepper</Text>
            <CustomNumberStepper
              value={currencyValue}
              onValueChange={setCurrencyValue}
              minValue={0.01}
              maxValue={1000}
              step={0.01}
              showCurrency={true}
              currencySymbol="$"
            />
            <Text style={styles.valueText}>
              Current value: ${currencyValue.toFixed(2)}
            </Text>
          </View>

          {/* Quantity Number Stepper */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quantity Number Stepper</Text>
            <CustomNumberStepper
              value={quantityValue}
              onValueChange={setQuantityValue}
              minValue={1}
              maxValue={50}
              step={1}
            />
            <Text style={styles.valueText}>
              Current quantity: {quantityValue}
            </Text>
          </View>

          {/* Custom Format Number Stepper */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Custom Format Number Stepper
            </Text>
            <CustomNumberStepper
              value={customValue}
              onValueChange={setCustomValue}
              minValue={0}
              maxValue={100}
              step={5}
              formatValue={value => `${value} items`}
            />
            <Text style={styles.valueText}>
              Current value: {customValue} items
            </Text>
          </View>

          {/* Disabled Number Stepper */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Disabled Number Stepper</Text>
            <CustomNumberStepper
              value={5}
              onValueChange={() => {}}
              disabled={true}
            />
            <Text style={styles.valueText}>This stepper is disabled</Text>
          </View>
          <View style={styles.dateSection}>
            <Text style={styles.sectionTitle}>Date & Time</Text>
            <CustomDateRangePicker
              label="Date Range"
              selectedFromDate={fromDate}
              selectedToDate={toDate}
              onSelectDateRange={onSelectDateRange}
              isVisible={dateRangeVisible}
              setIsVisible={setDateRangeVisible}
              required={true}
              defaultDateGap={7}
              minDate={moment().subtract(1, 'year').format('DD-MM-YYYY')}
              maxDate={moment().format('DD-MM-YYYY')}
            />
            <CustomMonthYearPicker
              value={selectedDate}
              onChange={setSelectedDate}
              minimumDate={new Date(2000, 0)}
              maximumDate={new Date(2030, 11)}
              placeholder="Select Month & Year"
            />
            <CustomDatePicker
              label="Current Date"
              selectedDate={toDate}
              onSelectDate={setToDate}
              isVisible={toDateVisible}
              setIsVisible={setToDateVisible}
              paddingHorizontal={1}
              paddingBottom={8}
              paddingTop={1}
              showLabel={true}
              required={true}
              maxDate={moment().format('DD-MM-YYYY')}
            />
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>High Threshold (70%)</Text>
            <ScratchCard
              width={300}
              height={300}
              content={
                <View style={styles.contentx}>
                  <Text style={styles.contentTitlex}>🏆 Grand Prize!</Text>
                  <Text style={styles.contentTextx}>
                    You need to scratch more!
                  </Text>
                </View>
              }
              scratchColor="#FF6B6B"
              scratchThreshold={0.7}
              pathWidth={50}
              pathHeight={50}
              onScratchComplete={() => handleScratchComplete(3)}
            />
          </View>
          <View style={styles.webviewSection}>
            <Text style={styles.sectionTitle}>External Links</Text>
            <CustomButton
              title={'Open Webpage'}
              onPress={() => navigation.navigate('WebView', {url: webUrl})}
              type={'Flat'}
              paddingVertical={8}
              paddingHorizontal={16}
              fontSize={14}
              isAPICall={false}
              disabled={false}
              bgColor={Colors.primary_shades_bg}
              fontFamily={Fonts.RobotoRegular}
              radius={8}
            />
          </View>

          <View style={styles.inputSection}>
            <Text style={styles.sectionTitle}>Form Inputs</Text>
            <View style={{marginBottom: 10}}>
              <CustomSwitchBox
                defaultTrue={false}
                onPress={() => {}}
                boxheight={40}
                fontSize={14}
                disabled={false}
                options={[
                  {title: 'Dealer', value: 'Dealer'},
                  {title: 'Alternate User', value: 'Alternate User'},
                ]}
                selectedValue={'Dealer'}
              />
            </View>
            <CustomInputField
              label={'Your Name'}
              placeholder={'Enter here'}
              requiredStar={true}
              readOnly={false}
              onChangeText={(e: any) => {
                console.log(e);
              }}
              keyboardType={'default'}
              isFloatingLabel={false}
            />
            <CustomKeywordDropdown
              label={'Search Project'}
              requiredStar={true}
              dataList={[]}
              setSelectedValue={() => {}}
              selectedValue={{
                id: 1,
                name: 'Project 1',
              }}
              onKeywordChanged={() => {}}
              lovValue={'projectName'}
              readOnly={false}
              IsKeywordSearchLoading={false}
            />
            <CustomDropdown
              label={'Select Gender'}
              dataList={[]}
              setSelectedValue={() => {}}
              selectedValue={{
                id: 1,
                name: 'Male',
              }}
              lovValue={'gender'}
              requiredStar={true}
              readOnly={false}
            />
          </View>
        </View>
        {showImageViewer && (
          <CustomImageViewer
            imagesList={[]}
            singleImage={{url: previewUrl || '', title: 'Photo'}}
            sendDataToParent={setShowImageViewer}
          />
        )}
      </ScrollView>

      <CustomImageFilePicker
        onImageSelected={handleImageSelected}
        onFileSelected={handleFileSelected}
        showCamera={true}
        showGallery={true}
        showFile={true}
        allowPdf={true}
        allowWord={true}
        allowExcel={true}
        isBottomSheetVisible={isImagePickerVisible}
        onBottomSheetClose={() => setIsImagePickerVisible(false)}
      />

      <CustomFabButton
        name="plus"
        options={[
          {
            // label: 'Add',
            icon: 'plus',
            onPress: () => {},
          },
          {
            // label: 'Details',
            icon: 'info',
            onPress: () => {},
          },
        ]}
        showOptions={showOptions}
        setShowOptions={setShowOptions}
        onPress={() => {}}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  contentContainer: {
    paddingVertical: 16,
    gap: 12,
  },
  tableContainer: {
    flex: 1,
    marginTop: 20,
    marginBottom: 30,
  },
  webview: {
    flex: 1,
  },
  imageContainer: {
    marginTop: 12,
    alignSelf: 'center',
    position: 'relative',
    width: 120,
    height: 120,
    backgroundColor: Colors.color_bg,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.color_dark_gray,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#eee',
  },
  removeIcon: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: '#fff',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    borderWidth: 1,
    borderColor: Colors.color_dark_gray,
    shadowColor: Colors.color_dark_gray,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  viewIcon: {
    position: 'absolute',
    bottom: 6,
    left: 6,
    backgroundColor: '#fff',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    borderWidth: 1,
    borderColor: Colors.color_dark_gray,
    shadowColor: Colors.color_dark_gray,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  fileInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.color_bg,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 12,
    marginBottom: 4,
    alignSelf: 'center',
    minWidth: 120,
    maxWidth: 240,
    shadowColor: Colors.color_dark_gray,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  fileNameText: {
    flex: 1,
    marginLeft: 8,
    marginRight: 8,
    color: Colors.primary_shades_bg_4,
    fontSize: 14,
    fontWeight: '500',
  },
  fileRemoveIcon: {
    marginLeft: 4,
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.color_dark_gray,
  },
  uploadSection: {
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.color_black,
    marginBottom: 4,
    fontFamily: 'Roboto-Bold',
  },
  sectionSubtitle: {
    fontSize: 13,
    color: Colors.color_dark_gray,
    marginBottom: 12,
    fontFamily: 'Roboto-Regular',
  },
  uploadIconTopRight: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#fff',
    borderRadius: 18,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: 4,
    zIndex: 10,
  },
  uploadText: {
    marginLeft: 6,
    fontSize: 15,
    fontWeight: '600',
    color: Colors.primary_shades_bg,
    fontFamily: 'Roboto-Medium',
  },
  fileCard: {
    backgroundColor: Colors.full_white,
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    shadowColor: Colors.color_dark_gray,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  fileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fileIconContainer: {
    backgroundColor: Colors.color_bg,
    borderRadius: 8,
    padding: 6,
  },
  fileInfo: {
    flex: 1,
    marginLeft: 10,
  },
  fileName: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.color_black,
  },
  fileType: {
    fontSize: 11,
    color: Colors.color_dark_gray,
  },
  removeButton: {
    padding: 3,
    borderRadius: 8,
    backgroundColor: Colors.color_bg,
  },
  imageCard: {
    backgroundColor: Colors.full_white,
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    shadowColor: Colors.color_dark_gray,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  imageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  imageTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.color_black,
  },
  buttonSection: {
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputSection: {
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 22,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
  dateSection: {
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
  webviewSection: {
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
  premiumRemoveIcon: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 18,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.RedColor,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: 4,
  },

  stepperContainer: {
    marginVertical: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.dark_black,
    textAlign: 'center',
    marginBottom: 24,
  },
  section: {
    marginBottom: 32,
    padding: 16,
    backgroundColor: Colors.full_whiteLTwo,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.color_light_gray,
  },
  valueText: {
    fontSize: 14,
    color: Colors.color_dark_gray,
    marginTop: 8,
    textAlign: 'center',
  },
  premiumViewIcon: {
    position: 'absolute',
    bottom: 6,
    left: 6,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 18,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: 4,
  },
  cornerIconTopLeft: {
    position: 'absolute',
    top: 4,
    left: 4,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 14,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  },
  cornerIconTopRight: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 14,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.RedColor,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  },
  cornerIconBottomLeft: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 14,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  },
  cornerIconBottomRight: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 14,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  },
  premiumUploadButton: {
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#667eea',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.13,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 10,
  },
  premiumUploadGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 12,
    minHeight: 28,
    borderRadius: 18,
  },
  premiumUploadText: {
    marginLeft: 5,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.full_white,
    fontFamily: 'Roboto-Medium',
    letterSpacing: 0.2,
  },

  contentx: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  contentTitlex: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  contentTextx: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});

export default UiScreen;
