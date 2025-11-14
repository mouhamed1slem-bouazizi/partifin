"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { auth } from "@/lib/firebase.client"
import { savePreferencesAction } from "@/app/actions/preferences"

export default function SettingsPage() {
  const [homeAirportIATA, setHomeAirportIATA] = useState("")
  const [preferredAirlines, setPreferredAirlines] = useState<string[]>([])
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [loading, setLoading] = useState(false)

  const onSave = async () => {
    setLoading(true)
    try {
      const idToken = await auth.currentUser?.getIdToken()
      if (!idToken) return
      await savePreferencesAction({ idToken, homeAirportIATA, preferredAirlines, notificationsEnabled })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <Card className="p-6 space-y-4">
        <h1 className="text-lg font-semibold">Preferences</h1>
        <div className="space-y-2">
          <label className="text-sm">Home Airport IATA</label>
          <Input value={homeAirportIATA} onChange={(e) => setHomeAirportIATA(e.target.value)} placeholder="e.g. JFK" />
        </div>
        <div className="space-y-2">
          <label className="text-sm">Preferred Airlines (comma separated)</label>
          <Input
            value={preferredAirlines.join(", ")}
            onChange={(e) => setPreferredAirlines(e.target.value.split(/,\s*/).filter(Boolean))}
            placeholder="e.g. AA, BA"
          />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm">Notifications</span>
          <Button variant="outline" onClick={() => setNotificationsEnabled((v) => !v)}>
            {notificationsEnabled ? "Enabled" : "Disabled"}
          </Button>
        </div>
        <Button onClick={onSave} disabled={loading} className="w-full">{loading ? "Saving" : "Save"}</Button>
      </Card>
    </div>
  )
}