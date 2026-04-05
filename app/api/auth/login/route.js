import dbConnect from '../../../../lib/mongodb'
import User from '../../../../models/User'

export async function POST(req) {
  await dbConnect()

  const body = await req.json()
  const { email, password } = body || {}

  if (!email || !password) {
    return new Response(
      JSON.stringify({ success: false, error: 'Email and password are required.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    )
  }

  try {
    const user = await User.findOne({ email: email.toLowerCase().trim() }).lean()

    if (!user || user.password !== password) {
      return new Response(
        JSON.stringify({ success: false, error: 'Invalid email or password.' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ success: true, user: { email: user.email, firstName: user.firstName, lastName: user.lastName } }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
