
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateFrontStore} from '@evershop/evershop/components/common';
      
import e1a1ffdde069563efc345c65aa7d21daa from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/all/SearchBox.js';
import e8b2acd020479445438eb37f2c989895f from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/catalogSearch/General.js';
import e8d1c05952952a7442be56aae13e618e9 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/catalogSearch/Pagination.js';
import ef1e67629a6047f15b894d216f30f3887 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/catalogSearch/Products.js';
import e9d2972ee0d539c8ece4f3f44f726bfa0 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/catalogSearch/SearchPage.js';
import edef84cd133bee8e5645632b69308d095 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/catalogSearch/Sorting.js';
import e590764483b80c299917344b25c734d48 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/all/MiniCart.js';
import e049b2b697a1523871b259993e4302301 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Breadcrumb.js';
import e01f7fb3d0ad3b27b28b2e421c862f241 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Footer.js';
import efe677dd36793c9d24b5c496556091209 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/HeadTags.js';
import e636cc6837585b8a0df9a61ef269f6cea from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Layout.js';
import e7fc8d5095b8b26087ad7d755e74de258 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Logo.js';
import e09000c4b6dae547e7e1a56ac053461dd from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Notification.js';
import ebc49e0b27dd4b3e6c65236e18221517a from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/customer/pages/frontStore/all/UserIcon.js';
import ebb74f7a9a714a98e430a0b0cd2544707 from 'file:///E:/grocery_shop_admin/grocery-admin/extensions/sample/dist/pages/frontStore/all/FreeShippingMessage.js';
import e2e73bea0d82a39f7e86592b622c973bc from 'file:///E:/grocery_shop_admin/grocery-admin/themes/sample/dist/pages/all/EveryWhere.js';
import collection_products from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/components/frontStore/widgets/CollectionProducts.js';
import text_block from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/components/frontStore/widgets/TextBlock.js';
import basic_menu from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/components/frontStore/widgets/BasicMenu.js';
Area.defaultProps.components = {
  'icon-wrapper': {
    e1a1ffdde069563efc345c65aa7d21daa: {
      id: 'e1a1ffdde069563efc345c65aa7d21daa',
      sortOrder: 5,
      component: { default: e1a1ffdde069563efc345c65aa7d21daa }
    },
    e590764483b80c299917344b25c734d48: {
      id: 'e590764483b80c299917344b25c734d48',
      sortOrder: 10,
      component: { default: e590764483b80c299917344b25c734d48 }
    },
    ebc49e0b27dd4b3e6c65236e18221517a: {
      id: 'ebc49e0b27dd4b3e6c65236e18221517a',
      sortOrder: 30,
      component: { default: ebc49e0b27dd4b3e6c65236e18221517a }
    }
  },
  content: {
    e8b2acd020479445438eb37f2c989895f: {
      id: 'e8b2acd020479445438eb37f2c989895f',
      sortOrder: 5,
      component: { default: e8b2acd020479445438eb37f2c989895f }
    },
    e9d2972ee0d539c8ece4f3f44f726bfa0: {
      id: 'e9d2972ee0d539c8ece4f3f44f726bfa0',
      sortOrder: 10,
      component: { default: e9d2972ee0d539c8ece4f3f44f726bfa0 }
    },
    e049b2b697a1523871b259993e4302301: {
      id: 'e049b2b697a1523871b259993e4302301',
      sortOrder: 0,
      component: { default: e049b2b697a1523871b259993e4302301 }
    },
    e2e73bea0d82a39f7e86592b622c973bc: {
      id: 'e2e73bea0d82a39f7e86592b622c973bc',
      sortOrder: 20,
      component: { default: e2e73bea0d82a39f7e86592b622c973bc }
    }
  },
  oneColumn: {
    e8d1c05952952a7442be56aae13e618e9: {
      id: 'e8d1c05952952a7442be56aae13e618e9',
      sortOrder: 30,
      component: { default: e8d1c05952952a7442be56aae13e618e9 }
    },
    ef1e67629a6047f15b894d216f30f3887: {
      id: 'ef1e67629a6047f15b894d216f30f3887',
      sortOrder: 25,
      component: { default: ef1e67629a6047f15b894d216f30f3887 }
    },
    edef84cd133bee8e5645632b69308d095: {
      id: 'edef84cd133bee8e5645632b69308d095',
      sortOrder: 15,
      component: { default: edef84cd133bee8e5645632b69308d095 }
    }
  },
  footer: {
    e01f7fb3d0ad3b27b28b2e421c862f241: {
      id: 'e01f7fb3d0ad3b27b28b2e421c862f241',
      sortOrder: 10,
      component: { default: e01f7fb3d0ad3b27b28b2e421c862f241 }
    }
  },
  head: {
    efe677dd36793c9d24b5c496556091209: {
      id: 'efe677dd36793c9d24b5c496556091209',
      sortOrder: 5,
      component: { default: efe677dd36793c9d24b5c496556091209 }
    }
  },
  body: {
    e636cc6837585b8a0df9a61ef269f6cea: {
      id: 'e636cc6837585b8a0df9a61ef269f6cea',
      sortOrder: 1,
      component: { default: e636cc6837585b8a0df9a61ef269f6cea }
    },
    e09000c4b6dae547e7e1a56ac053461dd: {
      id: 'e09000c4b6dae547e7e1a56ac053461dd',
      sortOrder: 10,
      component: { default: e09000c4b6dae547e7e1a56ac053461dd }
    },
    ebb74f7a9a714a98e430a0b0cd2544707: {
      id: 'ebb74f7a9a714a98e430a0b0cd2544707',
      sortOrder: 0,
      component: { default: ebb74f7a9a714a98e430a0b0cd2544707 }
    }
  },
  header: {
    e7fc8d5095b8b26087ad7d755e74de258: {
      id: 'e7fc8d5095b8b26087ad7d755e74de258',
      sortOrder: 10,
      component: { default: e7fc8d5095b8b26087ad7d755e74de258 }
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
        React.createElement(HydrateFrontStore, null),
        document.getElementById('app')
      );