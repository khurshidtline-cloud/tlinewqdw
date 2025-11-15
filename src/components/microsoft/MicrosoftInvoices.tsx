import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Download, Eye } from 'lucide-react';

export function MicrosoftInvoices() {
  const invoices = [
    { id: 'MS-INV-301', service: 'Microsoft 365 Bundle', amount: '$1,500.00', date: '2025-11-01', due: '2025-11-15', status: 'Paid' },
    { id: 'MS-INV-302', service: 'Azure Cloud Services', amount: '$450.00', date: '2025-11-01', due: '2025-11-15', status: 'Paid' },
    { id: 'MS-INV-303', service: 'Dynamics 365', amount: '$650.00', date: '2025-11-05', due: '2025-11-19', status: 'Pending' },
    { id: 'MS-INV-304', service: 'Power Platform', amount: '$320.00', date: '2025-11-07', due: '2025-11-21', status: 'Pending' },
    { id: 'MS-INV-305', service: 'Microsoft 365 E5', amount: '$1,750.00', date: '2025-10-25', due: '2025-11-08', status: 'Overdue' },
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
          <h1 className="text-3xl mb-2">Microsoft Invoices</h1>
          <p className="text-gray-600">Track Microsoft billing and payments</p>
        </div>
        <Button>
          Export All
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Total Billed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">$4,670.00</div>
            <p className="text-xs text-gray-600 mt-1">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">$1,950.00</div>
            <p className="text-xs text-gray-600 mt-1">41.8% collected</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Outstanding</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-red-600">$2,720.00</div>
            <p className="text-xs text-gray-600 mt-1">Pending + Overdue</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Invoice History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Invoice Date</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell>{invoice.id}</TableCell>
                  <TableCell>{invoice.service}</TableCell>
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
