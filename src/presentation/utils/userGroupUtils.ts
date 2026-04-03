const RETAILER_GROUP_CODES = ['ALT_F_RTLR_58', 'RTLR_58', 'ALT_L_RTLR_58'];

export const isRetailerUserGroup = (userGroupCode?: string | null): boolean => {
  if (!userGroupCode) {
    return false;
  }

  return RETAILER_GROUP_CODES.includes(userGroupCode);
};
