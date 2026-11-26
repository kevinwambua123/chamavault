

// src/data/rolePermissions.js

// All chama categories supported by ChamaVault
export const chamaCategories = [
  "savings",
  "burial",
  "welfare",
  "emergency",
  "merry-go-round",
  "loans",
];

// All available user roles
export const chamaRoles = [
  "Chairperson",
  "Treasurer",
  "Member",
];

// Permissions depend on BOTH category and role
export const rolePermissions = {
  savings: {
    Chairperson: [
      "overview",
      "members",
      "contributions",
      "savings-goals",
      "loans",
      "reports",
      "transactions",
      "settings",
    ],

    Treasurer: [
      "overview",
      "contributions",
      "payments",
      "loan-repayments",
      "reports",
      "transactions",
    ],

    Member: [
      "overview",
      "my-contributions",
      "my-savings",
      "my-loans",
      "transactions",
    ],
  },

  burial: {
    Chairperson: [
      "overview",
      "members",
      "burial-fund",
      "claims",
      "reports",
      "transactions",
      "settings",
    ],

    Treasurer: [
      "overview",
      "burial-fund",
      "contributions",
      "claims-payments",
      "reports",
      "transactions",
    ],

    Member: [
      "overview",
      "my-contributions",
      "my-claims",
      "transactions",
    ],
  },

  welfare: {
    Chairperson: [
      "overview",
      "members",
      "welfare-fund",
      "assistance-requests",
      "reports",
      "transactions",
      "settings",
    ],

    Treasurer: [
      "overview",
      "welfare-fund",
      "contributions",
      "assistance-payments",
      "reports",
      "transactions",
    ],

    Member: [
      "overview",
      "my-contributions",
      "my-assistance-requests",
      "transactions",
    ],
  },

  emergency: {
    Chairperson: [
      "overview",
      "members",
      "emergency-fund",
      "emergency-requests",
      "reports",
      "transactions",
      "settings",
    ],

    Treasurer: [
      "overview",
      "emergency-fund",
      "contributions",
      "assistance-payments",
      "reports",
      "transactions",
    ],

    Member: [
      "overview",
      "my-contributions",
      "my-emergency-requests",
      "transactions",
    ],
  },

  "merry-go-round": {
    Chairperson: [
      "overview",
      "members",
      "contributions",
      "rotation-schedule",
      "payouts",
      "reports",
      "settings",
    ],

    Treasurer: [
      "overview",
      "contributions",
      "payments",
      "payouts",
      "reports",
      "transactions",
    ],

    Member: [
      "overview",
      "my-contributions",
      "my-payout-position",
      "my-payouts",
      "transactions",
    ],
  },

  loans: {
    Chairperson: [
      "overview",
      "members",
      "loan-applications",
      "active-loans",
      "loan-approvals",
      "loan-disbursements",
      "repayments",
      "reports",
      "settings",
    ],

    Treasurer: [
      "overview",
      "loan-disbursements",
      "repayments",
      "loan-records",
      "reports",
      "transactions",
    ],

    Member: [
      "overview",
      "my-loans",
      "loan-applications",
      "my-repayments",
      "transactions",
    ],
  },
};

// 1. Get permissions for a particular category and role
export function getPermissions(category, role) {
  if (!chamaCategories.includes(category)) {
    return [];
  }

  if (!chamaRoles.includes(role)) {
    return [];
  }

  return rolePermissions[category]?.[role] || [];
}

// 2. Check whether a particular permission exists
export function hasPermission(category, role, permission) {
  return getPermissions(category, role).includes(permission);
}

// 3. Check whether the user has a valid active membership
export function canAccessDashboard(user) {
  if (!user) {
    return false;
  }

  const validCategory = chamaCategories.includes(user.category);
  const validRole = chamaRoles.includes(user.role);

  const activeMembership = user.membershipStatus === "active";

  const hasChama = 
    typeof user.chamaId === "string" &&
    user.chamaId.trim().length > 0;

  return (
    validCategory &&
    validRole &&
    activeMembership &&
    hasChama
  );
}

// 4. Check whether a user can access a particular page
export function canAccessPage(user, permission) {
  if (!canAccessDashboard(user)) {
    return false;
  }

  return hasPermission(
    user.category,
    user.role,
    permission
  );
}
