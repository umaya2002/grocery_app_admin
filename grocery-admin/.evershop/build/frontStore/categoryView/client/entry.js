
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateFrontStore} from '@evershop/evershop/components/common';
      
import e1a1ffdde069563efc345c65aa7d21daa from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/all/SearchBox.js';
import e0540267855ddd3e202addfd977c6b9e4 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/categoryView/CategoryView.js';
import eacd0193fe6dffd8a4dd19126b54579ba from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/categoryView/Filter.js';
import e5c6b03a8d1605d55af815af29d943f4e from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/categoryView/General.js';
import ec2d4caa6537c218a35f3f18d4040b3b0 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/categoryView/Pagination.js';
import e581a9dd1cb562f6a03e062e05975d179 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/categoryView/Products.js';
import efdfca952895a3a7ec94a2e9346549044 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/categoryView/Sorting.js';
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
    e0540267855ddd3e202addfd977c6b9e4: {
      id: 'e0540267855ddd3e202addfd977c6b9e4',
      sortOrder: 10,
      component: { default: e0540267855ddd3e202addfd977c6b9e4 }
    },
    e5c6b03a8d1605d55af815af29d943f4e: {
      id: 'e5c6b03a8d1605d55af815af29d943f4e',
      sortOrder: 5,
      component: { default: e5c6b03a8d1605d55af815af29d943f4e }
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
  leftColumn: {
    eacd0193fe6dffd8a4dd19126b54579ba: {
      id: 'eacd0193fe6dffd8a4dd19126b54579ba',
      sortOrder: 1,
      component: { default: eacd0193fe6dffd8a4dd19126b54579ba }
    }
  },
  rightColumn: {
    ec2d4caa6537c218a35f3f18d4040b3b0: {
      id: 'ec2d4caa6537c218a35f3f18d4040b3b0',
      sortOrder: 30,
      component: { default: ec2d4caa6537c218a35f3f18d4040b3b0 }
    },
    e581a9dd1cb562f6a03e062e05975d179: {
      id: 'e581a9dd1cb562f6a03e062e05975d179',
      sortOrder: 25,
      component: { default: e581a9dd1cb562f6a03e062e05975d179 }
    },
    efdfca952895a3a7ec94a2e9346549044: {
      id: 'efdfca952895a3a7ec94a2e9346549044',
      sortOrder: 15,
      component: { default: efdfca952895a3a7ec94a2e9346549044 }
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