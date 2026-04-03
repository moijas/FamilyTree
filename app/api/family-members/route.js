import dbConnect from '../../../lib/mongodb'
import FamilyMember from '../../../models/FamilyMember'

export async function GET(request) {
  await dbConnect()

  const url = new URL(request.url)
  const search = url.searchParams.get('search') || ''

  try {
    const query = search
      ? {
          $or: [
            { name: { $regex: search, $options: 'i' } },
            { relation: { $regex: search, $options: 'i' } },
            { location: { $regex: search, $options: 'i' } }
          ]
        }
      : {}

    const familyMembers = await FamilyMember.find(query).sort({ createdAt: -1 })
    return new Response(JSON.stringify({ success: true, data: familyMembers }), { status: 200 })
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 400 })
  }
}

export async function POST(request) {
  await dbConnect()

  try {
    const body = await request.json()
    const familyMember = await FamilyMember.create(body)
    return new Response(JSON.stringify({ success: true, data: familyMember }), { status: 201 })
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 400 })
  }
}