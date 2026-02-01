'use client'

import { useState, useEffect } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { AlertCircle, Eye, Gauge, Radio, TrendingUp, Clock, Camera } from 'lucide-react'
import {
  generateLaneStatus,
  generateRecentEvents,
  generateKPIs,
} from '@/lib/mock-data'

export default function MonitoringPage() {
  const [laneStatus, setLaneStatus] = useState(generateLaneStatus())
  const [recentFeed, setRecentFeed] = useState(generateRecentEvents())
  const [selectedEvent, setSelectedEvent] = useState<typeof recentFeed[0] | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setLaneStatus((prev) =>
        prev.map((lane) => ({
          ...lane,
          vehicleCount: Math.max(1, lane.vehicleCount + Math.floor(Math.random() * 5 - 2)),
          avgSpeed: Math.max(50, Math.min(100, lane.avgSpeed + Math.floor(Math.random() * 10 - 5))),
        }))
      )

      setRecentFeed((prev) => [
        {
          id: Math.max(...prev.map((e) => e.id), 0) + 1,
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          lane: ['L1', 'L2', 'L3', 'L4'][Math.floor(Math.random() * 4)],
          vehicleClass: ['Light Vehicle', 'Medium Truck', 'Heavy Truck', 'Oversized'][
            Math.floor(Math.random() * 4)
          ],
          axles: Math.floor(Math.random() * 5 + 2),
          licensePlate: `${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${Math.floor(Math.random() * 9000) + 1000}`,
          speed: Math.floor(Math.random() * 50 + 50),
          classConfidence: Math.floor(Math.random() * 8 + 92),
          licensePlateConfidence: Math.floor(Math.random() * 15 + 85),
          axlesConfidence: Math.floor(Math.random() * 10 + 88),
          flag: Math.random() > 0.85 ? (Math.random() > 0.5 ? 'Multiple Axle Detection' : 'Anomaly Detected') : '',
        },
        ...prev.slice(0, 4),
      ])
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const handleViewEvidence = (event: typeof recentFeed[0]) => {
    setSelectedEvent(event)
    setIsOpen(true)
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Page Title */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Radio className="w-8 h-8 text-accent animate-pulse" />
            Live Monitoring
          </h1>
          <Badge className="bg-accent text-accent-foreground animate-pulse">LIVE</Badge>
        </div>

        {/* Lane Status Grid */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Lane Status</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {laneStatus.map((lane) => (
              <Card
                key={lane.lane}
                className={`bg-card border-2 ${
                  lane.cameraStatus === 'online'
                    ? 'border-accent/50'
                    : lane.cameraStatus === 'degraded'
                      ? 'border-yellow-500/50'
                      : 'border-destructive/50'
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{lane.lane}</CardTitle>
                    <div className="flex items-center gap-1">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          lane.cameraStatus === 'online'
                            ? 'bg-accent animate-pulse'
                            : lane.cameraStatus === 'degraded'
                              ? 'bg-yellow-500'
                              : 'bg-destructive'
                        }`}
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <TrendingUp className="w-4 h-4" />
                      Vehicles
                    </div>
                    <div className="text-2xl font-bold text-foreground">
                      {lane.vehicleCount}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Gauge className="w-4 h-4" />
                      Avg Speed
                    </div>
                    <div className="text-2xl font-bold text-foreground">
                      {lane.avgSpeed} km/h
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      Last Vehicle
                    </div>
                    <div className="text-sm text-foreground">{lane.lastVehicle}</div>
                  </div>

                  <div className="pt-2 border-t border-border">
                    <div className="text-xs text-muted-foreground">
                      Camera: {lane.fps} FPS
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Real-time Feed */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Real-Time Feed</h2>
          <Card className="bg-card border-border">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border">
                      <TableHead>Time</TableHead>
                      <TableHead>Lane</TableHead>
                      <TableHead>Vehicle</TableHead>
                      <TableHead>Plate</TableHead>
                      <TableHead>Axles</TableHead>
                      <TableHead>Speed</TableHead>
                      <TableHead>Plate Conf.</TableHead>
                      <TableHead>Axle Conf.</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentFeed.map((event) => (
                      <TableRow key={event.id} className="border-border">
                        <TableCell className="text-sm font-mono">{event.time}</TableCell>
                        <TableCell className="text-sm font-semibold">{event.lane}</TableCell>
                        <TableCell className="text-xs truncate">{event.vehicleClass}</TableCell>
                        <TableCell className="text-sm font-mono">{event.licensePlate}</TableCell>
                        <TableCell className="text-sm">{event.axles}</TableCell>
                        <TableCell className="text-sm">{event.speed} km/h</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <div className="w-10 bg-muted/30 rounded h-1">
                              <div
                                className="bg-accent h-1 rounded"
                                style={{ width: `${event.licensePlateConfidence}%` }}
                              />
                            </div>
                            <span className="text-xs">{event.licensePlateConfidence}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <div className="w-10 bg-muted/30 rounded h-1">
                              <div
                                className="bg-primary h-1 rounded"
                                style={{ width: `${event.axlesConfidence}%` }}
                              />
                            </div>
                            <span className="text-xs">{event.axlesConfidence}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {event.flag ? (
                            <Badge
                              variant="secondary"
                              className="gap-1 text-xs"
                            >
                              <AlertCircle className="w-3 h-3" />
                              {event.flag}
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-xs">
                              Normal
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="gap-1"
                            onClick={() => handleViewEvidence(event)}
                          >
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
      </div>

      {/* Evidence Viewer Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Event Evidence</DialogTitle>
          </DialogHeader>

          {selectedEvent && (
            <div className="space-y-6">
              {/* Snapshot Placeholder */}
              <div className="w-full bg-muted/30 rounded-lg h-64 flex items-center justify-center border-2 border-dashed border-border">
                <div className="text-center text-muted-foreground">
                  <Camera className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>Camera Snapshot - Lane {selectedEvent.lane}</p>
                  <p className="text-xs mt-1">Time: {selectedEvent.time}</p>
                </div>
              </div>

              {/* Event Details */}
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Lane</p>
                    <p className="text-sm font-semibold text-foreground">{selectedEvent.lane}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Vehicle Class</p>
                    <p className="text-sm font-semibold text-foreground">{selectedEvent.vehicleClass}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Speed</p>
                    <p className="text-sm font-semibold text-foreground">{selectedEvent.speed} km/h</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">License Plate</p>
                    <p className="text-sm font-mono font-semibold text-foreground">{selectedEvent.licensePlate}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Axle Count</p>
                    <p className="text-sm font-semibold text-foreground">{selectedEvent.axles} axles</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Status</p>
                    {selectedEvent.flag ? (
                      <Badge
                        variant="secondary"
                        className="mt-1 text-xs"
                      >
                        {selectedEvent.flag}
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="mt-1 text-xs">
                        Normal
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Confidence Breakdown */}
              <div className="space-y-3">
                <p className="text-sm font-semibold text-foreground">Detection Confidence</p>
                {[
                  { label: 'Class Identification', confidence: selectedEvent.classConfidence },
                  { label: 'License Plate Recognition', confidence: selectedEvent.licensePlateConfidence },
                  { label: 'Axle Count Detection', confidence: selectedEvent.axlesConfidence },
                  { label: 'Speed Measurement', confidence: Math.floor(selectedEvent.classConfidence * 0.98) },
                ].map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-medium text-foreground">{item.confidence}%</span>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-2">
                      <div
                        className="bg-accent h-2 rounded-full transition-all"
                        style={{ width: `${item.confidence}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                Export Evidence
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  )
}
