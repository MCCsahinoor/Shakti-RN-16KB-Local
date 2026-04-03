import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import {Colors, Fonts} from '../../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {DealerGrossReconStatementItem} from '../../../../../domain/entities/ReconciliationSuite/DealerGrossReconStatementDataResponse.entities';

interface GrossMarginReconciliationTableProps {
  reconciliationData: DealerGrossReconStatementItem;
}

const GrossMarginReconciliationTable: React.FC<
  GrossMarginReconciliationTableProps
> = ({reconciliationData}) => {
  const renderTableRow = (
    label: string,
    value: string,
    isSubtotal: boolean = false,
    isSectionTitle: boolean = false,
  ) => (
    <View
      style={[
        styles.tableRow,
        isSectionTitle && styles.sectionTitleRow,
        isSubtotal && styles.subtotalRow,
      ]}>
      <View style={styles.labelContainer}>
        <Text
          style={[
            styles.tableCell,
            styles.labelCell,
            isSectionTitle && styles.sectionTitleText,
            isSubtotal && styles.subtotalText,
          ]}>
          {label}
        </Text>
      </View>
      <View style={styles.valueContainer}>
        <Text
          style={[
            styles.tableCell,
            styles.valueCell,
            isSectionTitle && styles.sectionTitleText,
            isSubtotal && styles.subtotalText,
          ]}>
          {value}
        </Text>
      </View>
    </View>
  );

  const renderGrossTable = () => (
    <View style={styles.tableContainer}>
      <LinearGradient
        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
        style={styles.tableHeader}>
        <View style={styles.tableHeaderIconContainer}>
          <View style={styles.tableHeaderIcon}>
            <Icon
              name="account-balance-wallet"
              size={14}
              color={Colors.full_white}
            />
          </View>
          <Text style={styles.tableTitle}>Gross Details</Text>
        </View>
      </LinearGradient>
      <View style={styles.tableContent}>
        {renderTableRow(
          'Gross Invoice Value (at DPL)',
          `Rs. ${reconciliationData?.gross_invoice_value_1 || '0.00'}`,
        )}
        {renderTableRow(
          'Gross Credit Note Value',
          `Rs. ${reconciliationData?.gross_credit_note_value || '0.00'}`,
        )}
        {renderTableRow(
          'Gross % CN Issued (on DPL)',
          `${reconciliationData?.gross_per_cn_issued_1 || '0.00'}%`,
        )}
      </View>
    </View>
  );

  const renderOnBillTable = () => (
    <View style={styles.tableContainer}>
      <LinearGradient
        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
        style={styles.tableHeader}>
        <View style={styles.tableHeaderIconContainer}>
          <View style={styles.tableHeaderIcon}>
            <Icon name="receipt" size={14} color={Colors.full_white} />
          </View>
          <Text style={styles.tableTitle}>(A) On Bill</Text>
        </View>
      </LinearGradient>
      <View style={styles.tableContent}>
        {renderTableRow(
          'Special Discount',
          `Rs. ${reconciliationData?.on_bill_distributor_discount || '0.00'}`,
        )}
        {renderTableRow(
          'On Bill Rebate',
          `Rs. ${reconciliationData?.on_bill_rebate || '0.00'}`,
        )}
        {renderTableRow(
          'PD',
          `Rs. ${reconciliationData?.on_bill_pd || '0.00'}`,
        )}
        {renderTableRow(
          'On Bill FOC',
          `Rs. ${reconciliationData?.on_bill_foc || '0.00'}`,
        )}
        {renderTableRow(
          'PCA',
          `Rs. ${reconciliationData?.on_bill_pca || '0.00'}`,
        )}
        {renderTableRow(
          'Sub Total',
          `Rs. ${reconciliationData?.on_bill_sub_total || '0.00'}`,
          true,
        )}
      </View>
    </View>
  );

  const renderAfterBillingTable = () => (
    <View style={styles.tableContainer}>
      <LinearGradient
        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
        style={styles.tableHeader}>
        <View style={styles.tableHeaderIconContainer}>
          <View style={styles.tableHeaderIcon}>
            <Icon name="analytics" size={14} color={Colors.full_white} />
          </View>
          <Text style={styles.tableTitle}>(B) After Billing</Text>
        </View>
      </LinearGradient>
      <View style={styles.tableContent}>
        {renderTableRow(
          'CN 40',
          `Rs. ${reconciliationData?.after_billing_cn_40 || '0.00'}`,
        )}
        {renderTableRow(
          'CN 42',
          `Rs. ${reconciliationData?.after_billing_cn_42 || '0.00'}`,
        )}
        {renderTableRow(
          'CN 52',
          `Rs. ${reconciliationData?.after_billing_cn_52 || '0.00'}`,
        )}
        {renderTableRow(
          'CN 59',
          `Rs. ${reconciliationData?.after_billing_cn_59 || '0.00'}`,
        )}
        {renderTableRow(
          'HO Schemes',
          `Rs. ${reconciliationData?.after_billing_ho_schemes || '0.00'}`,
        )}
        {renderTableRow(
          'Loyalty CN',
          `Rs. ${reconciliationData?.after_billing_loyalty_cn || '0.00'}`,
        )}
        {renderTableRow(
          'CN1A',
          `Rs. ${reconciliationData?.after_billing_cn1a || '0.00'}`,
        )}
        {renderTableRow(
          'Gift CN (194R)',
          `Rs. ${reconciliationData?.after_billing_gift_cn_194r || '0.00'}`,
        )}
        {renderTableRow(
          'FOC Order',
          `Rs. ${reconciliationData?.after_billing_foc_order || '0.00'}`,
        )}
        {renderTableRow(
          'GC Value',
          `Rs. ${reconciliationData?.after_billing_gc_value || '0.00'}`,
        )}
        {renderTableRow(
          'Sub Total',
          `Rs. ${reconciliationData?.after_billing_sub_total || '0.00'}`,
          true,
        )}
      </View>
    </View>
  );

  const renderExpenseTable = () => (
    <View style={styles.tableContainer}>
      <LinearGradient
        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
        style={styles.tableHeader}>
        <View style={styles.tableHeaderIconContainer}>
          <View style={styles.tableHeaderIcon}>
            <Icon name="payments" size={14} color={Colors.full_white} />
          </View>
          <Text style={styles.tableTitle}>Expense (A+B)</Text>
        </View>
      </LinearGradient>
      <View style={styles.tableContent}>
        {renderTableRow(
          'Grand Total',
          `Rs. ${reconciliationData?.expense_grand_total || '0.00'}`,
          true,
        )}
        {renderTableRow(
          'As % of DPL',
          `${reconciliationData?.expense_as_per_of_dpl || '0.00'}%`,
        )}
        {renderTableRow(
          'As % of VBT',
          `${reconciliationData?.expense_as_per_of_vbt || '0.00'}%`,
        )}
      </View>
    </View>
  );

  const renderSecondarySupportTable = () => (
    <View style={styles.tableContainer}>
      <LinearGradient
        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
        style={styles.tableHeader}>
        <View style={styles.tableHeaderIconContainer}>
          <View style={styles.tableHeaderIcon}>
            <Icon name="palette" size={14} color={Colors.full_white} />
          </View>
          <Text style={styles.tableTitle}>(C) Secondary Support</Text>
        </View>
      </LinearGradient>
      <View style={styles.tableContent}>
        {renderTableRow(
          'CN21',
          `Rs. ${reconciliationData?.on_painters_cn21 || '0.00'}`,
        )}
        {renderTableRow(
          'Painter DBT (Token)',
          `Rs. ${reconciliationData?.on_painters_painter_dbt_token || '0.00'}`,
        )}
        {renderTableRow(
          'Painter DBT (Sell Out)',
          `Rs. ${
            reconciliationData?.on_painters_painter_dbt_sell_out || '0.00'
          }`,
        )}
        {renderTableRow(
          'Painter/ Shop Meet',
          `Rs. ${reconciliationData?.on_painters_painter_shop_meet || '0.00'}`,
        )}
        {renderTableRow(
          'iTrain',
          `Rs. ${reconciliationData?.on_painters_painter_itrain || '0.00'}`,
        )}
        {reconciliationData?.on_painters_wholesaler &&
        reconciliationData.on_painters_wholesaler > 0
          ? renderTableRow(
              'Wholesaler/Sub-dealer',
              `Rs. ${reconciliationData.on_painters_wholesaler}`,
            )
          : null}
        {renderTableRow(
          'Sub Total',
          `Rs. ${reconciliationData?.on_painters_sub_total || '0.00'}`,
          true,
        )}
      </View>
    </View>
  );

  const renderSecondaryExpenseTable = () => (
    <View style={styles.tableContainer}>
      <LinearGradient
        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
        style={styles.tableHeader}>
        <View style={styles.tableHeaderIconContainer}>
          <View style={styles.tableHeaderIcon}>
            <Icon name="trending-up" size={14} color={Colors.full_white} />
          </View>
          <Text style={styles.tableTitle}>Secondary Expense (C)</Text>
        </View>
      </LinearGradient>
      <View style={styles.tableContent}>
        {renderTableRow(
          'Grand Total',
          `Rs. ${reconciliationData?.secondary_expense_grand_total || '0.00'}`,
          true,
        )}
        {renderTableRow(
          'As % of DPL',
          `${reconciliationData?.secondary_expense_as_per_of_dpl || '0.00'}%`,
        )}
        {renderTableRow(
          'As % of VBT',
          `${reconciliationData?.secondary_expense_as_per_of_vbt || '0.00'}%`,
        )}
      </View>
    </View>
  );

  return (
    <>
      {renderGrossTable()}
      {renderOnBillTable()}
      {renderAfterBillingTable()}
      {renderExpenseTable()}
      {renderSecondarySupportTable()}
      {renderSecondaryExpenseTable()}
    </>
  );
};

const styles = StyleSheet.create({
  tableContainer: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    marginBottom: 8,
    elevation: 3,
    shadowColor: Colors.dark_black,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  tableHeader: {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  tableHeaderIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.full_white + '20',
  },
  tableHeaderIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.full_white + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  tableTitle: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.full_white,
    flex: 1,
    lineHeight: 16,
  },
  tableContent: {
    paddingHorizontal: 0,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.04)',
    minHeight: 40,
  },
  sectionTitleRow: {
    backgroundColor: 'rgba(59, 130, 246, 0.04)',
  },
  subtotalRow: {
    backgroundColor: Colors.GreenColor,
    borderRadius: 8,
    borderBottomWidth: 0,
    marginHorizontal: 0,
  },
  labelContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  valueContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  tableCell: {
    fontSize: 12,
    lineHeight: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  labelCell: {
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsRegular,
  },
  valueCell: {
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    textAlign: 'right',
  },
  sectionTitleText: {
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary_shades_bg_5,
    lineHeight: 18,
  },
  subtotalText: {
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.full_white,
  },
});

export default GrossMarginReconciliationTable;
