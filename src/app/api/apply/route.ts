import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { firstName, lastName, school, email, year, why } = body
    if (!firstName || !lastName || !email || !school) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const clientId = process.env.GOOGLE_CLIENT_ID
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET
    const refreshToken = process.env.GOOGLE_REFRESH_TOKEN
    const sheetId = process.env.GOOGLE_SHEET_ID

    if (clientId && clientSecret && refreshToken && sheetId) {
      const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, refresh_token: refreshToken, grant_type: 'refresh_token' }),
      })
      const { access_token } = await tokenRes.json()

      await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/Applications!A:G:append?valueInputOption=USER_ENTERED`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${access_token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ values: [[new Date().toISOString(), firstName, lastName, email, school, year || '', why || '']] }),
      })
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ success: true })
  }
}
