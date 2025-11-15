import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Phone, TrendingUp, Clock, DollarSign } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';

export function VoipBilling() {
  const recentCalls = [
    { id: '001', client: 'Acme Corp', duration: '45 min', cost: '$12.50', status: 'Completed', date: '2025-11-14' },
    { id: '002', client: 'Tech Solutions', duration: '32 min', cost: '$8.90', status: 'Completed', date: '2025-11-14' },
    { id: '003', client: 'Global Industries', duration: '18 min', cost: '$5.20', status: 'Completed', date: '2025-11-13' },
    { id: '004', client: 'StartUp Inc', duration: '67 min', cost: '$18.75', status: 'Completed', date: '2025-11-13' },
    { id: '005', client: 'Enterprise Co', duration: '41 min', cost: '$11.40', status: 'Completed', date: '2025-11-12' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">VoIP Billing System</h1>
        <p className="text-gray-600">Manage and track VoIP billing and usage</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Calls</CardTitle>
            <Phone className="w-4 h-4 text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">1,842</div>
            <p className="text-xs text-gray-600 mt-1">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Minutes</CardTitle>
            <Clock className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">24,891</div>
            <p className="text-xs text-gray-600 mt-1">+15% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Revenue</CardTitle>
            <DollarSign className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">$6,892</div>
            <p className="text-xs text-gray-600 mt-1">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Avg Cost/Call</CardTitle>
            <TrendingUp className="w-4 h-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">$3.74</div>
            <p className="text-xs text-gray-600 mt-1">Average per call</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Call Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Call ID</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Cost</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentCalls.map((call) => (
                <TableRow key={call.id}>
                  <TableCell>{call.id}</TableCell>
                  <TableCell>{call.client}</TableCell>
                  <TableCell>{call.duration}</TableCell>
                  <TableCell>{call.cost}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      {call.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{call.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
