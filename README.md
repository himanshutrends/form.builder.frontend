# 🎯 Form Builder - Advanced Form Creation PlatformThis is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).



A modern, feature-rich form builder application built with Next.js 15, featuring drag-and-drop functionality, real-time preview, and comprehensive analytics.## Getting Started



![Next.js](https://img.shields.io/badge/Next.js-15-black)First, run the development server:

![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)```bash

![License](https://img.shields.io/badge/License-MIT-green)npm run dev

# or

## ✨ Featuresyarn dev

# or

### 🏗️ Form Builder (Playground)pnpm dev

- **Drag & Drop Interface**: Intuitive 3-column layout with fields toolbar, canvas, and settings panel# or

- **15+ Field Types**: bun dev

  - Basic: Short Answer, Long Answer, Email, Phone, URL, Number```

  - Choice: Multiple Choice, Checkboxes, Dropdown, Multi-Select

  - Advanced: Date, Time, File Upload, Rating, SliderOpen [http://localhost:3000](http://localhost:3000) with your browser to see the result.

- **Real-time Editing**: Live field configuration with instant preview

- **Field Management**: Duplicate, delete, and reorder fields effortlesslyYou can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

- **Form Settings**: Customize labels, placeholders, validation rules, and more

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

### 📊 Dashboard

- **Forms Overview**: View all your forms at a glance## Learn More

- **Status Tracking**: Draft and Published status indicators

- **Quick Actions**: Edit, view analytics, or delete formsTo learn more about Next.js, take a look at the following resources:

- **Creation Date**: Track when forms were created and last updated

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.

### 🌐 Public Forms- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

- **Shareable Links**: Generate unique URLs for each form

- **Embed Code**: Get iframe code to embed forms on any websiteYou can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

- **Responsive Design**: Forms adapt to any screen size

- **Real-time Validation**: Client-side validation for email, URL, and required fields## Deploy on Vercel

- **Success Pages**: Beautiful confirmation pages after submission

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

### 📈 Analytics & Insights

- **Submissions Table**: View all form responses in a structured tableCheck out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

- **Visual Charts**: Bar charts and pie charts for choice-based fields
- **Statistics**: Track total responses, completion rates, and averages
- **Field Analytics**: See response distribution for each field

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd form.builder.frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🗂️ Project Structure

```
form.builder.frontend/
├── app/
│   ├── (protected)/          # Protected routes
│   │   ├── home/            # Dashboard with forms list
│   │   └── form/[formId]/
│   │       ├── edit/        # Form builder playground
│   │       └── analysis/    # Analytics & submissions
│   ├── form/public/[formId]/ # Public form view
│   ├── layout.tsx           # Root layout with Toaster
│   └── page.tsx             # Redirects to /home
├── components/
│   ├── builder/             # Form builder components
│   │   ├── form-builder.tsx          # Main builder wrapper
│   │   ├── fields-toolbar.tsx        # Left panel - field types
│   │   ├── builder-canvas.tsx        # Center - drag & drop area
│   │   ├── droppable-field.tsx       # Individual draggable field
│   │   ├── field-preview.tsx         # Field preview rendering
│   │   ├── field-settings-panel.tsx  # Right panel - settings
│   │   ├── builder-header.tsx        # Header with actions
│   │   └── settings/                 # Field-specific settings
│   ├── dashboard/           # Home dashboard components
│   │   ├── create-new-form-button.tsx
│   │   ├── forms-list.tsx
│   │   └── forms-list-skeleton.tsx
│   ├── analytics/           # Analytics components
│   │   ├── submissions-table.tsx
│   │   └── analytics-charts.tsx
│   ├── public/              # Public form components
│   │   ├── public-form-view.tsx
│   │   └── form-renderer.tsx
│   └── ui/                  # shadcn/ui components
├── lib/
│   ├── types.ts             # TypeScript definitions
│   ├── utils.ts             # Utility functions
│   ├── actions/form.ts      # Server Actions (currently mock)
│   └── store/
│       └── builder-store.ts # Zustand store for builder state
└── README.md
```

## 🎨 Architecture

### Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **State Management**: Zustand
- **Drag & Drop**: @dnd-kit (core, sortable, utilities)
- **Charts**: Recharts
- **Validation**: Zod
- **Date Formatting**: date-fns
- **Icons**: Lucide React
- **Notifications**: Sonner (toast)

### Key Patterns

#### Server Components & Server Actions
```typescript
// Page is a Server Component
export default async function HomePage() {
  const forms = await getFormsForUser(); // Server Action
  return <FormsList forms={forms} />;
}
```

#### Client State Management (Zustand)
```typescript
// builder-store.ts
export const useBuilderStore = create<BuilderState>((set) => ({
  fields: [],
  addField: (field) => set((state) => ({ fields: [...state.fields, field] })),
  // ... more actions
}));
```

#### Progressive Enhancement
- Forms work without JavaScript (Server Actions)
- Loading states on all buttons
- Suspense boundaries with skeleton loaders

## 🎯 Usage Guide

### Creating a Form

1. **Navigate to Dashboard** (`/home`)
2. **Click "Create New Form"** - A new form is created and you're redirected to the builder
3. **Add Fields** - Click on field types in the left sidebar
4. **Configure Fields** - Click on a field in the canvas, edit settings on the right
5. **Reorder Fields** - Drag fields by the grip handle
6. **Save Form** - Click "Save" in the header (with loading state)
7. **Publish** - Click "Publish" to make it publicly accessible

### Sharing a Form

1. **Publish your form** in the builder
2. **Copy the public URL** from the publish dialog
3. **Or copy the embed code** to add to your website
4. **Share the link** - Anyone can fill out your form

### Viewing Analytics

1. **Go to Dashboard**
2. **Click the three-dots menu** on any form
3. **Select "Analytics"**
4. **View Submissions Tab** - See all responses in a table
5. **View Analytics Tab** - See charts and statistics

## 🔑 Field Types Reference

| Field Type | Use Case | Settings Available |
|------------|----------|-------------------|
| **Input** | Short text (name, title) | Label, placeholder, max length, required, helper text |
| **Textarea** | Long text (comments) | + Rows |
| **Email** | Email addresses | Email validation |
| **Phone** | Phone numbers | - |
| **URL** | Website links | URL validation |
| **Number** | Numeric input | Min, max, step |
| **Multiple Choice** | Select one option | Dynamic options list |
| **Checkboxes** | Select multiple | Dynamic options list |
| **Dropdown** | Select from list | Dynamic options list |
| **Multi-Select** | Tags-style select | + Max selection |
| **Date** | Date selection | Min/max date |
| **Time** | Time selection | - |
| **File Upload** | File attachments | Max size, file types, max files |
| **Rating** | Star/heart rating | Max rating (1-10), icon style |
| **Slider** | Range value | Min, max, step, show value |

## 🚧 Current Limitations (Mock Data)

This project currently uses **in-memory mock data** for demonstration:

- Data resets on server restart
- No persistent storage
- Single mock user (`user-1`)
- No real authentication

### Connecting to a Real Backend

To replace the mock implementation:

1. **Choose your database** (PostgreSQL, MongoDB, etc.)

2. **Install an ORM** (Prisma recommended):
```bash
npm install prisma @prisma/client
npx prisma init
```

3. **Define your schema**:
```prisma
model Form {
  id          String   @id @default(uuid())
  userId      String
  name        String
  published   Boolean  @default(false)
  schema      Json
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Submission {
  id          String   @id @default(uuid())
  formId      String
  data        Json
  submittedAt DateTime @default(now())
}
```

4. **Replace Server Actions** in `lib/actions/form.ts`:
```typescript
export async function getFormsForUser() {
  const session = await getServerSession();
  return await prisma.form.findMany({
    where: { userId: session.user.id }
  });
}
```

5. **Add Authentication** with Auth.js (NextAuth):
```bash
npm install next-auth
```

## 🎨 Customization

### Theming

Built with shadcn/ui, supports easy theming:

1. **Edit `app/globals.css`** to change colors:
```css
:root {
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  /* ... more variables */
}
```

2. **Or use shadcn themes**:
```bash
npx shadcn@latest add theme
```

### Adding New Field Types

1. **Add type to `lib/types.ts`**:
```typescript
export type FieldType = "input" | "textarea" | ... | "your-new-type";

export interface YourNewFieldConfig extends BaseFieldConfig {
  type: "your-new-type";
  // your specific properties
}
```

2. **Add to `FIELD_TYPES_METADATA`**
3. **Create field preview** in `components/builder/field-preview.tsx`
4. **Create settings component** in `components/builder/settings/`
5. **Add rendering logic** in `components/public/form-renderer.tsx`

## 📱 Responsive Design

- **Desktop (≥1024px)**: Full 3-column layout
- **Tablet (768px-1023px)**: Optimized 2-column with collapsible panels
- **Mobile (<768px)**: Single column, panels as drawers

## 🔮 Future Enhancements

### Authentication & Security
- [ ] NextAuth integration
- [ ] User registration/login
- [ ] Role-based access control
- [ ] Form permissions (private, public, password-protected)

### Form Features
- [ ] Conditional logic (show/hide fields based on answers)
- [ ] Multi-page forms with progress bar
- [ ] Form templates library
- [ ] Duplicate forms
- [ ] Form versioning

### Advanced Fields
- [ ] Signature field
- [ ] Location/Address field
- [ ] Payment integration (Stripe)
- [ ] Calculations (sum, multiply fields)

### Submissions & Analytics
- [ ] Export to CSV/Excel
- [ ] Advanced filtering
- [ ] Response editing
- [ ] Email notifications
- [ ] Webhooks
- [ ] Funnel analytics

### Customization
- [ ] Custom themes
- [ ] Custom domain support
- [ ] White-label option
- [ ] Custom thank you pages

### Integration
- [ ] API endpoints
- [ ] Zapier integration
- [ ] Google Sheets sync
- [ ] Email marketing integration

## 🛠️ Development

### Available Scripts

```bash
npm run dev          # Start development server with Turbopack
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Code Quality

- TypeScript for type safety
- ESLint for code quality
- Prettier for formatting (recommended)
- Component-driven architecture

## 📄 License

MIT License - feel free to use this project as a starting point for your own form builder!

## 🙏 Acknowledgments

- **Next.js Team** - Amazing React framework
- **shadcn** - Beautiful, accessible component library
- **dnd-kit** - Best-in-class drag-and-drop
- **Vercel** - Deployment platform

---

Built with ❤️ by [Your Name] using Next.js 15 and modern web technologies.

**Live Demo**: [Add your deployment URL]

**Questions?** Open an issue or reach out!
