import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { MessageSquare, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';

export function ClientQueries() {
  const [queries] = useState([
    { 
      id: 'Q-001', 
      client: 'Acme Corp', 
      subject: 'VoIP call quality issues',
      category: 'VoIP',
      priority: 'High',
      status: 'Open',
      date: '2025-11-14',
      assignedTo: 'John Doe'
    },
    { 
      id: 'Q-002', 
      client: 'Tech Solutions', 
      subject: 'Microsoft license activation problem',
      category: 'Microsoft',
      priority: 'Medium',
      status: 'In Progress',
      date: '2025-11-13',
      assignedTo: 'Jane Smith'
    },
    { 
      id: 'Q-003', 
      client: 'Global Industries', 
      subject: 'Invoice discrepancy',
      category: 'Billing',
      priority: 'High',
      status: 'Open',
      date: '2025-11-12',
      assignedTo: 'Mike Johnson'
    },
    { 
      id: 'Q-004', 
      client: 'StartUp Inc', 
      subject: 'Request for additional VoIP minutes',
      category: 'VoIP',
      priority: 'Low',
      status: 'Resolved',
      date: '2025-11-10',
      assignedTo: 'John Doe'
    },
    { 
      id: 'Q-005', 
      client: 'Enterprise Co', 
      subject: 'Azure subscription upgrade',
      category: 'Microsoft',
      priority: 'Medium',
      status: 'In Progress',
      date: '2025-11-09',
      assignedTo: 'Sarah Williams'
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'In Progress':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'Resolved':
        return 'bg-green-50 text-green-700 border-green-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Medium':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'Low':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const statusCounts = {
    open: queries.filter(q => q.status === 'Open').length,
    inProgress: queries.filter(q => q.status === 'In Progress').length,
    resolved: queries.filter(q => q.status === 'Resolved').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Client Queries</h1>
          <p className="text-gray-600">Manage and respond to client inquiries</p>
        </div>
        <Button>
          New Query
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Queries</CardTitle>
            <MessageSquare className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{queries.length}</div>
            <p className="text-xs text-gray-600 mt-1">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Open</CardTitle>
            <AlertCircle className="w-4 h-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-red-600">{statusCounts.open}</div>
            <p className="text-xs text-gray-600 mt-1">Require attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">In Progress</CardTitle>
            <Clock className="w-4 h-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-yellow-600">{statusCounts.inProgress}</div>
            <p className="text-xs text-gray-600 mt-1">Being handled</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Resolved</CardTitle>
            <CheckCircle className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">{statusCounts.resolved}</div>
            <p className="text-xs text-gray-600 mt-1">Completed</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Query List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Query ID</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {queries.map((query) => (
                <TableRow key={query.id}>
                  <TableCell>{query.id}</TableCell>
                  <TableCell>{query.client}</TableCell>
                  <TableCell className="max-w-xs">{query.subject}</TableCell>
                  <TableCell>{query.category}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getPriorityColor(query.priority)}>
                      {query.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(query.status)}>
                      {query.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{query.date}</TableCell>
                  <TableCell>{query.assignedTo}</TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">View</Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Query Details - {query.id}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>Client</Label>
                              <p className="mt-1">{query.client}</p>
                            </div>
                            <div>
                              <Label>Date</Label>
                              <p className="mt-1">{query.date}</p>
                            </div>
                            <div>
                              <Label>Category</Label>
                              <p className="mt-1">{query.category}</p>
                            </div>
                            <div>
                              <Label>Priority</Label>
                              <Badge variant="outline" className={getPriorityColor(query.priority)}>
                                {query.priority}
                              </Badge>
                            </div>
                          </div>
                          <div>
                            <Label>Subject</Label>
                            <p className="mt-1">{query.subject}</p>
                          </div>
                          <div>
                            <Label>Description</Label>
                            <p className="mt-1 text-gray-600">
                              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Client is experiencing issues with the service.
                            </p>
                          </div>
                          <div>
                            <Label>Response</Label>
                            <Textarea placeholder="Type your response here..." className="mt-1" />
                          </div>
                          <div className="flex gap-2 justify-end">
                            <Button variant="outline">Update Status</Button>
                            <Button>Send Response</Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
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
