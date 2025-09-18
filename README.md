# React Component Library

A professional React component library featuring InputField and DataTable components built with TypeScript, TailwindCSS, and modern design patterns.

## 🚀 Live Demo

Visit the [live demo](https://your-demo-url-here.com) to see the components in action.

## 📦 Components

### InputField Component

A flexible and accessible input component with multiple variants, states, and features.

**Features:**
- ✅ Multiple variants: outlined, filled, ghost
- ✅ Three sizes: small, medium, large
- ✅ States: disabled, invalid, loading
- ✅ Password toggle functionality
- ✅ Clear button option
- ✅ Helper text and error messages
- ✅ Full TypeScript support
- ✅ ARIA accessibility features

**Props Interface:**
```typescript
interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  variant?: 'outlined' | 'filled' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  showClearButton?: boolean;
  showPasswordToggle?: boolean;
  onClear?: () => void;
}
```

### DataTable Component

An advanced data table component with sorting, selection, and custom rendering capabilities.

**Features:**
- ✅ Column sorting (ascending/descending)
- ✅ Row selection (single/multiple)
- ✅ Loading state with spinner
- ✅ Empty state handling
- ✅ Custom cell rendering
- ✅ Responsive design
- ✅ Striped and hoverable variants
- ✅ Compact mode
- ✅ Full TypeScript generics support

**Props Interface:**
```typescript
interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  emptyMessage?: string;
  striped?: boolean;
  hoverable?: boolean;
  compact?: boolean;
}

interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
  render?: (value: any, record: T, index: number) => React.ReactNode;
  width?: string | number;
  align?: 'left' | 'center' | 'right';
}
```

## 🎨 Design System

The components use a comprehensive design system with:

- **Semantic color tokens** for consistent theming
- **HSL color space** for better color manipulation
- **Multiple variants** for different use cases  
- **Responsive breakpoints** and sizing
- **Smooth animations** and transitions
- **Professional shadows** and borders
- **Custom scrollbars** for enhanced UX

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Full type safety and IntelliSense
- **TailwindCSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library
- **Vite** - Fast build tool and dev server

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm
- Modern browser with ES6+ support

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd react-component-library
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open http://localhost:8080 to view the demo

### Building for Production

```bash
npm run build
```

## 📖 Usage Examples

### InputField

```tsx
import { InputField } from '@/components/ui/input-field';

function MyForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="space-y-4">
      <InputField
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        helperText="We'll never share your email"
        showClearButton
        onClear={() => setEmail('')}
      />
      
      <InputField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password"
        showPasswordToggle
        variant="filled"
        size="lg"
      />
    </div>
  );
}
```

### DataTable

```tsx
import { DataTable, Column } from '@/components/ui/data-table';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const users: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Developer' },
  // ... more users
];

const columns: Column<User>[] = [
  {
    key: 'name',
    title: 'Name',
    dataIndex: 'name',
    sortable: true,
  },
  {
    key: 'email',
    title: 'Email',
    dataIndex: 'email',
    sortable: true,
  },
  {
    key: 'role',
    title: 'Role',
    dataIndex: 'role',
    render: (value) => <Badge>{value}</Badge>
  }
];

function UserTable() {
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);

  return (
    <DataTable
      data={users}
      columns={columns}
      selectable
      onRowSelect={setSelectedUsers}
      striped
      hoverable
    />
  );
}
```

## ♿ Accessibility

Both components are built with accessibility in mind:

- **Semantic HTML** - Proper use of form elements and table structure
- **ARIA labels** - Screen reader friendly labels and descriptions
- **Keyboard navigation** - Full keyboard support for all interactive elements
- **Focus management** - Visible focus indicators and logical tab order
- **Screen reader support** - Proper announcements for state changes

## 🎯 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 License

MIT License - feel free to use these components in your projects!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For questions or issues, please create an issue on GitHub or reach out to the development team.

---

Built with ❤️ using modern React patterns and best practices.