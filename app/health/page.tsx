'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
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
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { AlertCircle, Wifi as WiFi, Gauge, Database, Signal, Activity, RefreshCw } from 'lucide-react'
import { generateCameraData, generateTimeSeriesData } from '@/lib/mock-data'

export default function HealthPage() {
  const [cameraRestarting, setCameraRestarting] = useState<number | null>(null)
  const cameraData = generateCameraData()
  const timeSeriesData = generateTimeSeriesData(24)
  const responseTimeData = timeSeriesData.map((point, index) => ({
    time: point.time,
    response: Math.max(110, Math.round(140 + Math.sin(index / 3) * 25 + (index % 5) * 6)),
  }))

  const tooltipProps = {
    contentStyle: {
      backgroundColor: '#0f1629',
      border: '1px solid hsl(var(--border))',
      borderRadius: '8px',
    },
    labelStyle: { color: '#e5e7eb' },
    itemStyle: { color: '#f8fafc' },
  }

  const dotStyle = (color: string) => ({
    r: 3,
    stroke: 'hsl(var(--foreground))',
    strokeWidth: 1.4,
    fill: color,
  })

  const axisTick = { fontSize: 12, fill: 'hsl(var(--muted-foreground))' }
  const gridColor = 'hsla(var(--foreground),0.08)'
  const chartBg = { backgroundColor: 'rgba(15,22,41,0.06)' }

  // Generate uptime data (7 days)
  const uptimeData = [
    { day: 'Mon', uptime: 99.9 },
    { day: 'Tue', uptime: 99.8 },
    { day: 'Wed', uptime: 99.95 },
    { day: 'Thu', uptime: 99.7 },
    { day: 'Fri', uptime: 99.85 },
    { day: 'Sat', uptime: 99.9 },
    { day: 'Sun', uptime: 99.6 },
  ]

  const alerts = [
    {
      id: 1,
      type: 'Glare Detected',
      camera: 'Highway-01-North',
      severity: 'medium',
      time: '10:32 AM',
    },
    {
      id: 2,
      type: 'Low Visibility',
      camera: 'Highway-02-South',
      severity: 'high',
      time: '09:15 AM',
    },
    {
      id: 3,
      type: 'FPS Drop',
      camera: 'Highway-02-South',
      severity: 'medium',
      time: '08:45 AM',
    },
    {
      id: 4,
      type: 'Offline Camera',
      camera: 'Highway-03-North',
      severity: 'critical',
      time: '07:20 AM',
    },
  ]

  const systemMetrics = [
    {
      label: 'System Uptime',
      value: '99.8',
      unit: '%',
      icon: <Activity className="w-6 h-6" />,
      color: 'text-accent',
    },
    {
      label: 'Avg Response Time',
      value: '145',
      unit: 'ms',
      icon: <Gauge className="w-6 h-6" />,
      color: 'text-blue-500',
    },
    {
      label: 'Cameras Online',
      value: '4',
      unit: '/ 5',
      icon: <WiFi className="w-6 h-6" />,
      color: 'text-cyan-500',
    },
    {
      label: 'Storage Usage',
      value: '68',
      unit: '%',
      icon: <Database className="w-6 h-6" />,
      color: 'text-orange-500',
    },
  ]

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <h1 className="text-3xl font-bold text-foreground">System Health</h1>

        {/* System Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {systemMetrics.map((metric) => (
            <Card key={metric.label} className="bg-card border-border">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {metric.label}
                  </CardTitle>
                  <div className={metric.color}>{metric.icon}</div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-foreground">{metric.value}</span>
                  <span className="text-sm text-muted-foreground">{metric.unit}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>System Uptime (7 Days)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={uptimeData} style={chartBg}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis dataKey="day" tick={axisTick} stroke={gridColor} />
                  <YAxis domain={[99, 100]} tick={axisTick} stroke={gridColor} />
                  <Tooltip
                    {...tooltipProps}
                    formatter={(value: number) => `${value.toFixed(2)}%`}
                  />
                  <Area
                    type="monotone"
                    dataKey="uptime"
                    stroke="hsl(var(--chart-1))"
                    fill="hsl(var(--chart-1))"
                    fillOpacity={0.2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Response Time Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={responseTimeData} style={chartBg}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis dataKey="time" tick={axisTick} stroke={gridColor} />
                  <YAxis tick={axisTick} stroke={gridColor} />
                  <Tooltip {...tooltipProps} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="response"
                    stroke="hsl(var(--chart-2))"
                    strokeWidth={2.2}
                    dot={dotStyle('hsl(var(--chart-2))')}
                    name="Response Time (ms)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Alerts Panel */}
        <Card className="bg-card border-border border-destructive/30">
          <CardHeader className="bg-destructive/5">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-destructive" />
              <CardTitle>Active Alerts</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className="p-4 flex items-center justify-between hover:bg-muted/20 transition"
                >
                  <div className="space-y-1">
                    <p className="font-medium text-foreground">{alert.type}</p>
                    <p className="text-sm text-muted-foreground">{alert.camera}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">{alert.time}</span>
                    <Badge
                      variant={
                        alert.severity === 'critical'
                          ? 'destructive'
                          : alert.severity === 'high'
                            ? 'default'
                            : 'secondary'
                      }
                      className="text-xs"
                    >
                      {alert.severity}
                    </Badge>
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Camera Status Table with Advanced Controls */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Camera Status & Controls</CardTitle>
              <div className="text-xs text-muted-foreground">
                Online: {cameraData.filter((c) => c.status === 'online').length} / {cameraData.length}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border">
                    <TableHead>Camera Name</TableHead>
                    <TableHead>Site</TableHead>
                    <TableHead>Lane</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>FPS</TableHead>
                    <TableHead>Last Heartbeat</TableHead>
                    <TableHead>Storage</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cameraData.map((camera) => (
                    <TableRow key={camera.id} className="border-border">
                      <TableCell className="font-medium text-foreground">
                        {camera.name}
                      </TableCell>
                      <TableCell className="text-sm">{camera.site}</TableCell>
                      <TableCell className="text-sm">{camera.lane}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              camera.status === 'online'
                                ? 'bg-accent animate-pulse'
                                : camera.status === 'degraded'
                                  ? 'bg-yellow-500'
                                  : 'bg-destructive'
                            }`}
                          />
                          <Badge
                            variant={
                              camera.status === 'online'
                                ? 'secondary'
                                : camera.status === 'degraded'
                                  ? 'secondary'
                                  : 'destructive'
                            }
                            className="text-xs"
                          >
                            {camera.status.charAt(0).toUpperCase() + camera.status.slice(1)}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{camera.fps}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {camera.lastHeartbeat}
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{camera.storage}%</span>
                          </div>
                          <div className="w-16 bg-muted/30 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                camera.storage > 85
                                  ? 'bg-destructive'
                                  : camera.storage > 70
                                    ? 'bg-yellow-500'
                                    : 'bg-accent'
                              }`}
                              style={{ width: `${camera.storage}%` }}
                            />
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-1"
                          onClick={() => {
                            setCameraRestarting(camera.id)
                            setTimeout(() => setCameraRestarting(null), 2000)
                          }}
                          disabled={cameraRestarting === camera.id}
                        >
                          <RefreshCw className={`w-4 h-4 ${cameraRestarting === camera.id ? 'animate-spin' : ''}`} />
                          {cameraRestarting === camera.id ? 'Restarting...' : 'Restart'}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Camera Detailed Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Storage & System Logs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cameraData.map((camera) => (
                <div key={camera.id} className="p-3 bg-muted/20 rounded-lg space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-sm text-foreground">{camera.name}</p>
                      <p className="text-xs text-muted-foreground">{camera.site} - {camera.lane}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {camera.fps} FPS
                    </Badge>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Storage Used:</span>
                      <span className="font-medium text-foreground">{camera.storage}%</span>
                    </div>
                    <div className="w-full bg-muted/30 rounded h-1.5">
                      <div
                        className={`h-1.5 rounded ${
                          camera.storage > 85
                            ? 'bg-destructive'
                            : camera.storage > 70
                              ? 'bg-yellow-500'
                              : 'bg-accent'
                        }`}
                        style={{ width: `${camera.storage}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-muted-foreground pt-1">
                      <span>Last Heartbeat:</span>
                      <span className="font-mono">{camera.lastHeartbeat}</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Camera Maintenance Schedule</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cameraData.map((camera) => (
                <div key={camera.id} className="p-3 bg-muted/20 rounded-lg">
                  <p className="font-semibold text-sm text-foreground mb-2">{camera.name}</p>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Last Restart:</span>
                      <span className="font-mono">2 days ago</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Last Calibration:</span>
                      <span className="font-mono">1 week ago</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Firmware Version:</span>
                      <span className="font-mono">v2.4.1</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button size="xs" variant="outline" className="text-xs bg-transparent">
                        Calibrate
                      </Button>
                      <Button size="xs" variant="outline" className="text-xs bg-transparent">
                        Download Logs
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* System Status Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>System Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'API Gateway', status: 'online' },
                { label: 'Detection Engine', status: 'online' },
                { label: 'Classification Model', status: 'online' },
                { label: 'License Plate Recognition', status: 'online' },
                { label: 'Data Storage', status: 'online' },
                { label: 'Backup System', status: 'online' },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-sm text-foreground">{item.label}</span>
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        item.status === 'online'
                          ? 'bg-accent'
                          : item.status === 'degraded'
                            ? 'bg-yellow-500'
                            : 'bg-destructive'
                      }`}
                    />
                    <Badge
                      variant={
                        item.status === 'online'
                          ? 'secondary'
                          : item.status === 'degraded'
                            ? 'secondary'
                            : 'destructive'
                      }
                      className="text-xs"
                    >
                      {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Avg Detection Latency', value: '45ms' },
                { label: 'Peak Load Capacity', value: '2,400 vehicles/h' },
                { label: 'Current Load', value: '312 vehicles/h' },
                { label: 'Memory Usage', value: '64%' },
                { label: 'CPU Usage', value: '38%' },
                { label: 'Network Bandwidth', value: '340 Mbps / 1 Gbps' },
              ].map((item) => (
                <div key={item.label} className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">{item.label}</span>
                  <span className="text-sm font-semibold text-foreground">{item.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
