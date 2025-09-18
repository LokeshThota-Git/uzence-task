import React, { useState } from 'react';
import { InputField } from '@/components/ui/input-field';
import { DataTable, Column } from '@/components/ui/data-table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Sample data for the DataTable
interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
  joinDate: string;
  avatar?: string;
}

const sampleUsers: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Developer', status: 'active', joinDate: '2023-01-15' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Designer', status: 'active', joinDate: '2023-02-20' },
  { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'Manager', status: 'inactive', joinDate: '2023-01-10' },
  { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', role: 'Developer', status: 'pending', joinDate: '2023-03-05' },
  { id: 5, name: 'Alex Brown', email: 'alex@example.com', role: 'Designer', status: 'active', joinDate: '2023-02-28' },
];

const ComponentDemo = () => {
  // InputField states
  const [inputValues, setInputValues] = useState({
    basic: '',
    filled: '',
    ghost: '',
    password: '',
    withError: 'invalid@email',
    loading: '',
    withHelper: ''
  });

  const [loading, setLoading] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);

  // Table columns configuration
  const columns: Column<User>[] = [
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name',
      sortable: true,
      render: (value, record) => (
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-sm font-medium text-primary">{value.charAt(0)}</span>
          </div>
          <span className="font-medium">{value}</span>
        </div>
      )
    },
    {
      key: 'email',
      title: 'Email',
      dataIndex: 'email',
      sortable: true
    },
    {
      key: 'role',
      title: 'Role',
      dataIndex: 'role',
      sortable: true,
      render: (value) => (
        <Badge variant="secondary">{value}</Badge>
      )
    },
    {
      key: 'status',
      title: 'Status',
      dataIndex: 'status',
      sortable: true,
      render: (value: User['status']) => {
        const variants = {
          active: 'success',
          inactive: 'destructive',
          pending: 'warning'
        } as const;
        
        return (
          <Badge 
            variant={variants[value] as any}
            className={
              value === 'active' ? 'bg-success text-success-foreground' :
              value === 'inactive' ? 'bg-error text-error-foreground' :
              'bg-warning text-warning-foreground'
            }
          >
            {value}
          </Badge>
        );
      }
    },
    {
      key: 'joinDate',
      title: 'Join Date',
      dataIndex: 'joinDate',
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString()
    }
  ];

  const handleInputChange = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValues(prev => ({ ...prev, [key]: e.target.value }));
  };

  const handleClear = (key: string) => () => {
    setInputValues(prev => ({ ...prev, [key]: '' }));
  };

  const simulateLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">React Component Library</h1>
          <p className="text-xl text-muted-foreground">Professional InputField and DataTable components</p>
        </div>

        {/* InputField Examples */}
        <Card>
          <CardHeader>
            <CardTitle>InputField Component</CardTitle>
            <CardDescription>
              Flexible input component with multiple variants, states, and features
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            
            {/* Variants */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Variants</h3>
              <div className="grid gap-4 md:grid-cols-3">
                <InputField
                  label="Outlined (Default)"
                  placeholder="Enter text..."
                  value={inputValues.basic}
                  onChange={handleInputChange('basic')}
                  showClearButton
                  onClear={handleClear('basic')}
                />
                <InputField
                  variant="filled"
                  label="Filled Variant"
                  placeholder="Enter text..."
                  value={inputValues.filled}
                  onChange={handleInputChange('filled')}
                  showClearButton
                  onClear={handleClear('filled')}
                />
                <InputField
                  variant="ghost"
                  label="Ghost Variant"
                  placeholder="Enter text..."
                  value={inputValues.ghost}
                  onChange={handleInputChange('ghost')}
                  showClearButton
                  onClear={handleClear('ghost')}
                />
              </div>
            </div>

            {/* Sizes */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Sizes</h3>
              <div className="grid gap-4 md:grid-cols-3">
                <InputField
                  size="sm"
                  label="Small"
                  placeholder="Small input"
                  value={inputValues.basic}
                  onChange={handleInputChange('basic')}
                />
                <InputField
                  size="md"
                  label="Medium (Default)"
                  placeholder="Medium input"
                  value={inputValues.basic}
                  onChange={handleInputChange('basic')}
                />
                <InputField
                  size="lg"
                  label="Large"
                  placeholder="Large input"
                  value={inputValues.basic}
                  onChange={handleInputChange('basic')}
                />
              </div>
            </div>

            {/* States and Features */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">States & Features</h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <InputField
                  type="password"
                  label="Password with Toggle"
                  placeholder="Enter password"
                  value={inputValues.password}
                  onChange={handleInputChange('password')}
                  showPasswordToggle
                  showClearButton
                  onClear={handleClear('password')}
                />
                <InputField
                  label="Error State"
                  placeholder="Enter valid email"
                  value={inputValues.withError}
                  onChange={handleInputChange('withError')}
                  invalid
                  errorMessage="Please enter a valid email address"
                />
                <InputField
                  label="Loading State"
                  placeholder="Processing..."
                  value={inputValues.loading}
                  onChange={handleInputChange('loading')}
                  loading={loading}
                  helperText="Click the button below to simulate loading"
                />
                <InputField
                  label="Disabled"
                  placeholder="Disabled input"
                  value="Cannot edit this"
                  disabled
                />
                <InputField
                  label="With Helper Text"
                  placeholder="username@company.com"
                  value={inputValues.withHelper}
                  onChange={handleInputChange('withHelper')}
                  helperText="We'll never share your email with anyone else"
                />
              </div>
              
              <Button onClick={simulateLoading} disabled={loading}>
                Simulate Loading State
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* DataTable Examples */}
        <Card>
          <CardHeader>
            <CardTitle>DataTable Component</CardTitle>
            <CardDescription>
              Advanced data table with sorting, selection, and custom rendering
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Selection Info */}
            {selectedUsers.length > 0 && (
              <div className="flex items-center gap-2 p-3 bg-primary/5 rounded-lg border">
                <span className="text-sm font-medium">
                  {selectedUsers.length} user{selectedUsers.length !== 1 ? 's' : ''} selected
                </span>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => setSelectedUsers([])}
                >
                  Clear Selection
                </Button>
              </div>
            )}

            {/* Interactive Table */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Interactive Table with Selection</h3>
              <DataTable
                data={sampleUsers}
                columns={columns}
                selectable
                onRowSelect={setSelectedUsers}
                hoverable
                striped
              />
            </div>

            {/* Compact Table */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Compact Variant</h3>
              <DataTable
                data={sampleUsers.slice(0, 3)}
                columns={columns.slice(0, 4)}
                compact
                hoverable
              />
            </div>

            {/* Empty State */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Empty State</h3>
              <DataTable
                data={[]}
                columns={columns}
                emptyMessage="No users found. Try adjusting your search criteria."
              />
            </div>

            {/* Loading State */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Loading State</h3>
              <DataTable
                data={[]}
                columns={columns}
                loading
              />
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-muted-foreground">
          <p>Built with React, TypeScript, TailwindCSS and modern design patterns</p>
        </div>
      </div>
    </div>
  );
};

export default ComponentDemo;