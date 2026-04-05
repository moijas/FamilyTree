import dbConnect from '../../../../lib/mongodb'
import User from '../../../../models/User'

const sampleUsers = [
  {
    firstName: 'Test',
    lastName: 'User',
    email: 'test@familytree.com',
    password: 'password123',
  },
]

export async function POST(req) {
  await dbConnect()

  try {
    await User.deleteMany({})
    const createdUsers = await User.insertMany(sampleUsers)

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Auth seed data created',
        data: createdUsers.map((user) => ({ email: user.email })),
      }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
