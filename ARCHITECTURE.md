# Sales Management System - Architecture Documentation

## Overview

This is a full-stack Sales Management System built with Next.js 15, featuring a comprehensive data management solution with search, filtering, sorting, and pagination capabilities.

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Data Fetching**: SWR
- **State Management**: URL-based state with `useSearchParams`
- **Backend**: Next.js API Routes

## Project Structure

\`\`\`
├── app/
│   ├── api/
│   │   └── sales/
│   │       ├── route.ts          # Main sales API endpoint
│   │       └── options/
│   │           └── route.ts      # Filter options endpoint
│   ├── globals.css               # Global styles with design tokens
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main dashboard page
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── filter-dropdowns.tsx      # Multi-select filter dropdowns
│   ├── pagination-controls.tsx   # Page navigation
│   ├── sales-dashboard.tsx       # Main dashboard container
│   ├── sales-table.tsx           # Data table component
│   ├── search-bar.tsx            # Search input with debounce
│   ├── sidebar.tsx               # Navigation sidebar
│   ├── sorting-dropdown.tsx      # Sort options
│   └── stats-cards.tsx           # Summary statistics
├── data/
│   └── sales-data.json           # Sample dataset (50+ transactions)
├── hooks/
│   ├── use-sales-data.ts         # SWR data fetching hook
│   └── use-url-filters.ts        # URL state management hook
├── lib/
│   ├── services/
│   │   ├── data-service.ts       # Data loading and aggregation
│   │   ├── filter-service.ts     # Multi-criteria filtering
│   │   ├── pagination-service.ts # Page slicing
│   │   ├── search-service.ts     # Text search across fields
│   │   └── sort-service.ts       # Multi-field sorting
│   ├── api.ts                    # API client functions
│   ├── types.ts                  # TypeScript interfaces
│   └── utils.ts                  # Utility functions
└── ARCHITECTURE.md               # This file
\`\`\`

## Data Flow

\`\`\`
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend                                 │
├─────────────────────────────────────────────────────────────────┤
│  URL State (useSearchParams)                                    │
│       ↓                                                         │
│  useUrlFilters Hook → SalesFilters object                       │
│       ↓                                                         │
│  useSalesData Hook (SWR) → API Request                          │
│       ↓                                                         │
│  Components: FilterDropdowns, SalesTable, Pagination            │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                      API Layer                                   │
├─────────────────────────────────────────────────────────────────┤
│  /api/sales (GET)                                               │
│       ↓                                                         │
│  Parse query parameters                                          │
│       ↓                                                         │
│  Service Pipeline:                                              │
│    1. DataService.loadData()     → Load all records             │
│    2. SearchService.search()      → Text matching               │
│    3. FilterService.filter()      → Apply filters               │
│    4. SortService.sort()          → Order results               │
│    5. PaginationService.paginate()→ Slice page                  │
│    6. DataService.calculateTotals()→ Aggregate stats            │
│       ↓                                                         │
│  Return SalesResponse                                           │
└─────────────────────────────────────────────────────────────────┘
\`\`\`

## API Endpoints

### GET /api/sales

Returns paginated, filtered, sorted sales data.

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| search | string | Search term (searches name, phone, ID) |
| customerRegions | string | Comma-separated regions |
| genders | string | Comma-separated genders |
| ageMin | number | Minimum age |
| ageMax | number | Maximum age |
| productCategories | string | Comma-separated categories |
| tags | string | Comma-separated tags |
| paymentMethods | string | Comma-separated payment methods |
| dateStart | string | Start date (YYYY-MM-DD) |
| dateEnd | string | End date (YYYY-MM-DD) |
| sortBy | string | Field to sort by (date, quantity, customerName) |
| sortOrder | string | Sort direction (asc, desc) |
| page | number | Page number (default: 1) |
| limit | number | Items per page (default: 10) |

**Response:**
\`\`\`typescript
{
  data: SaleTransaction[],
  total: number,
  page: number,
  pages: number,
  limit: number,
  totalAmount: number,
  totalDiscount: number,
  totalQuantity: number
}
\`\`\`

### GET /api/sales/options

Returns available filter options dynamically extracted from the dataset.

**Response:**
\`\`\`typescript
{
  customerRegions: string[],
  genders: string[],
  productCategories: string[],
  tags: string[],
  paymentMethods: string[]
}
\`\`\`

## Services

### SearchService
Implements multi-field text search with case-insensitive matching across:
- Customer Name
- Customer ID
- Phone Number
- Transaction ID
- Product Name
- Brand

### FilterService
Applies filters for:
- Customer Region (multi-select)
- Gender (multi-select)
- Age Range (min/max)
- Product Category (multi-select)
- Tags (multi-select with OR logic)
- Payment Method (multi-select)
- Date Range

### SortService
Supports sorting by:
- Date (default)
- Quantity
- Customer Name

### PaginationService
- Configurable page size (default: 10)
- Returns page metadata for navigation

## Data Schema

\`\`\`typescript
interface SaleTransaction {
  // Customer Fields
  transactionId: string
  customerId: string
  customerName: string
  phoneNumber: string
  gender: string
  age: number
  customerRegion: string
  customerType: string

  // Product Fields
  productId: string
  productName: string
  brand: string
  productCategory: string
  tags: string[]

  // Sales Fields
  quantity: number
  pricePerUnit: number
  discountPercentage: number
  totalAmount: number
  finalAmount: number

  // Operational Fields
  date: string
  paymentMethod: string
  orderStatus: string
  deliveryType: string
  storeId: string
  storeLocation: string
  salespersonId: string
  employeeName: string
}
\`\`\`

## State Management

The application uses URL-based state management for all filters, search, sort, and pagination. This approach:
- Enables shareable/bookmarkable URLs
- Supports browser back/forward navigation
- Maintains state on page refresh
- Syncs state between tabs

## Design System

The UI follows the Figma design with:
- Dark purple sidebar (#3D2B5A equivalent in OKLCH)
- Light background for main content
- Consistent spacing and typography via Tailwind
- Responsive layout (mobile-first with sidebar toggle)

## Performance Considerations

1. **SWR Caching**: Data is cached client-side with SWR
2. **Debounced Search**: 300ms debounce on search input
3. **URL State**: No unnecessary re-renders from state changes
4. **Skeleton Loading**: UI shows loading states during data fetch
5. **Pagination**: Only loads current page data

## Future Enhancements

- Connect to real database (Supabase/Neon)
- Add CSV export functionality
- Implement user authentication
- Add data visualization/charts
- Real-time updates with WebSocket
