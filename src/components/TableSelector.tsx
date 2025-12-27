import React from 'react';
import { Table } from '@/types';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';

interface TableSelectorProps {
  tables: Table[];
  selectedTable: string | null;
  onSelectTable: (tableId: string) => void;
}

export const TableSelector: React.FC<TableSelectorProps> = ({
  tables,
  selectedTable,
  onSelectTable,
}) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {tables.map((table) => (
        <div
          key={table.id}
          onClick={() => onSelectTable(table.id)}
          className={`cursor-pointer text-center transition-all bg-[var(--light-beige)] rounded-xl p-6 shadow-md border border-[var(--border)] hover:shadow-xl ${
            selectedTable === table.id
              ? 'ring-4 ring-[var(--primary-red)] bg-[var(--light-pink)]'
              : ''
          }`}
        >
          <div className="text-3xl mb-2">🪑</div>
          <h3 className="text-xl font-bold text-[var(--primary-text)] mb-2">
            {table.id}
          </h3>
          <Badge variant={table.status}>
            {table.status === 'occupied' && 'Occupied'}
            {table.status === 'vacant' && 'Vacant'}
            {table.status === 'payment_pending' && 'Payment Pending'}
          </Badge>
          {table.bill > 0 && (
            <p className="text-sm text-[var(--secondary-text)] mt-2">
              Bill: ₹{table.bill}
            </p>
          )}
        </div>
      ))}
    </div>
  );
};
