import React, { useState, useMemo } from 'react';
import { cva } from 'class-variance-authority';
import { ChevronUp, ChevronDown, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
  render?: (value: any, record: T, index: number) => React.ReactNode;
  width?: string | number;
  align?: 'left' | 'center' | 'right';
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  className?: string;
  emptyMessage?: string;
  striped?: boolean;
  hoverable?: boolean;
  compact?: boolean;
}

type SortDirection = 'asc' | 'desc' | null;

interface SortConfig<T> {
  key: keyof T | null;
  direction: SortDirection;
}

const tableVariants = cva(
  "w-full border-collapse border border-border rounded-lg overflow-hidden",
  {
    variants: {
      striped: {
        true: "[&_tbody_tr:nth-child(even)]:bg-muted/30",
        false: ""
      },
      hoverable: {
        true: "[&_tbody_tr]:hover:bg-muted/50 [&_tbody_tr]:transition-colors",
        false: ""
      },
      compact: {
        true: "[&_th]:py-2 [&_td]:py-2",
        false: "[&_th]:py-3 [&_td]:py-3"
      }
    },
    defaultVariants: {
      striped: false,
      hoverable: true,
      compact: false
    }
  }
);

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
  className,
  emptyMessage = "No data available",
  striped = false,
  hoverable = true,
  compact = false
}: DataTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<SortConfig<T>>({
    key: null,
    direction: null
  });
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());

  // Sort data based on current sort configuration
  const sortedData = useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction) {
      return data;
    }

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key!];
      const bValue = b[sortConfig.key!];

      if (aValue === bValue) return 0;

      const comparison = aValue < bValue ? -1 : 1;
      return sortConfig.direction === 'desc' ? -comparison : comparison;
    });
  }, [data, sortConfig]);

  // Handle column sorting
  const handleSort = (columnKey: keyof T) => {
    let direction: SortDirection = 'asc';
    
    if (sortConfig.key === columnKey && sortConfig.direction === 'asc') {
      direction = 'desc';
    } else if (sortConfig.key === columnKey && sortConfig.direction === 'desc') {
      direction = null;
    }

    setSortConfig({ key: direction ? columnKey : null, direction });
  };

  // Handle row selection
  const handleRowSelect = (index: number) => {
    const newSelectedRows = new Set(selectedRows);
    
    if (newSelectedRows.has(index)) {
      newSelectedRows.delete(index);
    } else {
      newSelectedRows.add(index);
    }
    
    setSelectedRows(newSelectedRows);
    
    if (onRowSelect) {
      const selectedData = Array.from(newSelectedRows).map(i => sortedData[i]);
      onRowSelect(selectedData);
    }
  };

  // Handle select all
  const handleSelectAll = () => {
    if (selectedRows.size === sortedData.length) {
      setSelectedRows(new Set());
      onRowSelect?.([]);
    } else {
      const allIndices = new Set(sortedData.map((_, index) => index));
      setSelectedRows(allIndices);
      onRowSelect?.(sortedData);
    }
  };

  const isAllSelected = selectedRows.size === sortedData.length && sortedData.length > 0;
  const isIndeterminate = selectedRows.size > 0 && selectedRows.size < sortedData.length;

  // Render sort icon
  const renderSortIcon = (columnKey: keyof T) => {
    if (sortConfig.key !== columnKey) {
      return <ChevronUp className="h-3 w-3 opacity-30" />;
    }
    
    return sortConfig.direction === 'asc' ? 
      <ChevronUp className="h-3 w-3 text-primary" /> : 
      <ChevronDown className="h-3 w-3 text-primary" />;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8 border border-border rounded-lg">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Loading data...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-lg border border-border">
      <div className="overflow-x-auto">
        <table className={cn(tableVariants({ striped, hoverable, compact }), className)}>
          <thead className="bg-muted/50">
            <tr>
              {selectable && (
                <th className="w-12 px-4 py-3 text-left">
                  <Checkbox 
                    checked={isAllSelected ? true : isIndeterminate ? "indeterminate" : false}
                    onCheckedChange={handleSelectAll}
                    aria-label="Select all rows"
                  />
                </th>
              )}
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={cn(
                    "px-4 py-3 text-left text-sm font-semibold text-foreground",
                    column.sortable && "cursor-pointer select-none hover:bg-muted/70 transition-colors",
                    column.align === 'center' && "text-center",
                    column.align === 'right' && "text-right"
                  )}
                  style={{ width: column.width }}
                  onClick={column.sortable ? () => handleSort(column.dataIndex) : undefined}
                  aria-sort={
                    column.sortable && sortConfig.key === column.dataIndex
                      ? sortConfig.direction === 'asc' 
                        ? 'ascending' 
                        : 'descending'
                      : undefined
                  }
                >
                  <div className="flex items-center gap-1">
                    <span>{column.title}</span>
                    {column.sortable && renderSortIcon(column.dataIndex)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          
          <tbody>
            {sortedData.length === 0 ? (
              <tr>
                <td 
                  colSpan={columns.length + (selectable ? 1 : 0)} 
                  className="px-4 py-8 text-center text-muted-foreground"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              sortedData.map((record, index) => (
                <tr 
                  key={index}
                  className={cn(
                    "border-t border-border",
                    selectable && selectedRows.has(index) && "bg-primary/5"
                  )}
                >
                  {selectable && (
                    <td className="px-4 py-3">
                      <Checkbox 
                        checked={selectedRows.has(index)}
                        onCheckedChange={() => handleRowSelect(index)}
                        aria-label={`Select row ${index + 1}`}
                      />
                    </td>
                  )}
                  {columns.map((column) => (
                    <td 
                      key={column.key}
                      className={cn(
                        "px-4 py-3 text-sm text-foreground",
                        column.align === 'center' && "text-center",
                        column.align === 'right' && "text-right"
                      )}
                    >
                      {column.render 
                        ? column.render(record[column.dataIndex], record, index)
                        : String(record[column.dataIndex] ?? '')
                      }
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}