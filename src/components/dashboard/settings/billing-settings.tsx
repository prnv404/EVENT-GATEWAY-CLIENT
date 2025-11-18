'use client';

import { Button } from '@/components/ui/Button';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';

interface Invoice {
  id: string;
  issueDate: string;
  amount: string;
  status: string;
  invoiceNumber: string;
}

const mockInvoices: Invoice[] = [];

export function BillingSettings() {
  return (
    <div className="space-y-8 max-w-6xl">
      <div>
        <h2 className="text-lg font-normal mb-6">Billing</h2>
      </div>

      {/* Billing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Billing Period */}
        <div className="rounded-lg border bg-card p-6">
          <h3 className="text-sm text-muted-foreground mb-2">Billing period</h3>
          <p className="text-base font-normal">Nov 15 → Dec 15</p>
        </div>

        {/* Billing Email */}
        <div className="rounded-lg border bg-card p-6 flex items-start justify-between">
          <div>
            <h3 className="text-sm text-muted-foreground mb-2">Billing email</h3>
            <p className="text-base font-normal text-muted-foreground">
              Add billing email
            </p>
          </div>
          <Button variant="ghost" size="sm" className="p-0 h-auto cursor-pointer">
            <Plus className="h-5 w-5" />
          </Button>
        </div>

        {/* Payment Method */}
        <div className="rounded-lg border bg-card p-6 flex items-start justify-between">
          <div>
            <h3 className="text-sm text-muted-foreground mb-2">Payment method</h3>
            <p className="text-base font-normal text-muted-foreground">
              Add payment method
            </p>
          </div>
          <Button variant="ghost" size="sm" className="p-0 h-auto cursor-pointer">
            <Plus className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Invoices Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-normal">Invoices</h3>

        {/* Invoices Table */}
        <div className="rounded-lg border bg-card overflow-hidden">
          {mockInvoices.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">
                      Issue date
                    </th>
                    <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">
                      Amount
                    </th>
                    <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">
                      Status
                    </th>
                    <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">
                      Invoice #
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {mockInvoices.map((invoice) => (
                    <tr key={invoice.id} className="border-b hover:bg-muted/50">
                      <td className="py-4 px-6 text-sm">{invoice.issueDate}</td>
                      <td className="py-4 px-6 text-sm">{invoice.amount}</td>
                      <td className="py-4 px-6 text-sm">{invoice.status}</td>
                      <td className="py-4 px-6 text-sm">{invoice.invoiceNumber}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="text-muted-foreground">No invoices yet.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {mockInvoices.length} invoices
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={mockInvoices.length === 0}
              className="cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={mockInvoices.length === 0}
              className="cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
