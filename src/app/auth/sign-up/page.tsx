"use client"

import { useState } from "react"
import { useAuth } from "@/providers/AuthProvider"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function SignUpPage() {
  const { signUpEmail } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const onSubmit = async () => {
    setLoading(true)
    try {
      await signUpEmail(email, password)
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="mx-auto max-w-md px-4 py-8">
      <Card className="p-6 space-y-4">
        <h1 className="text-lg font-semibold">Create account</h1>
        <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button onClick={onSubmit} disabled={loading} className="w-full">{loading ? "Loading" : "Sign up"}</Button>
        <p className="text-xs text-muted-foreground">A verification email will be sent.</p>
      </Card>
    </div>
  )
}