
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateFrontStore} from '@evershop/evershop/components/common';
      
import e1a1ffdde069563efc345c65aa7d21daa from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/all/SearchBox.js';
import e79a1d33aa0569888d656dbd1f6dfa484 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/productView/Attributes.js';
import eb44eb6bcf632952fc2d809710efa8ef5 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/productView/Description.js';
import edebfe368fc0bb80b0534d742609441b2 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/productView/Form.js';
import e932bbc1a971705da39c10815bf69cff3 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/productView/GeneralInfo.js';
import ef0b1b41007935800b0d5af239a09e232 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/productView/Images.js';
import eccc4fbd7e9a076e2550a1f410538c5b4 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/productView/Layout.js';
import e9e530677b006bbe84d4377106ba508f7 from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/productView/Options.js';
import ec02ec0f67ab02934c862e240eb77426c from 'file:///E:/grocery_shop_admin/grocery-admin/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/productView/Variants.js';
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
  productViewGeneralInfo: {
    e79a1d33aa0569888d656dbd1f6dfa484: {
      id: 'e79a1d33aa0569888d656dbd1f6dfa484',
      sortOrder: 25,
      component: { default: e79a1d33aa0569888d656dbd1f6dfa484 }
    }
  },
  productPageMiddleRight: {
    eb44eb6bcf632952fc2d809710efa8ef5: {
      id: 'eb44eb6bcf632952fc2d809710efa8ef5',
      sortOrder: 50,
      component: { default: eb44eb6bcf632952fc2d809710efa8ef5 }
    },
    edebfe368fc0bb80b0534d742609441b2: {
      id: 'edebfe368fc0bb80b0534d742609441b2',
      sortOrder: 45,
      component: { default: edebfe368fc0bb80b0534d742609441b2 }
    },
    e932bbc1a971705da39c10815bf69cff3: {
      id: 'e932bbc1a971705da39c10815bf69cff3',
      sortOrder: 10,
      component: { default: e932bbc1a971705da39c10815bf69cff3 }
    },
    e9e530677b006bbe84d4377106ba508f7: {
      id: 'e9e530677b006bbe84d4377106ba508f7',
      sortOrder: 30,
      component: { default: e9e530677b006bbe84d4377106ba508f7 }
    },
    ec02ec0f67ab02934c862e240eb77426c: {
      id: 'ec02ec0f67ab02934c862e240eb77426c',
      sortOrder: 35,
      component: { default: ec02ec0f67ab02934c862e240eb77426c }
    }
  },
  productPageMiddleLeft: {
    ef0b1b41007935800b0d5af239a09e232: {
      id: 'ef0b1b41007935800b0d5af239a09e232',
      sortOrder: 10,
      component: { default: ef0b1b41007935800b0d5af239a09e232 }
    }
  },
  content: {
    eccc4fbd7e9a076e2550a1f410538c5b4: {
      id: 'eccc4fbd7e9a076e2550a1f410538c5b4',
      sortOrder: 10,
      component: { default: eccc4fbd7e9a076e2550a1f410538c5b4 }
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