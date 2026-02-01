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
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { AlertTriangle, TrendingUp, Camera, Zap, AlertCircle } from 'lucide-react'
import { generateTimeSeriesData, generateIncidents } from '@/lib/mock-data'

export default function InfrastructurePage() {
  const [incidentFilter, setIncidentFilter] = useState('all')
  const timeSeriesData = generateTimeSeriesData(24)
  const incidents = generateIncidents()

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

  const infraMetrics = [
    {
      label: 'Pavement Stress Monitoring',
      value: '7.2',
      unit: '/10',
      icon: <Zap className="w-6 h-6" />,
      color: 'text-yellow-500',
      trend: '+0.3',
    },
    {
      label: 'Heavy Vehicle Count (24h)',
      value: '1,847',
      unit: 'vehicles',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'text-primary',
      trend: '+12%',
    },
    {
      label: 'Anomalous Configurations',
      value: '24',
      unit: 'detected',
      icon: <AlertTriangle className="w-6 h-6" />,
      color: 'text-orange-500',
      trend: '+3%',
    },
    {
      label: 'System Detection Rate',
      value: '96.4',
      unit: '%',
      icon: <Camera className="w-6 h-6" />,
      color: 'text-accent',
      trend: '+1.2%',
    },
  ]

  const filteredIncidents =
    incidentFilter === 'all'
      ? incidents
      : incidents.filter((inc) => inc.type.toLowerCase().includes(incidentFilter))

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <h1 className="text-3xl font-bold text-foreground">Infrastructure Monitoring</h1>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {infraMetrics.map((metric) => (
            <Card key={metric.label} className="bg-card border-border">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {metric.label}
                  </CardTitle>
                  <div className={metric.color}>{metric.icon}</div>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-foreground">{metric.value}</span>
                  <span className="text-sm text-muted-foreground">{metric.unit}</span>
                </div>
                <p
                  className={`text-xs font-medium ${
                    metric.trend === 'Normal' ? 'text-muted-foreground' : 'text-accent'
                  }`}
                >
                  {metric.trend}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Heavy Axle Events Over Time</CardTitle>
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
                    dataKey="heavy"
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={2.4}
                    dot={{ r: 3, stroke: 'hsl(var(--foreground))', strokeWidth: 1.4, fill: 'hsl(var(--chart-1))' }}
                    name="Heavy Vehicles"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Pavement Stress Index Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={timeSeriesData} style={chartBg}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis dataKey="time" tick={axisTick} stroke={gridColor} />
                  <YAxis tick={axisTick} stroke={gridColor} />
                  <Tooltip {...tooltipProps} />
                  <Bar dataKey="heavy" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Incidents Table */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Infrastructure Incidents</CardTitle>
              <Select value={incidentFilter} onValueChange={setIncidentFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="oversized">Oversized</SelectItem>
                  <SelectItem value="unusual">Unusual Config</SelectItem>
                  <SelectItem value="detection">Detection Issues</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border">
                    <TableHead>Incident Type</TableHead>
                    <TableHead>License Plate</TableHead>
                    <TableHead>Axles</TableHead>
                    <TableHead>Confidence</TableHead>
                    <TableHead>Lane</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredIncidents.map((incident) => (
                    <TableRow key={incident.id} className="border-border">
                      <TableCell className="font-medium text-foreground">
                        {incident.type}
                      </TableCell>
                      <TableCell className="text-sm font-mono">{incident.licensePlate}</TableCell>
                      <TableCell className="text-sm">{incident.axles}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-8 bg-muted/30 rounded h-1">
                            <div
                              className="bg-accent h-1 rounded"
                              style={{ width: `${incident.confidence}%` }}
                            />
                          </div>
                          <span className="text-xs">{incident.confidence}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{incident.lane}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            incident.severity === 'critical'
                              ? 'destructive'
                              : incident.severity === 'high'
                                ? 'default'
                                : 'secondary'
                          }
                          className="text-xs"
                        >
                          {incident.severity.charAt(0).toUpperCase() + incident.severity.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Select defaultValue={incident.status.toLowerCase().replace(' ', '-')}>
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="open">Open</SelectItem>
                            <SelectItem value="investigating">Investigating</SelectItem>
                            <SelectItem value="closed">Closed</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {incident.timestamp}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Infrastructure Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Load Distribution Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  section: 'Lane 1',
                  load: '245',
                  capacity: '300',
                  percentage: 81,
                },
                {
                  section: 'Lane 2',
                  load: '198',
                  capacity: '300',
                  percentage: 66,
                },
                {
                  section: 'Lane 3',
                  load: '267',
                  capacity: '300',
                  percentage: 89,
                },
                {
                  section: 'Lane 4',
                  load: '137',
                  capacity: '300',
                  percentage: 45,
                },
              ].map((item) => (
                <div key={item.section} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground font-medium">{item.section}</span>
                    <span className="text-muted-foreground">
                      {item.load}T / {item.capacity}T
                    </span>
                  </div>
                  <div className="w-full bg-muted/30 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        item.percentage > 85
                          ? 'bg-destructive'
                          : item.percentage > 70
                            ? 'bg-yellow-500'
                            : 'bg-accent'
                      }`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Maintenance Alerts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                {
                  alert: 'High Vibration Detected',
                  location: 'Bridge Approach - Lane 3',
                  priority: 'high',
                },
                {
                  alert: 'Pothole Detected',
                  location: 'Lane 1 - km 42.3',
                  priority: 'medium',
                },
                {
                  alert: 'Drainage Issue',
                  location: 'Lane 2 - km 43.1',
                  priority: 'low',
                },
                {
                  alert: 'Joint Separation',
                  location: 'Bridge Section - Lane 4',
                  priority: 'high',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-3 border border-border rounded-lg bg-muted/20 space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-sm text-foreground">{item.alert}</p>
                      <p className="text-xs text-muted-foreground mt-1">{item.location}</p>
                    </div>
                    <Badge
                      variant={
                        item.priority === 'high'
                          ? 'destructive'
                          : item.priority === 'medium'
                            ? 'secondary'
                            : 'outline'
                      }
                      className="text-xs"
                    >
                      {item.priority}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
