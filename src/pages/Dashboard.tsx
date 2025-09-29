import React, { useState } from 'react';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { RevenueChart } from '@/components/dashboard/RevenueChart';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useBusinessContext } from '@/contexts/BusinessContext';
import {
  DollarSign,
  ShoppingCart,
  Users,
  AlertTriangle,
  TrendingUp,
  Calendar,
  Package,
  Scissors,
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { selectedBusiness } = useBusinessContext();
  const [timeframe, setTimeframe] = useState<'daily' | 'weekly' | 'monthly'>('weekly');

  // Mock data - in real app, this would come from Supabase
  const revenueData = [
    { name: 'Mon', total: 45000, triplek: 25000, swan: 20000 },
    { name: 'Tue', total: 52000, triplek: 30000, swan: 22000 },
    { name: 'Wed', total: 48000, triplek: 28000, swan: 20000 },
    { name: 'Thu', total: 61000, triplek: 35000, swan: 26000 },
    { name: 'Fri', total: 55000, triplek: 32000, swan: 23000 },
    { name: 'Sat', total: 67000, triplek: 40000, swan: 27000 },
    { name: 'Sun', total: 43000, triplek: 25000, swan: 18000 },
  ];

  const recentSales = [
    {
      id: '1',
      business: 'TrippleK',
      customer: 'John Doe',
      amount: 1500,
      barber: 'Mike Johnson',
      time: '2 hours ago',
      type: 'service'
    },
    {
      id: '2',
      business: 'Swan',
      customer: 'ABC Hotel',
      amount: 25000,
      agent: 'Sarah Wilson',
      time: '3 hours ago',
      type: 'product'
    },
    {
      id: '3',
      business: 'TrippleK',
      customer: 'Peter Smith',
      amount: 800,
      barber: 'David Brown',
      time: '5 hours ago',
      type: 'service'
    },
  ];

  const lowStockItems = [
    { name: '20L Water Bottles', current: 5, threshold: 10 },
    { name: '5L Water Bottles', current: 12, threshold: 20 },
    { name: 'Hair Gel', current: 2, threshold: 5 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your business performance
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={timeframe} onValueChange={(value: any) => setTimeframe(value)}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Calendar className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Revenue"
          value={`KSh ${(371000).toLocaleString()}`}
          icon={DollarSign}
          trend={{ value: 12.5, isPositive: true }}
        />
        <StatsCard
          title="Total Sales"
          value="284"
          icon={ShoppingCart}
          trend={{ value: 8.2, isPositive: true }}
        />
        <StatsCard
          title="Active Staff"
          value="12"
          icon={Users}
          trend={{ value: 2.1, isPositive: true }}
        />
        <StatsCard
          title="Low Stock Alerts"
          value={lowStockItems.length}
          icon={AlertTriangle}
          className={lowStockItems.length > 0 ? 'border-warning' : ''}
        />
      </div>

      {/* Revenue Chart */}
      <RevenueChart data={revenueData} timeframe={timeframe} />

      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Sales */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Sales</CardTitle>
            <CardDescription>Latest transactions across all businesses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentSales.map((sale) => (
                <div key={sale.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                      sale.business === 'TrippleK' ? 'bg-triplek text-triplek-foreground' : 'bg-swan text-swan-foreground'
                    }`}>
                      {sale.business === 'TrippleK' ? <Scissors className="h-4 w-4" /> : <Package className="h-4 w-4" />}
                    </div>
                    <div>
                      <p className="font-medium">{sale.customer}</p>
                      <p className="text-sm text-muted-foreground">
                        {sale.business} • {sale.barber || sale.agent}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">KSh {sale.amount.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">{sale.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Low Stock Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              Low Stock Alerts
            </CardTitle>
            <CardDescription>Items that need restocking</CardDescription>
          </CardHeader>
          <CardContent>
            {lowStockItems.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                All items are well stocked
              </p>
            ) : (
              <div className="space-y-3">
                {lowStockItems.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-warning/20 rounded-lg bg-warning/5">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Current: {item.current} • Threshold: {item.threshold}
                      </p>
                    </div>
                    <Badge variant="outline" className="border-warning text-warning">
                      Low Stock
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};