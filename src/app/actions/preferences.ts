"use server"

import { adminDb } from "@/lib/firebase.admin"
import { auth } from "firebase-admin"

export async function savePreferencesAction(input: {
  idToken: string
  homeAirportIATA?: string
  preferredAirlines?: string[]
  notificationsEnabled?: boolean
}) {
  const decoded = await auth().verifyIdToken(input.idToken)
  const uid = decoded.uid
  const ref = adminDb.collection("users").doc(uid)
  await ref.set(
    {
      preferences: {
        homeAirportIATA: input.homeAirportIATA || null,
        preferredAirlines: input.preferredAirlines || [],
        notificationsEnabled: input.notificationsEnabled ?? true,
      },
    },
    { merge: true }
  )
}