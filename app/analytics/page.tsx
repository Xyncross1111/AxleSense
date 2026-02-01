'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { TrendingUp, Settings2 } from 'lucide-react'
import {
  generateTimeSeriesData,
  generateVehicleClassData,
  generateAxleDistribution,
  generateVehicleTrends,
} from '@/lib/mock-data'

export default function AnalyticsPage() {
  const [compareMode, setCompareMode] = useState(false)
  const timeSeriesData = generateTimeSeriesData(24)
  const vehicleClassData = generateVehicleClassData()
  const axleData = generateAxleDistribution()
  const vehicleTrends = generateVehicleTrends()

  const tooltipProps = {
    contentStyle: {
      backgroundColor: '#0f1629',
      border: '1px solid hsl(var(--border))',
      borderRadius: '8px',
    },
    labelStyle: { color: '#e5e7eb' },
    itemStyle: { color: '#f8fafc' },
  }

  const lprConfidenceData = vehicleTrends.map((point, index) => {
    const base = 92.5 + Math.sin(index / 2.5) * 2 + (index % 3) * 0.4
    return { time: point.time, lpr: Math.min(99, Math.round(base * 10) / 10) }
  })

  const dotStyle = (color: string) => ({
    r: 3.2,
    stroke: 'hsl(var(--foreground))',
    strokeWidth: 1.4,
    fill: color,
  })

  const axisTick = { fontSize: 12, fill: 'hsl(var(--muted-foreground))' }
  const gridColor = 'hsla(var(--foreground),0.08)'
  const chartBg = { backgroundColor: 'rgba(15,22,41,0.06)' }

  const COLORS = ['#06b6d4', '#3b82f6', '#0ea5e9', '#06d6d4', '#38bdf8']

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <Button
            variant={compareMode ? 'default' : 'outline'}
            onClick={() => setCompareMode(!compareMode)}
            className="gap-2"
          >
            <TrendingUp className="w-4 h-4" />
            {compareMode ? 'Comparing' : 'Compare'} Period
          </Button>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="traffic-flow" className="w-full">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="traffic-flow">Traffic Flow</TabsTrigger>
            <TabsTrigger value="vehicle-classification">Classification</TabsTrigger>
            <TabsTrigger value="axle-analytics">Axle Analytics</TabsTrigger>
            <TabsTrigger value="confidence-metrics">Detection Confidence</TabsTrigger>
          </TabsList>

          {/* Traffic Flow Tab */}
          <TabsContent value="traffic-flow" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Traffic Volume Trend</CardTitle>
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
                        stroke="hsl(var(--chart-1))"
                        strokeWidth={2.6}
                        dot={dotStyle('hsl(var(--chart-1))')}
                        activeDot={dotStyle('hsl(var(--chart-1))')}
                        name="Total Vehicles"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Occupancy & Peak Hours</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    {
                      label: 'Off-Peak (0-6h)',
                      occupancy: 15,
                      vehicles: 1240,
                    },
                    {
                      label: 'Morning Rush (6-9h)',
                      occupancy: 78,
                      vehicles: 6420,
                    },
                    {
                      label: 'Mid-Day (9-17h)',
                      occupancy: 45,
                      vehicles: 3680,
                    },
                    {
                      label: 'Evening Rush (17-20h)',
                      occupancy: 82,
                      vehicles: 6890,
                    },
                    {
                      label: 'Night (20-24h)',
                      occupancy: 22,
                      vehicles: 1540,
                    },
                  ].map((period) => (
                    <div key={period.label} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground font-medium">{period.label}</span>
                        <span className="text-muted-foreground">{period.vehicles} vehicles</span>
                      </div>
                      <div className="w-full bg-muted/30 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-chart-1 to-chart-2 h-3 rounded-full"
                          style={{ width: `${period.occupancy}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Vehicle Classification Tab */}
          <TabsContent value="vehicle-classification" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Vehicle Class Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart style={chartBg}>
                      <Pie
                        data={vehicleClassData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {vehicleClassData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip {...tooltipProps} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Classification Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {vehicleClassData.map((item, index) => (
                      <div key={item.name} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: COLORS[index % COLORS.length] }}
                            />
                            <span className="text-sm font-medium text-foreground">
                              {item.name}
                            </span>
                          </div>
                          <Badge variant="secondary">{item.value.toLocaleString()}</Badge>
                        </div>
                        <div className="w-full bg-muted/30 rounded-full h-2">
                          <div
                            className="h-2 rounded-full"
                            style={{
                              backgroundColor: COLORS[index % COLORS.length],
                              width: `${(item.value / 8000) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Axle Analytics Tab */}
          <TabsContent value="axle-analytics" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Axle Count Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={axleData} style={chartBg}>
                      <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                      <XAxis dataKey="axles" tick={axisTick} stroke={gridColor} />
                      <YAxis tick={axisTick} stroke={gridColor} />
                      <Tooltip {...tooltipProps} />
                      <Bar dataKey="count" fill="hsl(var(--chart-3))" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Axle Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {axleData.map((item) => (
                    <div key={item.axles} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                      <div>
                        <p className="font-semibold text-foreground">{item.axles} Axles</p>
                        <p className="text-xs text-muted-foreground">
                          {((item.count / 8470) * 100).toFixed(1)}% of total
                        </p>
                      </div>
                      <p className="text-lg font-bold text-accent">{item.count}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Axle Count Trend (7 Days)</CardTitle>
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
                        name="Total Axle Reads"
                        stroke="hsl(var(--chart-1))"
                        strokeWidth={2.4}
                        dot={dotStyle('hsl(var(--chart-1))')}
                        activeDot={dotStyle('hsl(var(--chart-1))')}
                      />
                      <Line
                        type="monotone"
                        dataKey="heavy"
                        name="Heavy Axles"
                        stroke="hsl(var(--chart-3))"
                        strokeWidth={2.4}
                        dot={dotStyle('hsl(var(--chart-3))')}
                        activeDot={dotStyle('hsl(var(--chart-3))')}
                      />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Detection Confidence Tab */}
          <TabsContent value="confidence-metrics" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>License Plate Recognition Confidence</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={lprConfidenceData} style={chartBg}>
                      <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                      <XAxis dataKey="time" tick={axisTick} stroke={gridColor} />
                      <YAxis domain={[85, 100]} tick={axisTick} stroke={gridColor} />
                      <Tooltip {...tooltipProps} />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="lpr"
                        stroke="hsl(var(--chart-1))"
                        strokeWidth={2.4}
                        dot={dotStyle('hsl(var(--chart-1))')}
                        activeDot={dotStyle('hsl(var(--chart-1))')}
                        name="LPR Confidence"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Detection Confidence Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground">Vehicle Classification</span>
                      <span className="font-semibold text-accent">96.4%</span>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-3">
                      <div className="bg-accent h-3 rounded-full" style={{ width: '96.4%' }} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground">License Plate Recognition</span>
                      <span className="font-semibold text-chart-1">94.2%</span>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-3">
                      <div className="bg-chart-1 h-3 rounded-full" style={{ width: '94.2%' }} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground">Axle Count Detection</span>
                      <span className="font-semibold text-chart-2">92.8%</span>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-3">
                      <div className="bg-chart-2 h-3 rounded-full" style={{ width: '92.8%' }} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground">Speed Measurement</span>
                      <span className="font-semibold text-chart-3">98.1%</span>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-3">
                      <div className="bg-chart-3 h-3 rounded-full" style={{ width: '98.1%' }} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Confidence Distribution by Vehicle Type</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {[
                    { type: 'Light Vehicles', lpr: 97.2, axle: 96.8, speed: 98.5 },
                    { type: 'Medium Trucks', lpr: 94.1, axle: 93.2, speed: 97.8 },
                    { type: 'Heavy Trucks', lpr: 92.4, axle: 90.5, speed: 97.2 },
                    { type: 'Oversized', lpr: 88.6, axle: 86.2, speed: 96.1 },
                  ].map((item) => (
                    <div key={item.type} className="space-y-2">
                      <p className="font-semibold text-foreground text-sm">{item.type}</p>
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">LPR</p>
                          <div className="w-full bg-muted/30 rounded h-2">
                            <div
                              className="bg-chart-1 h-2 rounded"
                              style={{ width: `${item.lpr}%` }}
                            />
                          </div>
                          <p className="text-xs font-medium text-foreground mt-1">{item.lpr}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Axle</p>
                          <div className="w-full bg-muted/30 rounded h-2">
                            <div
                              className="bg-chart-2 h-2 rounded"
                              style={{ width: `${item.axle}%` }}
                            />
                          </div>
                          <p className="text-xs font-medium text-foreground mt-1">{item.axle}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Speed</p>
                          <div className="w-full bg-muted/30 rounded h-2">
                            <div
                              className="bg-chart-3 h-2 rounded"
                              style={{ width: `${item.speed}%` }}
                            />
                          </div>
                          <p className="text-xs font-medium text-foreground mt-1">{item.speed}%</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
