import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Calendar } from 'lucide-react';

export function MicrosoftSubscriptions() {
  const subscriptions = [
    { 
      id: 'SUB-001', 
      service: 'Microsoft 365 Business', 
      plan: 'Annual',
      startDate: '2025-01-15',
      renewalDate: '2026-01-15',
      amount: '$1,500.00',
      status: 'Active',
      autoRenew: true
    },
    { 
      id: 'SUB-002', 
      service: 'Azure Cloud Services', 
      plan: 'Monthly',
      startDate: '2024-08-01',
      renewalDate: '2025-12-01',
      amount: '$5,400.00',
      status: 'Active',
      autoRenew: true
    },
    { 
      id: 'SUB-003', 
      service: 'Dynamics 365', 
      plan: 'Annual',
      startDate: '2025-03-10',
      renewalDate: '2026-03-10',
      amount: '$7,800.00',
      status: 'Active',
      autoRenew: false
    },
    { 
      id: 'SUB-004', 
      service: 'Power Platform', 
      plan: 'Monthly',
      startDate: '2025-06-01',
      renewalDate: '2025-12-01',
      amount: '$320.00',
      status: 'Active',
      autoRenew: true
    },
    { 
      id: 'SUB-005', 
      service: 'Microsoft 365 E5', 
      plan: 'Annual',
      startDate: '2024-11-01',
      renewalDate: '2025-11-01',
      amount: '$21,000.00',
      status: 'Expiring Soon',
      autoRenew: false
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'Expiring Soon':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'Expired':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Microsoft Subscriptions</h1>
          <p className="text-gray-600">Manage subscription renewals and plans</p>
        </div>
        <Button>
          Add Subscription
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Active Subscriptions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">5</div>
            <p className="text-xs text-gray-600 mt-1">Currently running</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Annual Cost</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">$36,020</div>
            <p className="text-xs text-gray-600 mt-1">Total yearly</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Expiring Soon</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-yellow-600">1</div>
            <p className="text-xs text-gray-600 mt-1">Next 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Auto-Renewal</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">3</div>
            <p className="text-xs text-gray-600 mt-1">Enabled</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Subscription Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Plan Type</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>Renewal Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Auto-Renew</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subscriptions.map((sub) => (
                <TableRow key={sub.id}>
                  <TableCell>{sub.id}</TableCell>
                  <TableCell>{sub.service}</TableCell>
                  <TableCell>{sub.plan}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-gray-400" />
                      <span className="text-sm">{sub.startDate}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-gray-400" />
                      <span className="text-sm">{sub.renewalDate}</span>
                    </div>
                  </TableCell>
                  <TableCell>{sub.amount}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={sub.autoRenew 
                      ? 'bg-green-50 text-green-700 border-green-200' 
                      : 'bg-gray-50 text-gray-700 border-gray-200'}>
                      {sub.autoRenew ? 'Yes' : 'No'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(sub.status)}>
                      {sub.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">Manage</Button>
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
