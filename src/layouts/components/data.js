import { TbApps, TbBasket, TbBellRinging, TbCalendar, TbComponents, TbCreditCard, TbFolder, TbHeadset, TbLock, TbLogout2, TbMessageDots, TbSettings2, TbUserCircle, TbUserHexagon, TbUsers } from 'react-icons/tb';
import { LuCalendar, LuChartNoAxesCombined, LuCircleGauge, LuDessert, LuEarth, LuEyeOff, LuFileInput, LuFingerprint, LuFolderOpenDot, LuHandshake, LuHousePlug, LuInbox, LuKey, LuListTree, LuMapPinned, LuMessageSquareDot, LuNotebookText, LuPanelRightClose, LuPanelTop, LuPencilRuler, LuProportions, LuReceiptText, LuRss, LuShieldAlert, LuShieldBan, LuShoppingBag, LuSparkles, LuTable, LuUsers } from 'react-icons/lu';

export const userDropdownItems = [
  {
    label: 'Washing Tons Laundry Service Admin',
    isHeader: true
  },
  {
    isDivider: true
  },
  {
    label: 'Log Out',
    icon: TbLogout2,
    url: '#',
    class: 'text-danger fw-semibold'
  }
];

export const menuItems = [
  {
    key: 'Admin',
    label: 'Admin',
    isTitle: true
  },

  // ✅ Orders moved to top-level (no Dashboards)
  {
    key: 'orders-list',
    label: 'Dashboard',
    icon: LuTable,
    url: '/dashboard'
  },
  {
    key: 'order-details',
    label: 'Order Details',
    icon: LuNotebookText,
    url: '/ticket-details'
  },

  {
    key: 'Dry Clean Products',
    label: 'Dry Clean Products',
    icon: LuShoppingBag,
    children: [
      {
        key: 'products',
        label: 'Products',
        url: '/products-grid'
      },
      {
        key: 'add-product',
        label: 'Add Product',
        url: '/add-product'
      }
    ]
  },

  {
    key: 'invoice',
    label: 'Invoice',
    icon: LuReceiptText,
    children: [
      {
        key: 'invoice-list',
        label: 'Invoice',
        url: '/invoices'
      },
      {
        key: 'invoice-details',
        label: 'Single Invoice',
        url: '/invoices/1'
      },
      {
        key: 'add-invoice',
        label: 'New Invoice',
        url: '/add-invoice'
      }
    ]
  },

  {
    key: 'auth',
    label: 'Authentication',
    icon: LuFingerprint,
    children: [
      {
        key: 'sign-in',
        label: 'Sign In',
        url: '/auth-1/sign-in'
      },
      {
        key: 'reset-pass',
        label: 'Reset Password',
        url: '/auth-1/reset-password'
      },
      {
        key: 'new-pass',
        label: 'New Password',
        url: '/auth-1/new-password'
      },
      {
        key: 'success-mail',
        label: 'Success Mail',
        url: '/auth-1/success-mail'
      }
    ]
  },
//   {
//   key: 'Snow White Admin',
//   label: 'Snow White Admin',
//   isTitle: true
// },
];

// ✅ Horizontal menu (only orders, no dashboards)
export const horizontalMenuItems = [
  {
    key: 'orders-list',
    label: 'Dashboard',
    icon: LuTable,
    url: '/dashboard'
  },
  {
    key: 'order-details',
    label: 'Order Details',
    icon: LuNotebookText,
    url: '/ticket-details'
  }
];


