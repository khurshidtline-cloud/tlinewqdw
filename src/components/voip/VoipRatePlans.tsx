import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Check } from 'lucide-react';

export function VoipRatePlans() {
  const ratePlans = [
    { id: '1', name: 'Basic Plan', rate: '$0.05', per: 'per minute', features: ['Local calls', 'Standard support'], status: 'Active', clients: 45 },
    { id: '2', name: 'Business Plan', rate: '$0.08', per: 'per minute', features: ['Local + International', 'Priority support', 'Call recording'], status: 'Active', clients: 68 },
    { id: '3', name: 'Enterprise Plan', rate: '$0.12', per: 'per minute', features: ['Unlimited calling', '24/7 support', 'Advanced analytics', 'Custom integrations'], status: 'Active', clients: 30 },
    { id: '4', name: 'Legacy Plan', rate: '$0.06', per: 'per minute', features: ['Basic features'], status: 'Inactive', clients: 0 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">VoIP Rate Plans</h1>
          <p className="text-gray-600">Manage pricing and rate plans</p>
        </div>
        <Button>
          Create New Plan
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ratePlans.filter(plan => plan.status === 'Active').map((plan) => (
          <Card key={plan.id} className="relative">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{plan.name}</CardTitle>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  {plan.status}
                </Badge>
              </div>
              <div className="mt-4">
                <span className="text-3xl">{plan.rate}</span>
                <span className="text-gray-600 ml-2">{plan.per}</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 mb-4">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="pt-4 border-t">
                <p className="text-sm text-gray-600">{plan.clients} clients on this plan</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Rate Plans</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Plan Name</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Per Unit</TableHead>
                <TableHead>Active Clients</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ratePlans.map((plan) => (
                <TableRow key={plan.id}>
                  <TableCell>{plan.name}</TableCell>
                  <TableCell>{plan.rate}</TableCell>
                  <TableCell>{plan.per}</TableCell>
                  <TableCell>{plan.clients}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={plan.status === 'Active' 
                        ? 'bg-green-50 text-green-700 border-green-200' 
                        : 'bg-gray-50 text-gray-700 border-gray-200'}
                    >
                      {plan.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="ghost" size="sm">View</Button>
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
