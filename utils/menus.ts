const menus: Menus[] = [
  {
    label: 'Dashboard',
    icon: 'bi:BiSolidDashboard',
    path: '/dashboard'
  },
  {
    label: 'Purchasing',
    icon: 'bi:BiSolidPackage',
    path: '/dashboard/purchasing',
    sub: [
      {
        label: 'Requisitions',
        path: '/requisitions'
      },
      {
        label: 'Good Receipt',
        path: '/good-receipt'
      },
      {
        label: 'Purchase Orders',
        path: '/purchase-orders'
      },
      {
        label: 'RFQ & Comparison',
        path: '/rfq-comparison'
      },
      {
        label: 'Receipts',
        path: '/receipts'
      },
      {
        label: 'Invoices',
        path: '/invoices'
      },
      {
        label: 'Returns to Vendor',
        path: '/returns-vendor'
      },
      {
        label: 'Vendors',
        path: '/vendors'
      },
      {
        label: 'Catalog & Pricing',
        path: '/catalog-pricing'
      },
      {
        label: 'Approvals',
        path: '/approvals'
      },
    ]
  }
];

export default function getMenus(): Menus[] {
  return menus;
}