import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Sidebar per product. Entering a product renders only that product's own
 * sidebar; other products' sections are NOT shown on the left.
 *
 * - EMH-2  -> emh2Sidebar   (EMH-2S reserved, docs not added yet)
 * - EMS-1-P -> ems1pSidebar
 * - EMS-1-C -> ems1cSidebar (EMS-1-L reserved, docs not added yet)
 * - API    -> apiSidebar
 */
const sidebars: SidebarsConfig = {
  // ===================== EMH-2 =====================
  emh2Sidebar: [
    'EMH-2/safety',
    'EMH-2/introduction',
    'EMH-2/quick-start',
    {
      type: 'category',
      label: 'Web Interface',
      collapsed: false,
      items: [
        'EMH-2/device',
        'EMH-2/strategy',
        'EMH-2/monitor',
        'EMH-2/system',
      ],
    },
    {
      type: 'category',
      label: 'App Usage',
      collapsed: false,
      items: ['EMH-2/add-device'],
    },
    'EMH-2/tech-specs',
    // 'EMH-2/integration',
    // 'EMH-2/compatibility',
    // 'EMH-2/faq',
    // 'EMH-2/maintenance',
    // {
    //   type: 'category',
    //   label: 'Technical Support and Service',
    //   link: {type: 'doc', id: 'EMH-2/support'},
    //   items: [
    //     'EMH-2/glossary',
    //     'EMH-2/firmware',
    //   ],
    // },
  ],

  // ===================== EMS-1-P =====================
  ems1pSidebar: [
    'EMS-1-P/preface',
    'EMS-1-P/introduction',
    'EMS-1-P/installation',
    'EMS-1-P/connection',
    'EMS-1-P/system-overview',
    'EMS-1-P/web',
    'EMS-1-P/unienergy',
    'EMS-1-P/tech-specs',
    'EMS-1-P/support',
    'EMS-1-P/feature-list',
    'EMS-1-P/integration-timeline',
    'EMS-1-P/project-level',
  ],

  // ===================== EMS-1-C =====================
  ems1cSidebar: [
    'EMS-1-C/preface',
    'EMS-1-C/introduction',
    'EMS-1-C/installation',
    'EMS-1-C/connection',
    'EMS-1-C/system-overview',
    'EMS-1-C/web',
    'EMS-1-C/unienergy',
    'EMS-1-C/tech-specs',
    'EMS-1-C/support',
    'EMS-1-C/feature-list',
    'EMS-1-C/integration-timeline',
    'EMS-1-C/project-level',
  ],

  // ===================== MR1-D4-WRE =====================
  mr1D4WreSidebar: [
    {
      type: 'category',
      label: 'Safety Precautions',
      collapsed: false,
      items: [
        { type: 'doc', id: 'MR1-D4-WRE/safety/disclaimer', label: 'Disclaimer' },
        { type: 'doc', id: 'MR1-D4-WRE/safety/safety-instructions', label: 'Safety Instructions' },
        { type: 'doc', id: 'MR1-D4-WRE/safety/storage-requirements', label: 'Storage Requirements' },
      ],
    },
    {
      type: 'category',
      label: 'Product Overview',
      collapsed: false,
      items: [
        { type: 'doc', id: 'MR1-D4-WRE/overview/model-description', label: 'Model Description' },
        { type: 'doc', id: 'MR1-D4-WRE/overview/application-scenarios', label: 'Application Scenarios' },
        { type: 'doc', id: 'MR1-D4-WRE/overview/product-advantages', label: 'Product Advantages' },
        { type: 'doc', id: 'MR1-D4-WRE/overview/product-structure', label: 'Product Structure' },
        { type: 'doc', id: 'MR1-D4-WRE/overview/appearance', label: 'Appearance' },
        { type: 'doc', id: 'MR1-D4-WRE/overview/accessories', label: 'Accessories' },
      ],
    },
    {
      type: 'category',
      label: 'Quick Start',
      collapsed: false,
      items: [
        { type: 'doc', id: 'MR1-D4-WRE/quick-start/wiring', label: 'Wiring' },
        { type: 'doc', id: 'MR1-D4-WRE/quick-start/app-usage', label: 'App Usage' },
      ],
    },
    {
      type: 'category',
      label: 'Data Platform',
      collapsed: false,
      items: [
        { type: 'doc', id: 'MR1-D4-WRE/platform/energyease', label: 'EnergyEase' },
        { type: 'doc', id: 'MR1-D4-WRE/platform/unienergy', label: 'UniEnergy' },
      ],
    },
    { type: 'doc', id: 'MR1-D4-WRE/parameter-comparison', label: 'Parameter Comparison' },
  ],

  // ===================== D5-series-meter =====================
  mr1D5WrSidebar: [
    { type: 'doc', id: 'D5-series-meter/introduction', label: 'Introduction' },
    {
      type: 'category',
      label: 'Safety Precautions',
      collapsed: false,
      items: [
        { type: 'doc', id: 'D5-series-meter/safety/disclaimer', label: 'Disclaimer' },
        { type: 'doc', id: 'D5-series-meter/safety/safety-instructions', label: 'Safety Instructions' },
        { type: 'doc', id: 'D5-series-meter/safety/storage-requirements', label: 'Storage Requirements' },
      ],
    },
    {
      type: 'category',
      label: 'Product Overview',
      collapsed: false,
      items: [
        { type: 'doc', id: 'D5-series-meter/overview/model-description', label: 'Model Description' },
        { type: 'doc', id: 'D5-series-meter/overview/application-scenarios', label: 'Application Scenarios' },
        { type: 'doc', id: 'D5-series-meter/overview/product-advantages', label: 'Product Advantages' },
        { type: 'doc', id: 'D5-series-meter/overview/product-structure', label: 'Product Structure' },
        { type: 'doc', id: 'D5-series-meter/overview/appearance', label: 'Appearance' },
        { type: 'doc', id: 'D5-series-meter/overview/accessories', label: 'Accessories' },
      ],
    },
    {
      type: 'category',
      label: 'Quick Start',
      collapsed: false,
      items: [
        { type: 'doc', id: 'D5-series-meter/quick-start/wiring', label: 'Installation Preparation' },
        { type: 'doc', id: 'D5-series-meter/quick-start/single-phase-wiring', label: 'Single-Phase Wiring' },
        { type: 'doc', id: 'D5-series-meter/quick-start/three-phase-wiring', label: 'Three-Phase Wiring' },
        { type: 'doc', id: 'D5-series-meter/quick-start/app-usage', label: 'App Usage' },
      ],
    },
    {
      type: 'category',
      label: 'Data Platform',
      collapsed: false,
      items: [
        { type: 'doc', id: 'D5-series-meter/platform/energyease', label: 'Energy Ease' },
        { type: 'doc', id: 'D5-series-meter/platform/unienergy', label: 'SOLARMAN Smart' },
      ],
    },
    { type: 'doc', id: 'D5-series-meter/parameter-comparison', label: 'Parameter Comparison' },
    { type: 'doc', id: 'D5-series-meter/maintenance', label: 'Maintenance and Troubleshooting' },
    { type: 'doc', id: 'D5-series-meter/document-version-record', label: 'Document Revision Records' },
    { type: 'doc', id: 'D5-series-meter/contact', label: 'Contact Information' },
  ],

  // ===================== API =====================
  apiSidebar: ['API/OpenData'],
};

export default sidebars;
