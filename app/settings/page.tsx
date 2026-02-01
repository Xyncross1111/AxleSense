'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Plus, Edit2, Trash2, Save } from 'lucide-react'

export default function SettingsPage() {
  const [sites, setSites] = useState([
    { id: 1, name: 'Highway-01 (North)', lanes: 4, cameras: 4, active: true },
    { id: 2, name: 'Highway-02 (South)', lanes: 4, cameras: 4, active: true },
    { id: 3, name: 'Highway-03 (East)', lanes: 3, cameras: 3, active: true },
  ])

  const [confidenceThreshold, setConfidenceThreshold] = useState([85])
  const [licensePlateThreshold, setLicensePlateThreshold] = useState([80])
  const [axleThreshold, setAxleThreshold] = useState([85])
  const [congestionThreshold, setCongestionThreshold] = useState([75])
  const [dataRetention, setDataRetention] = useState('30')

  const [newSite, setNewSite] = useState({ name: '', lanes: '2' })
  const [editingSite, setEditingSite] = useState<(typeof sites)[0] | null>(null)

  const handleDeleteSite = (id: number) => {
    setSites(sites.filter((site) => site.id !== id))
  }

  const handleAddSite = () => {
    if (newSite.name) {
      setSites([
        ...sites,
        {
          id: Math.max(...sites.map((s) => s.id), 0) + 1,
          name: newSite.name,
          lanes: parseInt(newSite.lanes),
          cameras: parseInt(newSite.lanes),
          active: true,
        },
      ])
      setNewSite({ name: '', lanes: '2' })
    }
  }

  const handleSaveSite = (site: (typeof sites)[0]) => {
    setSites(sites.map((s) => (s.id === site.id ? site : s)))
    setEditingSite(null)
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>

        {/* Main Tabs */}
        <Tabs defaultValue="sites" className="w-full">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="sites">Sites & Lanes</TabsTrigger>
            <TabsTrigger value="thresholds">Alert Thresholds</TabsTrigger>
            <TabsTrigger value="retention">Data Management</TabsTrigger>
          </TabsList>

          {/* Sites & Lanes Tab */}
          <TabsContent value="sites" className="space-y-6 mt-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Manage Sites & Lanes</CardTitle>
                    <CardDescription>Add, edit, or remove monitoring sites</CardDescription>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
                        <Plus className="w-4 h-4" />
                        Add Site
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add New Site</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="site-name">Site Name</Label>
                          <Input
                            id="site-name"
                            placeholder="e.g., Highway-04 (West)"
                            value={newSite.name}
                            onChange={(e) => setNewSite({ ...newSite, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lanes">Number of Lanes</Label>
                          <Select value={newSite.lanes} onValueChange={(v) => setNewSite({ ...newSite, lanes: v })}>
                            <SelectTrigger id="lanes">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="2">2 Lanes</SelectItem>
                              <SelectItem value="3">3 Lanes</SelectItem>
                              <SelectItem value="4">4 Lanes</SelectItem>
                              <SelectItem value="6">6 Lanes</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button
                          onClick={handleAddSite}
                          className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                        >
                          Create Site
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border">
                        <TableHead>Site Name</TableHead>
                        <TableHead>Lanes</TableHead>
                        <TableHead>Cameras</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sites.map((site) => (
                        <TableRow key={site.id} className="border-border">
                          <TableCell className="font-medium text-foreground">{site.name}</TableCell>
                          <TableCell className="text-sm">{site.lanes}</TableCell>
                          <TableCell className="text-sm">{site.cameras}</TableCell>
                          <TableCell>
                            <Badge variant="secondary" className="text-xs">
                              {site.active ? 'Active' : 'Inactive'}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right space-x-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setEditingSite(site)}
                                >
                                  <Edit2 className="w-4 h-4" />
                                </Button>
                              </DialogTrigger>
                              {editingSite && editingSite.id === site.id && (
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Edit Site</DialogTitle>
                                  </DialogHeader>
                                  <div className="space-y-4 py-4">
                                    <div className="space-y-2">
                                      <Label>Site Name</Label>
                                      <Input
                                        value={editingSite.name}
                                        onChange={(e) =>
                                          setEditingSite({ ...editingSite, name: e.target.value })
                                        }
                                      />
                                    </div>
                                    <div className="space-y-2">
                                      <Label>Active</Label>
                                      <Switch
                                        checked={editingSite.active}
                                        onCheckedChange={(v) =>
                                          setEditingSite({ ...editingSite, active: v })
                                        }
                                      />
                                    </div>
                                    <Button
                                      onClick={() => handleSaveSite(editingSite)}
                                      className="w-full gap-2 bg-accent text-accent-foreground hover:bg-accent/90"
                                    >
                                      <Save className="w-4 h-4" />
                                      Save Changes
                                    </Button>
                                  </div>
                                </DialogContent>
                              )}
                            </Dialog>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteSite(site.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Lane Configuration */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Lane Configuration</CardTitle>
                <CardDescription>Define lane specifications and rules</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { lane: 'L1', direction: 'Northbound', speed: 100, maxAxles: 6 },
                  { lane: 'L2', direction: 'Northbound', speed: 100, maxAxles: 6 },
                  { lane: 'L3', direction: 'Southbound', speed: 100, maxAxles: 6 },
                  { lane: 'L4', direction: 'Southbound', speed: 100, maxAxles: 6 },
                ].map((lane) => (
                  <div key={lane.lane} className="p-4 border border-border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-foreground">{lane.lane}</h4>
                      <Badge variant="outline">{lane.direction}</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs text-muted-foreground">Speed Limit</Label>
                        <Input value={`${lane.speed} km/h`} disabled className="mt-1" />
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Max Axles</Label>
                        <Input value={lane.maxAxles} disabled className="mt-1" />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alert Thresholds Tab */}
          <TabsContent value="thresholds" className="space-y-6 mt-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Alert Thresholds</CardTitle>
                <CardDescription>Configure detection sensitivity and alert levels</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Confidence Threshold */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-semibold text-foreground">
                        Confidence Threshold
                      </Label>
                      <p className="text-xs text-muted-foreground mt-1">
                        Minimum confidence level for detections
                      </p>
                    </div>
                    <Badge className="text-lg px-3 py-1">
                      {confidenceThreshold[0]}%
                    </Badge>
                  </div>
                  <Slider
                    value={confidenceThreshold}
                    onValueChange={setConfidenceThreshold}
                    min={50}
                    max={99}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Low</span>
                    <span>High</span>
                  </div>
                </div>

                {/* License Plate Recognition Threshold */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-semibold text-foreground">
                        License Plate Recognition Threshold
                      </Label>
                      <p className="text-xs text-muted-foreground mt-1">
                        Minimum confidence for license plate detection
                      </p>
                    </div>
                    <Badge className="text-lg px-3 py-1">
                      {licensePlateThreshold[0]}%
                    </Badge>
                  </div>
                  <Slider
                    value={licensePlateThreshold}
                    onValueChange={setLicensePlateThreshold}
                    min={50}
                    max={99}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Strict</span>
                    <span>Permissive</span>
                  </div>
                </div>

                {/* Congestion Threshold */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-semibold text-foreground">
                        Congestion Alert Threshold
                      </Label>
                      <p className="text-xs text-muted-foreground mt-1">
                        Alert when occupancy exceeds this level
                      </p>
                    </div>
                    <Badge className="text-lg px-3 py-1">
                      {congestionThreshold[0]}%
                    </Badge>
                  </div>
                  <Slider
                    value={congestionThreshold}
                    onValueChange={setCongestionThreshold}
                    min={50}
                    max={95}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Strict</span>
                    <span>Relaxed</span>
                  </div>
                </div>

                {/* Axle Detection Threshold */}
                <div className="space-y-4 pt-4 border-t border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-semibold text-foreground">
                        Axle Count Detection Threshold
                      </Label>
                      <p className="text-xs text-muted-foreground mt-1">
                        Minimum confidence for axle detection
                      </p>
                    </div>
                    <Badge className="text-lg px-3 py-1">
                      {axleThreshold[0]}%
                    </Badge>
                  </div>
                  <Slider
                    value={axleThreshold}
                    onValueChange={setAxleThreshold}
                    min={50}
                    max={99}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Strict</span>
                    <span>Permissive</span>
                  </div>
                </div>

                <Button className="w-full gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
                  <Save className="w-4 h-4" />
                  Save Thresholds
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Data Management Tab */}
          <TabsContent value="retention" className="space-y-6 mt-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Data Retention</CardTitle>
                <CardDescription>Configure data storage and retention policies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-base font-semibold text-foreground mb-3">
                      Event Data Retention
                    </Label>
                    <p className="text-sm text-muted-foreground mb-4">
                      How long to keep detailed event records
                    </p>
                  </div>

                  <Select value={dataRetention} onValueChange={setDataRetention}>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7">7 Days</SelectItem>
                      <SelectItem value="14">14 Days</SelectItem>
                      <SelectItem value="30">30 Days</SelectItem>
                      <SelectItem value="90">90 Days</SelectItem>
                      <SelectItem value="180">6 Months</SelectItem>
                      <SelectItem value="365">1 Year</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="p-4 bg-muted/20 rounded border border-border space-y-2">
                    <p className="text-sm text-foreground font-medium">
                      Current Retention: {dataRetention} days
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Estimated storage usage: {(parseInt(dataRetention) * 2.5).toFixed(1)} GB
                    </p>
                  </div>
                </div>

                <div className="border-t border-border pt-6 space-y-4">
                  <h4 className="font-semibold text-foreground">Storage Information</h4>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Storage Used</span>
                        <span className="font-semibold text-foreground">68.5 GB / 100 GB</span>
                      </div>
                      <div className="w-full bg-muted/30 rounded-full h-3">
                        <div
                          className="bg-accent h-3 rounded-full"
                          style={{ width: '68.5%' }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="p-3 bg-muted/20 rounded">
                        <p className="text-xs text-muted-foreground mb-1">Event Records</p>
                        <p className="text-lg font-semibold text-foreground">42.3 GB</p>
                      </div>
                      <div className="p-3 bg-muted/20 rounded">
                        <p className="text-xs text-muted-foreground mb-1">Snapshots/Evidence</p>
                        <p className="text-lg font-semibold text-foreground">26.2 GB</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button className="w-full gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
                    <Save className="w-4 h-4" />
                    Update Retention Policy
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    Export Data Archive
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Backup Settings */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Backup & Archive</CardTitle>
                <CardDescription>Manage backup policies and archival</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    {
                      name: 'Automatic Daily Backup',
                      status: 'enabled',
                      time: '02:00 AM',
                    },
                    {
                      name: 'Weekly Archive',
                      status: 'enabled',
                      time: 'Every Sunday',
                    },
                    {
                      name: 'Cloud Sync',
                      status: 'enabled',
                      time: 'Real-time',
                    },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="p-4 border border-border rounded-lg flex items-center justify-between"
                    >
                      <div>
                        <p className="font-medium text-foreground">{item.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {item.time}
                        </p>
                      </div>
                      <Switch defaultChecked={item.status === 'enabled'} />
                    </div>
                  ))}
                </div>

                <Button className="w-full gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
                  <Save className="w-4 h-4" />
                  Save Backup Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
