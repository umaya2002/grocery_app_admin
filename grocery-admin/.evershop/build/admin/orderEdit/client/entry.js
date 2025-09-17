
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateAdmin} from '@evershop/evershop/components/common';
      
import e6eabf575dcebde6caab7dd523421ae61 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/auth/pages/admin/all/AdminUser.js';
import e52b44789eeb87bdb2ea0da8c5ceb6aa8 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/all/CatalogMenuGroup.js';
import eb0f79bdcfe57f5b7a048e997be461bd5 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/all/NewProductQuickLink.js';
import e10ecd1235ddd7b02bbafb2e1dd15845c from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/checkout/pages/admin/all/ShippingSettingMenu.js';
import e50c360be9521e0c5ce1e0ddd437d703d from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/CmsMenuGroup.js';
import e5dbbb997921daa8aae5408d082182c07 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/CopyRight.js';
import e3e905621f51174fb6557fba1fc6d3c7f from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Layout.js';
import e45dd0e8a07998177b897f0dfad99e4b8 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Logo.js';
import e54ec6670c1cc9267efc1a551e8293676 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Meta.js';
import ed269c8674679da20fecceaf7ad0a9522 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Navigation.js';
import e18bb79c45de285add2e4f70020655fb8 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Notification.js';
import e22b80dffffae2759b89be6a7bbc34b96 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/QuickLinks.js';
import ea78256d61b8b481bf24d568272c7aa5f from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/SearchBox.js';
import ec8afae13b373080f7750ff45a6b2589e from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Version.js';
import e8b843a69f89be9d4521ec3d0041c1150 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cod/pages/admin/orderEdit/CaptureButton.js';
import e228ebf5238d94181511ea0051c9828d0 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/customer/pages/admin/all/CustomerMenuGroup.js';
import ebc1ae9e68d87fcbb9aa0b5965a20878d from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/all/OmsMenuGroup.js';
import e695b8f66200ea6d105fd6e095eb90039 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Activities.js';
import e40d3426d930101745ad350e0bd2fc8c1 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/AddTrackingButton.js';
import e597b014c153b34e230aaaa2afe3eaab7 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/CancelButton.js';
import e5a3836495eeb54095dbef6e831cdf82e from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Customer.js';
import ea3de2fbd188f8bfcf761183e25c2da02 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/CustomerNotes.js';
import ee85eda7591a93da9fda672bc36c455c9 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Items.js';
import e56237228bfeed94778787593cac0c5f7 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Layout.js';
import e466b317f8ed124c8d85ea7c8cedda4f2 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/MarkDeliveredButton.js';
import edaf4bdd36ffad1ea9ea897e93494ebae from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/PageHeading.js';
import ede31350e0d19c2ea16936a7961d47374 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Payment.js';
import e8c2c0e2ee3e57da532edaaa9ef623bd1 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/ShipButton.js';
import ef2860457b93443eba7c73f8f62873cf9 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Status.js';
import e4381a900840702033a742a0ddaf836de from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/TrackingButton.js';
import ef0bb841442327767ac0f5ca2297aa444 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/paypal/pages/admin/orderEdit/PaypalCaptureButton.js';
import eb312ad14deefbb249ea818961f77bcb6 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/stripe/pages/admin/orderEdit/StripeRefundButton.js';
import eeca6e857bfa6029251bf5acd5ea4413c from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/CouponMenuGroup.js';
import e27dc57b4a9dc3dfcbe06336e4bf07c1d from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/NewCouponQuickLink.js';
import eb1755f4943906126ffb562fde177d763 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/PaymentSettingMenu.js';
import e263494fdff136fa1b953d37e452f86ec from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/SettingMenuGroup.js';
import e72177d874c38d26e44cb15352861e718 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/StoreSettingMenu.js';
import e514cd3c70173969542b4814dcb5448eb from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/stripe/pages/admin/orderEdit/StripeCaptureButton.js';
import e7c5f489018b7a2769449f8f6cc2f7128 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/tax/pages/admin/all/TaxSettingMenu.js';
import e64d5f55e1458c5d164144208cc0ae5a0 from 'file:///E:/grocery_shop_admin/grocery-admin/extensions/sample/dist/pages/admin/all/Hello.js';
import collection_products from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/components/admin/widgets/CollectionProductsSetting.js';
import text_block from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/components/admin/widgets/TextBlockSetting.js';
import basic_menu from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/components/admin/widgets/BasicMenuSetting.js';
Area.defaultProps.components = {
  header: {
    e6eabf575dcebde6caab7dd523421ae61: {
      id: 'e6eabf575dcebde6caab7dd523421ae61',
      sortOrder: 50,
      component: { default: e6eabf575dcebde6caab7dd523421ae61 }
    },
    e45dd0e8a07998177b897f0dfad99e4b8: {
      id: 'e45dd0e8a07998177b897f0dfad99e4b8',
      sortOrder: 10,
      component: { default: e45dd0e8a07998177b897f0dfad99e4b8 }
    },
    ea78256d61b8b481bf24d568272c7aa5f: {
      id: 'ea78256d61b8b481bf24d568272c7aa5f',
      sortOrder: 20,
      component: { default: ea78256d61b8b481bf24d568272c7aa5f }
    }
  },
  adminMenu: {
    e52b44789eeb87bdb2ea0da8c5ceb6aa8: {
      id: 'e52b44789eeb87bdb2ea0da8c5ceb6aa8',
      sortOrder: 20,
      component: { default: e52b44789eeb87bdb2ea0da8c5ceb6aa8 }
    },
    e50c360be9521e0c5ce1e0ddd437d703d: {
      id: 'e50c360be9521e0c5ce1e0ddd437d703d',
      sortOrder: 60,
      component: { default: e50c360be9521e0c5ce1e0ddd437d703d }
    },
    e22b80dffffae2759b89be6a7bbc34b96: {
      id: 'e22b80dffffae2759b89be6a7bbc34b96',
      sortOrder: 10,
      component: { default: e22b80dffffae2759b89be6a7bbc34b96 }
    },
    e228ebf5238d94181511ea0051c9828d0: {
      id: 'e228ebf5238d94181511ea0051c9828d0',
      sortOrder: 40,
      component: { default: e228ebf5238d94181511ea0051c9828d0 }
    },
    ebc1ae9e68d87fcbb9aa0b5965a20878d: {
      id: 'ebc1ae9e68d87fcbb9aa0b5965a20878d',
      sortOrder: 30,
      component: { default: ebc1ae9e68d87fcbb9aa0b5965a20878d }
    },
    eeca6e857bfa6029251bf5acd5ea4413c: {
      id: 'eeca6e857bfa6029251bf5acd5ea4413c',
      sortOrder: 50,
      component: { default: eeca6e857bfa6029251bf5acd5ea4413c }
    },
    e263494fdff136fa1b953d37e452f86ec: {
      id: 'e263494fdff136fa1b953d37e452f86ec',
      sortOrder: 500,
      component: { default: e263494fdff136fa1b953d37e452f86ec }
    }
  },
  quickLinks: {
    eb0f79bdcfe57f5b7a048e997be461bd5: {
      id: 'eb0f79bdcfe57f5b7a048e997be461bd5',
      sortOrder: 20,
      component: { default: eb0f79bdcfe57f5b7a048e997be461bd5 }
    },
    e27dc57b4a9dc3dfcbe06336e4bf07c1d: {
      id: 'e27dc57b4a9dc3dfcbe06336e4bf07c1d',
      sortOrder: 30,
      component: { default: e27dc57b4a9dc3dfcbe06336e4bf07c1d }
    }
  },
  settingPageMenu: {
    e10ecd1235ddd7b02bbafb2e1dd15845c: {
      id: 'e10ecd1235ddd7b02bbafb2e1dd15845c',
      sortOrder: 15,
      component: { default: e10ecd1235ddd7b02bbafb2e1dd15845c }
    },
    eb1755f4943906126ffb562fde177d763: {
      id: 'eb1755f4943906126ffb562fde177d763',
      sortOrder: 10,
      component: { default: eb1755f4943906126ffb562fde177d763 }
    },
    e72177d874c38d26e44cb15352861e718: {
      id: 'e72177d874c38d26e44cb15352861e718',
      sortOrder: 5,
      component: { default: e72177d874c38d26e44cb15352861e718 }
    },
    e7c5f489018b7a2769449f8f6cc2f7128: {
      id: 'e7c5f489018b7a2769449f8f6cc2f7128',
      sortOrder: 20,
      component: { default: e7c5f489018b7a2769449f8f6cc2f7128 }
    }
  },
  footerLeft: {
    e5dbbb997921daa8aae5408d082182c07: {
      id: 'e5dbbb997921daa8aae5408d082182c07',
      sortOrder: 10,
      component: { default: e5dbbb997921daa8aae5408d082182c07 }
    },
    ec8afae13b373080f7750ff45a6b2589e: {
      id: 'ec8afae13b373080f7750ff45a6b2589e',
      sortOrder: 20,
      component: { default: ec8afae13b373080f7750ff45a6b2589e }
    }
  },
  body: {
    e3e905621f51174fb6557fba1fc6d3c7f: {
      id: 'e3e905621f51174fb6557fba1fc6d3c7f',
      sortOrder: 10,
      component: { default: e3e905621f51174fb6557fba1fc6d3c7f }
    },
    e18bb79c45de285add2e4f70020655fb8: {
      id: 'e18bb79c45de285add2e4f70020655fb8',
      sortOrder: 10,
      component: { default: e18bb79c45de285add2e4f70020655fb8 }
    }
  },
  head: {
    e54ec6670c1cc9267efc1a551e8293676: {
      id: 'e54ec6670c1cc9267efc1a551e8293676',
      sortOrder: 5,
      component: { default: e54ec6670c1cc9267efc1a551e8293676 }
    }
  },
  adminNavigation: {
    ed269c8674679da20fecceaf7ad0a9522: {
      id: 'ed269c8674679da20fecceaf7ad0a9522',
      sortOrder: 10,
      component: { default: ed269c8674679da20fecceaf7ad0a9522 }
    }
  },
  orderPaymentActions: {
    e8b843a69f89be9d4521ec3d0041c1150: {
      id: 'e8b843a69f89be9d4521ec3d0041c1150',
      sortOrder: 10,
      component: { default: e8b843a69f89be9d4521ec3d0041c1150 }
    },
    ef0bb841442327767ac0f5ca2297aa444: {
      id: 'ef0bb841442327767ac0f5ca2297aa444',
      sortOrder: 10,
      component: { default: ef0bb841442327767ac0f5ca2297aa444 }
    },
    eb312ad14deefbb249ea818961f77bcb6: {
      id: 'eb312ad14deefbb249ea818961f77bcb6',
      sortOrder: 10,
      component: { default: eb312ad14deefbb249ea818961f77bcb6 }
    },
    e514cd3c70173969542b4814dcb5448eb: {
      id: 'e514cd3c70173969542b4814dcb5448eb',
      sortOrder: 10,
      component: { default: e514cd3c70173969542b4814dcb5448eb }
    }
  },
  leftSide: {
    e695b8f66200ea6d105fd6e095eb90039: {
      id: 'e695b8f66200ea6d105fd6e095eb90039',
      sortOrder: 30,
      component: { default: e695b8f66200ea6d105fd6e095eb90039 }
    },
    ee85eda7591a93da9fda672bc36c455c9: {
      id: 'ee85eda7591a93da9fda672bc36c455c9',
      sortOrder: 10,
      component: { default: ee85eda7591a93da9fda672bc36c455c9 }
    },
    ede31350e0d19c2ea16936a7961d47374: {
      id: 'ede31350e0d19c2ea16936a7961d47374',
      sortOrder: 20,
      component: { default: ede31350e0d19c2ea16936a7961d47374 }
    }
  },
  order_actions: {
    e40d3426d930101745ad350e0bd2fc8c1: {
      id: 'e40d3426d930101745ad350e0bd2fc8c1',
      sortOrder: 5,
      component: { default: e40d3426d930101745ad350e0bd2fc8c1 }
    },
    e466b317f8ed124c8d85ea7c8cedda4f2: {
      id: 'e466b317f8ed124c8d85ea7c8cedda4f2',
      sortOrder: 10,
      component: { default: e466b317f8ed124c8d85ea7c8cedda4f2 }
    },
    e8c2c0e2ee3e57da532edaaa9ef623bd1: {
      id: 'e8c2c0e2ee3e57da532edaaa9ef623bd1',
      sortOrder: 10,
      component: { default: e8c2c0e2ee3e57da532edaaa9ef623bd1 }
    },
    e4381a900840702033a742a0ddaf836de: {
      id: 'e4381a900840702033a742a0ddaf836de',
      sortOrder: 15,
      component: { default: e4381a900840702033a742a0ddaf836de }
    }
  },
  pageHeadingRight: {
    e597b014c153b34e230aaaa2afe3eaab7: {
      id: 'e597b014c153b34e230aaaa2afe3eaab7',
      sortOrder: 35,
      component: { default: e597b014c153b34e230aaaa2afe3eaab7 }
    }
  },
  rightSide: {
    e5a3836495eeb54095dbef6e831cdf82e: {
      id: 'e5a3836495eeb54095dbef6e831cdf82e',
      sortOrder: 15,
      component: { default: e5a3836495eeb54095dbef6e831cdf82e }
    },
    ea3de2fbd188f8bfcf761183e25c2da02: {
      id: 'ea3de2fbd188f8bfcf761183e25c2da02',
      sortOrder: 10,
      component: { default: ea3de2fbd188f8bfcf761183e25c2da02 }
    }
  },
  content: {
    e56237228bfeed94778787593cac0c5f7: {
      id: 'e56237228bfeed94778787593cac0c5f7',
      sortOrder: 10,
      component: { default: e56237228bfeed94778787593cac0c5f7 }
    },
    edaf4bdd36ffad1ea9ea897e93494ebae: {
      id: 'edaf4bdd36ffad1ea9ea897e93494ebae',
      sortOrder: 5,
      component: { default: edaf4bdd36ffad1ea9ea897e93494ebae }
    },
    e64d5f55e1458c5d164144208cc0ae5a0: {
      id: 'e64d5f55e1458c5d164144208cc0ae5a0',
      sortOrder: 0,
      component: { default: e64d5f55e1458c5d164144208cc0ae5a0 }
    }
  },
  pageHeadingLeft: {
    ef2860457b93443eba7c73f8f62873cf9: {
      id: 'ef2860457b93443eba7c73f8f62873cf9',
      sortOrder: 200,
      component: { default: ef2860457b93443eba7c73f8f62873cf9 }
    }
  },
  '*': {
    collection_products: {
      id: 'collection_products',
      sortOrder: 0,
      component: { default: collection_products }
    },
    text_block: {
      id: 'text_block',
      sortOrder: 0,
      component: { default: text_block }
    },
    basic_menu: {
      id: 'basic_menu',
      sortOrder: 0,
      component: { default: basic_menu }
    }
  }
} 
ReactDOM.hydrate(
        React.createElement(HydrateAdmin, null),
        document.getElementById('app')
      );