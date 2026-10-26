import { initializeApp, getApps } from "firebase/app";
import { addDoc, collection, getFirestore, serverTimestamp } from "firebase/firestore";

function getDb() {
  const apiKey = process.env.FIREBASE_API_KEY;
  const projectId = process.env.FIREBASE_PROJECT_ID;
  if (!apiKey || !projectId) return null;

  const app =
    getApps()[0] ??
    initializeApp({
      apiKey,
      authDomain: process.env.FIREBASE_AUTH_DOMAIN,
      projectId,
      storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.FIREBASE_APP_ID,
    });

  return getFirestore(app);
}

export async function saveInquiry(input: {
  name: string;
  email: string;
  organisation: string;
  intent: string;
  message: string;
}) {
  const db = getDb();
  if (!db) return;

  await addDoc(collection(db, "inquiries"), {
    name: input.name,
    email: input.email,
    organisation: input.organisation,
    intent: input.intent,
    message: input.message,
    createdAt: serverTimestamp(),
  });
}
