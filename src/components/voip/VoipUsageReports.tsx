import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export function VoipUsageReports() {
  const usageData = [
    { month: 'Jun', minutes: 18500, cost: 5125 },
    { month: 'Jul', minutes: 20300, cost: 5615 },
    { month: 'Aug', minutes: 22100, cost: 6110 },
    { month: 'Sep', minutes: 21800, cost: 6025 },
    { month: 'Oct', minutes: 23400, cost: 6470 },
    { month: 'Nov', minutes: 24891, cost: 6892 },
  ];

  const topClients = [
    { client: 'Enterprise Co', minutes: 4520, percentage: 18.2 },
    { client: 'Acme Corp', minutes: 3890, percentage: 15.6 },
    { client: 'Global Industries', minutes: 3125, percentage: 12.5 },
    { client: 'Tech Solutions', minutes: 2840, percentage: 11.4 },
    { client: 'StartUp Inc', minutes: 2015, percentage: 8.1 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">VoIP Usage Reports</h1>
        <p className="text-gray-600">Track and analyze VoIP usage patterns</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Usage Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="minutes" stroke="#4F46E5" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="cost" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Clients by Usage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topClients.map((client, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">{client.client}</span>
                  <span className="text-sm">{client.minutes.toLocaleString()} mins ({client.percentage}%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-indigo-600 h-2 rounded-full transition-all"
                    style={{ width: `${client.percentage * 5}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
