import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';

export function MicrosoftLicenses() {
  const licenses = [
    { product: 'Microsoft 365 Business Standard', total: 100, used: 87, available: 13, cost: '$12.50', status: 'Active' },
    { product: 'Microsoft 365 E5', total: 50, used: 45, available: 5, cost: '$35.00', status: 'Active' },
    { product: 'Azure Active Directory Premium', total: 75, used: 62, available: 13, cost: '$6.00', status: 'Active' },
    { product: 'Dynamics 365 Sales', total: 30, used: 28, available: 2, cost: '$65.00', status: 'Active' },
    { product: 'Power BI Pro', total: 32, used: 21, available: 11, cost: '$10.00', status: 'Active' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Microsoft Licenses</h1>
          <p className="text-gray-600">Manage and track license allocation</p>
        </div>
        <Button>
          Purchase Licenses
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Total Licenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">287</div>
            <p className="text-xs text-gray-600 mt-1">Across all products</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">In Use</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">243</div>
            <p className="text-xs text-gray-600 mt-1">84.7% utilization</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Available</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-blue-600">44</div>
            <p className="text-xs text-gray-600 mt-1">Ready to assign</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>License Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Used</TableHead>
                <TableHead>Available</TableHead>
                <TableHead>Utilization</TableHead>
                <TableHead>Cost per User</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {licenses.map((license, index) => {
                const utilization = (license.used / license.total) * 100;
                return (
                  <TableRow key={index}>
                    <TableCell className="max-w-xs">{license.product}</TableCell>
                    <TableCell>{license.total}</TableCell>
                    <TableCell>{license.used}</TableCell>
                    <TableCell>{license.available}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={utilization} className="w-20" />
                        <span className="text-xs text-gray-600">{utilization.toFixed(0)}%</span>
                      </div>
                    </TableCell>
                    <TableCell>{license.cost}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        {license.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
