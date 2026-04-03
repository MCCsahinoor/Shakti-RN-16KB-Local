import React from 'react';
import {StyleSheet, ViewStyle} from 'react-native';
import {GetDashboardPntrWiseLeadDtlsData} from '../../../../../domain/entities/MasterPainter/GetDashboardPntrWiseLeadDtlsData';
import {Colors, Fonts} from '../../../../theme/theme';
import CustomUltraTable from '../../../../components/CustomUltraTable';
import {TableColumn} from '../../../DashboardDetails/GetPageConfig';

interface BusinessDetailsDataProps {
  painterWiseData: GetDashboardPntrWiseLeadDtlsData[];
}

type ExtendedTableColumn = TableColumn & {
  getCellStyle?: (rowIndex: number, data: any[]) => ViewStyle;
  renderCell?: (item: any) => React.ReactNode;
};

const BusinessDetailsData: React.FC<BusinessDetailsDataProps> = ({
  painterWiseData,
}) => {
  const TABLE_COLUMNS: ExtendedTableColumn[] = [
    {
      header: 'Business',
      dataKey: 'PntrBusiness',
      width: 2.5,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Received',
      dataKey: 'PntrReceived',
      width: 1.5,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Converted',
      dataKey: 'PntrConverted',
      width: 1.8,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Job Value',
      dataKey: 'PntrJobVal',
      width: 2,
      cellType: 'NUMBER' as const,
    },
    {
      header: 'Csat',
      dataKey: 'PntrCSAT',
      width: 1,
      cellType: 'TEXT' as const,
    },
  ];

  return (
    <>
      <CustomUltraTable
        data={painterWiseData}
        columns={TABLE_COLUMNS}
        fontSize={9}
        autoAdjustRowHeight={true}
        headerFontSize={10}
      />
    </>
  );
};

export default BusinessDetailsData;
const styles = StyleSheet.create({
  pending: {
    color: '#EC9600',
    fontSize: 10,
    fontFamily: Fonts.PoppinsSemiBold,
    textAlign: 'center',
  },
  pendingGroup: {
    backgroundColor: 'rgba(235.88, 150.10, 0, 0.22)',
    padding: 2,
    paddingHorizontal: 8,
    borderRadius: 100,
  },
  customCard: {
    backgroundColor: Colors.full_white,
  },
  dateLabel: {
    fontSize: 13,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.color_dark_gray,
    marginLeft: 5,
  },
  head: {
    backgroundColor: '#D9D9D9',
    paddingLeft: 9,
    paddingRight: 0,
  },
  wrapText: {
    flex: 1,
    flexWrap: 'wrap',
    fontSize: 10,
    paddingRight: 10,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  title: {
    color: Colors.full_white,
    fontSize: 10,
    paddingRight: 5,
    marginTop: -8,
    letterSpacing: 0.2,
    height: 50,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  colTitle: {
    color: 'black',
    fontSize: 9,
    paddingRight: 5,
    // padding: 0,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  colTotalTitle: {
    fontSize: 10,
    paddingRight: 5,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  TableHeader: {
    paddingHorizontal: 10,
    backgroundColor: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsSemiBold,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    height: 35,
  },
  tableRowStyle: {
    minHeight: 30,
    paddingHorizontal: 10,
    //borderBottomColor: '#3F7A80',
  },
  noDataEntry: {
    // No Redemption History
    color: '#494949',
    fontSize: 11,
    fontFamily: Fonts.PoppinsRegular,
    textAlign: 'center',
  },
  fixedButton: {
    backgroundColor: Colors.full_white,
    paddingHorizontal: 5,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
  },
  totalRowCell: {
    fontSize: 11,
    paddingRight: 10,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.full_white,
  },

  animatedBorder: {
    position: 'absolute',
    width: 3,
    height: 100,
    backgroundColor: '#FFF',
    opacity: 0.5,
    zIndex: 5,
    top: -10,
  },
});
