import { getApps, initializeApp, applicationDefault, cert } from "firebase-admin/app"
import { getFirestore } from "firebase-admin/firestore"
import { env } from "@/lib/env"

const app = getApps().length
  ? getApps()[0]
  : initializeApp({
      credential:
        env.FIREBASE_CLIENT_EMAIL && env.FIREBASE_PRIVATE_KEY
          ? cert({
              projectId: env.FIREBASE_PROJECT_ID,
              clientEmail: env.FIREBASE_CLIENT_EMAIL,
              privateKey: env.FIREBASE_PRIVATE_KEY,
            })
          : applicationDefault(),
      projectId: env.FIREBASE_PROJECT_ID,
    })

export const adminDb = getFirestore(app)