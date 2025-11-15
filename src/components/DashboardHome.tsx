import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Phone, Cloud, MessageSquare, DollarSign, Users, TrendingUp } from 'lucide-react';

export function DashboardHome() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome to your Business ERP System</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Revenue</CardTitle>
            <DollarSign className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">$48,392</div>
            <p className="text-xs text-gray-600 mt-1">+12.5% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Active Clients</CardTitle>
            <Users className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">143</div>
            <p className="text-xs text-gray-600 mt-1">+8 new this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">VoIP Minutes</CardTitle>
            <Phone className="w-4 h-4 text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">24,891</div>
            <p className="text-xs text-gray-600 mt-1">Monthly usage</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Microsoft Licenses</CardTitle>
            <Cloud className="w-4 h-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">287</div>
            <p className="text-xs text-gray-600 mt-1">Active subscriptions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Pending Queries</CardTitle>
            <MessageSquare className="w-4 h-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">12</div>
            <p className="text-xs text-gray-600 mt-1">Require attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Growth Rate</CardTitle>
            <TrendingUp className="w-4 h-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">+18.2%</div>
            <p className="text-xs text-gray-600 mt-1">Year over year</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: 'New VoIP invoice generated', time: '2 hours ago', status: 'success' },
                { action: 'Microsoft license renewed', time: '4 hours ago', status: 'success' },
                { action: 'Client query resolved', time: '6 hours ago', status: 'info' },
                { action: 'Payment received', time: '1 day ago', status: 'success' },
              ].map((activity, index) => (
                <div key={index} className="flex items-start gap-3 pb-3 border-b last:border-0">
                  <div className={`w-2 h-2 mt-2 rounded-full ${
                    activity.status === 'success' ? 'bg-green-500' : 'bg-blue-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-4 border rounded-lg hover:bg-gray-50 transition-colors text-left">
                <Phone className="w-5 h-5 text-indigo-600 mb-2" />
                <p className="text-sm">Generate VoIP Invoice</p>
              </button>
              <button className="p-4 border rounded-lg hover:bg-gray-50 transition-colors text-left">
                <Cloud className="w-5 h-5 text-orange-600 mb-2" />
                <p className="text-sm">Add License</p>
              </button>
              <button className="p-4 border rounded-lg hover:bg-gray-50 transition-colors text-left">
                <MessageSquare className="w-5 h-5 text-blue-600 mb-2" />
                <p className="text-sm">View Queries</p>
              </button>
              <button className="p-4 border rounded-lg hover:bg-gray-50 transition-colors text-left">
                <Users className="w-5 h-5 text-green-600 mb-2" />
                <p className="text-sm">Add Client</p>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}