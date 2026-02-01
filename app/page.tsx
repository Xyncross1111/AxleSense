'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  LineChart,
  Line,
  ComposedChart,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Download, Filter, Eye } from 'lucide-react'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import {
  generateKPIs,
  generateTimeSeriesData,
  generateSpeedDistribution,
  generateRecentEvents,
  generateVehicleTrends,
  generateDailyTotals,
  generateTollBreakdown,
} from '@/lib/mock-data'

const kpis = generateKPIs()
const timeSeriesData = generateTimeSeriesData(24)
const speedData = generateSpeedDistribution()
const recentEvents = generateRecentEvents()
const vehicleTrends = generateVehicleTrends()
const dailyTotals = generateDailyTotals(14)
const tollBreakdown = generateTollBreakdown(kpis.totalVehiclesToday)
const tollRevenueToday = tollBreakdown.reduce((sum, row) => sum + row.revenue, 0)

const dotStyle = (color: string) => ({
  r: 3.2,
  stroke: 'hsl(var(--foreground))',
  strokeWidth: 1.4,
  fill: color,
})

const tooltipProps = {
  contentStyle: {
    backgroundColor: '#0f1629',
    border: '1px solid hsl(var(--border))',
    borderRadius: '8px',
  },
  labelStyle: { color: '#e5e7eb' },
  itemStyle: { color: '#f8fafc' },
}

const axisTick = { fontSize: 12, fill: 'hsl(var(--muted-foreground))' }
const gridColor = 'hsla(var(--foreground),0.08)'
const chartBg = { backgroundColor: 'rgba(15,22,41,0.06)' }

export default function Page() {
  const [selectedSite, setSelectedSite] = useState('site-a')
  const [selectedLane, setSelectedLane] = useState('all')
  const [dateRange, setDateRange] = useState('today')

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Filter Bar */}
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Filters:</span>
          </div>

          <Select value={selectedSite} onValueChange={setSelectedSite}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="site-a">Site A</SelectItem>
              <SelectItem value="site-b">Site B</SelectItem>
              <SelectItem value="site-c">Site C</SelectItem>
              <SelectItem value="all">All Sites</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedLane} onValueChange={setSelectedLane}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Lanes</SelectItem>
              <SelectItem value="l1">Lane 1</SelectItem>
              <SelectItem value="l2">Lane 2</SelectItem>
              <SelectItem value="l3">Lane 3</SelectItem>
              <SelectItem value="l4">Lane 4</SelectItem>
            </SelectContent>
          </Select>

          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" className="ml-auto gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Vehicles Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {kpis.totalVehiclesToday.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground mt-1">+12% from yesterday</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Vehicles / Hour
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {kpis.vehiclesPerHour}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Peak: 420/h</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Avg Speed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{kpis.avgSpeed} km/h</div>
              <p className="text-xs text-muted-foreground mt-1">+5% faster</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Toll Revenue Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                ₹{tollRevenueToday.toLocaleString('en-IN')}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Axle-based tolls</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Congestion Index
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{kpis.congestionIndex}%</div>
              <p className="text-xs text-muted-foreground mt-1">Moderate traffic</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Heavy Vehicle %
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {kpis.heavyVehiclePercent}%
              </div>
              <p className="text-xs text-muted-foreground mt-1">+3% vs. average</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Avg Axles / Vehicle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {kpis.avgAxlesPerVehicle}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Slight increase</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                License Plate Confidence
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">
                {kpis.licensePlateConfidence}%
              </div>
              <p className="text-xs text-muted-foreground mt-1">+2% vs. yesterday</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Axle Count Confidence
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">
                {kpis.axleCountConfidence}%
              </div>
              <p className="text-xs text-muted-foreground mt-1">+1% vs. yesterday</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                System Health
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">{kpis.systemHealth}%</div>
              <p className="text-xs text-muted-foreground mt-1">All systems online</p>
            </CardContent>
          </Card>
        </div>

        {/* Daily throughput and tolls */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Daily Volume & Toll Revenue (14d)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={320}>
                <ComposedChart data={dailyTotals} style={chartBg}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis dataKey="day" tick={axisTick} stroke={gridColor} />
                  <YAxis yAxisId="left" tick={axisTick} stroke={gridColor} />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tick={axisTick}
                    tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                  />
                  <Tooltip
                    {...tooltipProps}
                    formatter={(value: number, name: string) =>
                      name === 'revenue'
                        ? `₹${value.toLocaleString('en-IN')}`
                        : value.toLocaleString('en-IN')
                    }
                  />
                  <Legend />
                  <Bar
                    yAxisId="left"
                    dataKey="vehicles"
                    name="Vehicles"
                    fill="hsl(var(--chart-3))"
                    radius={[8, 8, 0, 0]}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="revenue"
                    name="Toll Revenue"
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={2.4}
                    dot={dotStyle('hsl(var(--chart-1))')}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Toll Fee Schedule (Mock)</CardTitle>
              <p className="text-sm text-muted-foreground">
                Axle-based tolling with today&apos;s observed mix and revenue projection.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-4 text-xs text-muted-foreground">
                <span>Axles</span>
                <span>Fee</span>
                <span>Volume</span>
                <span className="text-right">Revenue</span>
              </div>
              <div className="space-y-3">
                {tollBreakdown.map((row) => (
                  <div key={row.axles} className="grid grid-cols-4 text-sm items-center">
                    <span className="font-medium text-foreground">{row.axles}</span>
                    <span className="text-muted-foreground">₹{row.fee.toFixed(2)}</span>
                    <span>{row.count.toLocaleString('en-IN')}</span>
                    <span className="text-right font-semibold">₹{row.revenue.toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-sm font-semibold text-foreground border-t border-border pt-3">
                <span>Total</span>
                <span>₹{tollRevenueToday.toLocaleString('en-IN')}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Traffic Volume Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={timeSeriesData} style={chartBg}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis dataKey="time" tick={axisTick} stroke={gridColor} />
                  <YAxis tick={axisTick} stroke={gridColor} />
                  <Tooltip {...tooltipProps} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="vehicles"
                    stroke="hsl(var(--chart-4))"
                    strokeWidth={2.4}
                    dot={dotStyle('hsl(var(--chart-4))')}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Vehicle Type Trends (24h)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={vehicleTrends} style={chartBg}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis dataKey="time" tick={axisTick} stroke={gridColor} />
                  <YAxis tick={axisTick} stroke={gridColor} />
                  <Tooltip {...tooltipProps} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="light"
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={2}
                    dot={dotStyle('hsl(var(--chart-1))')}
                  />
                  <Line
                    type="monotone"
                    dataKey="medium"
                    stroke="hsl(var(--chart-2))"
                    strokeWidth={2}
                    dot={dotStyle('hsl(var(--chart-2))')}
                  />
                  <Line
                    type="monotone"
                    dataKey="heavy"
                    stroke="hsl(var(--chart-3))"
                    strokeWidth={2}
                    dot={dotStyle('hsl(var(--chart-3))')}
                  />
                  <Line
                    type="monotone"
                    dataKey="oversized"
                    stroke="hsl(var(--chart-4))"
                    strokeWidth={2}
                    dot={dotStyle('hsl(var(--chart-4))')}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Speed Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={speedData} style={chartBg}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis dataKey="range" tick={axisTick} stroke={gridColor} />
                  <YAxis tick={axisTick} stroke={gridColor} />
                  <Tooltip {...tooltipProps} />
                  <Bar
                    dataKey="count"
                    fill="hsl(var(--chart-2))"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Traffic Composition (24h)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Light Vehicles', value: '56%', color: 'bg-blue-500' },
                { label: 'Medium Trucks', value: '24%', color: 'bg-cyan-500' },
                { label: 'Heavy Vehicles', value: '16%', color: 'bg-sky-500' },
                { label: 'Oversized', value: '4%', color: 'bg-blue-400' },
              ].map((item) => (
                <div key={item.label} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground">{item.label}</span>
                    <span className="font-semibold text-foreground">{item.value}</span>
                  </div>
                  <div className="w-full bg-muted/30 rounded-full h-2">
                    <div
                      className={`${item.color} h-2 rounded-full`}
                      style={{ width: item.value }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Live Monitoring */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader className="pb-4">
              <CardTitle>Detection Proof (Live Monitoring)</CardTitle>
              <p className="text-sm text-muted-foreground">
                Recent pass-through clip from staging showing live capture and classification.
              </p>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg overflow-hidden border border-border bg-black">
                <AspectRatio ratio={16 / 9}>
                  <video
                    className="w-full h-full object-contain max-h-[320px]"
                    controls
                    muted
                    playsInline
                    poster="/placeholder.jpg"
                  >
                    <source src="/videos/final.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </AspectRatio>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Latest Events Table */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Latest Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border">
                    <TableHead>Time</TableHead>
                    <TableHead>Lane</TableHead>
                    <TableHead>Vehicle Class</TableHead>
                    <TableHead>Axles</TableHead>
                    <TableHead>Speed</TableHead>
                    <TableHead>Confidence</TableHead>
                    <TableHead>Flag</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentEvents.map((event) => (
                    <TableRow key={event.id} className="border-border">
                      <TableCell className="text-sm">{event.time}</TableCell>
                      <TableCell className="text-sm font-medium">{event.lane}</TableCell>
                      <TableCell className="text-sm">{event.vehicleClass}</TableCell>
                      <TableCell className="text-sm">{event.axles}</TableCell>
                      <TableCell className="text-sm">{event.speed} km/h</TableCell>
                      <TableCell className="text-sm">{event.confidence}%</TableCell>
                      <TableCell>
                        {event.flag && (
                          <Badge
                            variant="secondary"
                            className="text-xs"
                          >
                            {event.flag}
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" className="gap-1">
                          <Eye className="w-4 h-4" />
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
