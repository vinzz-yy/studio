"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { generateListingDescription } from "@/ai/flows/smart-listing-description-generator"
import { Sparkles, Loader2, Copy, Check } from "lucide-react"
import { toast } from "@/hooks/use-toast"

export function SmartListingGenerator() {
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [result, setResult] = useState("")
  const [form, setForm] = useState({
    spaceName: "",
    squareFootage: 0,
    location: "",
    amenities: "",
    features: "",
    targetAudience: ""
  })

  const handleGenerate = async () => {
    if (form.squareFootage <= 0) {
      toast({ title: "Error", description: "Square footage is required", variant: "destructive" })
      return
    }

    setLoading(true)
    try {
      const output = await generateListingDescription({
        spaceName: form.spaceName || undefined,
        squareFootage: form.squareFootage,
        location: form.location || undefined,
        amenities: form.amenities.split(',').map(s => s.trim()).filter(Boolean),
        features: form.features.split(',').map(s => s.trim()).filter(Boolean),
        targetAudience: form.targetAudience || undefined,
      })
      setResult(output.description)
    } catch (error) {
      toast({ title: "Error", description: "Failed to generate description", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    toast({ title: "Copied", description: "Description copied to clipboard" })
  }

  return (
    <Card className="border-accent/20 bg-accent/5">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-accent" />
          <CardTitle>AI Listing Assistant</CardTitle>
        </div>
        <CardDescription>Generate engaging marketing copy for your vacant spaces</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Property Name</Label>
            <Input 
              placeholder="e.g. TechHub North" 
              value={form.spaceName} 
              onChange={e => setForm({...form, spaceName: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <Label>Square Footage</Label>
            <Input 
              type="number" 
              placeholder="2500" 
              value={form.squareFootage || ""} 
              onChange={e => setForm({...form, squareFootage: parseInt(e.target.value) || 0})}
            />
          </div>
          <div className="space-y-2">
            <Label>Amenities (comma separated)</Label>
            <Input 
              placeholder="Fiber, Kitchen, 24/7 Access" 
              value={form.amenities}
              onChange={e => setForm({...form, amenities: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <Label>Features (comma separated)</Label>
            <Input 
              placeholder="Natural light, High ceilings" 
              value={form.features}
              onChange={e => setForm({...form, features: e.target.value})}
            />
          </div>
        </div>

        <Button onClick={handleGenerate} disabled={loading} className="w-full bg-accent hover:bg-accent/90">
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
          Generate Marketing Description
        </Button>

        {result && (
          <div className="mt-6 space-y-2">
            <div className="flex items-center justify-between">
              <Label>Generated Description</Label>
              <Button variant="ghost" size="sm" onClick={copyToClipboard}>
                {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
            <Textarea 
              readOnly 
              value={result} 
              className="h-40 bg-background resize-none"
            />
          </div>
        )}
      </CardContent>
    </Card>
  )
}