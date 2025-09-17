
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
import e8139cfad1a0f52cca4b96083dd5e5810 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/cmsPageEdit/PageEditForm.js';
import edb4881bc28d0dfe568fbc89d3f7e9720 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/cmsPageEdit+cmsPageNew/FormContent.js';
import e4544865b1498c76703e6dbf68fca33a7 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/cmsPageEdit+cmsPageNew/General.js';
import e60664946fe0be25730a3e73e0f4be57e from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/cmsPageEdit+cmsPageNew/PageHeading.js';
import e0331a63ad278c93d3b109e69fc2f324b from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/cmsPageEdit+cmsPageNew/Seo.js';
import e244938fe6275508f2a8d81b2f390b707 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/cmsPageEdit+cmsPageNew/Status.js';
import e228ebf5238d94181511ea0051c9828d0 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/customer/pages/admin/all/CustomerMenuGroup.js';
import ebc1ae9e68d87fcbb9aa0b5965a20878d from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/all/OmsMenuGroup.js';
import eeca6e857bfa6029251bf5acd5ea4413c from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/CouponMenuGroup.js';
import e27dc57b4a9dc3dfcbe06336e4bf07c1d from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/NewCouponQuickLink.js';
import eb1755f4943906126ffb562fde177d763 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/PaymentSettingMenu.js';
import e263494fdff136fa1b953d37e452f86ec from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/SettingMenuGroup.js';
import e72177d874c38d26e44cb15352861e718 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/StoreSettingMenu.js';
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
  content: {
    e8139cfad1a0f52cca4b96083dd5e5810: {
      id: 'e8139cfad1a0f52cca4b96083dd5e5810',
      sortOrder: 10,
      component: { default: e8139cfad1a0f52cca4b96083dd5e5810 }
    },
    e60664946fe0be25730a3e73e0f4be57e: {
      id: 'e60664946fe0be25730a3e73e0f4be57e',
      sortOrder: 5,
      component: { default: e60664946fe0be25730a3e73e0f4be57e }
    },
    e64d5f55e1458c5d164144208cc0ae5a0: {
      id: 'e64d5f55e1458c5d164144208cc0ae5a0',
      sortOrder: 0,
      component: { default: e64d5f55e1458c5d164144208cc0ae5a0 }
    }
  },
  cmsPageForm: {
    edb4881bc28d0dfe568fbc89d3f7e9720: {
      id: 'edb4881bc28d0dfe568fbc89d3f7e9720',
      sortOrder: 10,
      component: { default: edb4881bc28d0dfe568fbc89d3f7e9720 }
    }
  },
  wideScreen: {
    e4544865b1498c76703e6dbf68fca33a7: {
      id: 'e4544865b1498c76703e6dbf68fca33a7',
      sortOrder: 10,
      component: { default: e4544865b1498c76703e6dbf68fca33a7 }
    },
    e0331a63ad278c93d3b109e69fc2f324b: {
      id: 'e0331a63ad278c93d3b109e69fc2f324b',
      sortOrder: 30,
      component: { default: e0331a63ad278c93d3b109e69fc2f324b }
    }
  },
  pageEditGeneral: {
    e244938fe6275508f2a8d81b2f390b707: {
      id: 'e244938fe6275508f2a8d81b2f390b707',
      sortOrder: 15,
      component: { default: e244938fe6275508f2a8d81b2f390b707 }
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