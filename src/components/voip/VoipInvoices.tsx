import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Download, Eye } from 'lucide-react';

export function VoipInvoices() {
  const invoices = [
    { id: 'INV-2501', client: 'Acme Corp', amount: '$450.00', status: 'Paid', date: '2025-11-01', due: '2025-11-15' },
    { id: 'INV-2502', client: 'Tech Solutions', amount: '$320.50', status: 'Paid', date: '2025-11-03', due: '2025-11-17' },
    { id: 'INV-2503', client: 'Global Industries', amount: '$680.00', status: 'Pending', date: '2025-11-05', due: '2025-11-19' },
    { id: 'INV-2504', client: 'StartUp Inc', amount: '$190.75', status: 'Overdue', date: '2025-10-28', due: '2025-11-11' },
    { id: 'INV-2505', client: 'Enterprise Co', amount: '$825.00', status: 'Paid', date: '2025-11-07', due: '2025-11-21' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Paid':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'Pending':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'Overdue':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">VoIP Invoices</h1>
          <p className="text-gray-600">Manage and track VoIP billing invoices</p>
        </div>
        <Button>
          Generate New Invoice
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Total Invoiced</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">$2,466.25</div>
            <p className="text-xs text-gray-600 mt-1">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Paid Invoices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">$1,595.50</div>
            <p className="text-xs text-gray-600 mt-1">64.7% collected</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Outstanding</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-red-600">$870.75</div>
            <p className="text-xs text-gray-600 mt-1">Pending payment</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Invoice List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell>{invoice.id}</TableCell>
                  <TableCell>{invoice.client}</TableCell>
                  <TableCell>{invoice.amount}</TableCell>
                  <TableCell>{invoice.date}</TableCell>
                  <TableCell>{invoice.due}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(invoice.status)}>
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
