"use client"

import { useState } from "react"
import { useAuth } from "@/providers/AuthProvider"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function SignInPage() {
  const { signInEmail, signInGoogle, signInApple } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const onSubmit = async () => {
    setLoading(true)
    try {
      await signInEmail(email, password)
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="mx-auto max-w-md px-4 py-8">
      <Card className="p-6 space-y-4">
        <h1 className="text-lg font-semibold">Sign in</h1>
        <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button onClick={onSubmit} disabled={loading} className="w-full">{loading ? "Loading" : "Sign in"}</Button>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" onClick={signInGoogle}>Google</Button>
          <Button variant="outline" onClick={signInApple}>Apple</Button>
        </div>
      </Card>
    </div>
  )
}