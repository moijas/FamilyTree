import dbConnect from '../../../../lib/mongodb'
import FamilyMember from '../../../../models/FamilyMember'

export async function GET(request, { params }) {
  await dbConnect()

  const id = params.id
  try {
    const familyMember = await FamilyMember.findById(id)
    if (!familyMember) {
      return new Response(JSON.stringify({ success: false, message: 'Family member not found' }), { status: 404 })
    }
    return new Response(JSON.stringify({ success: true, data: familyMember }), { status: 200 })
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 400 })
  }
}

export async function PUT(request, { params }) {
  await dbConnect()

  const id = params.id
  try {
    const body = await request.json()
    const familyMember = await FamilyMember.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    })
    if (!familyMember) {
      return new Response(JSON.stringify({ success: false, message: 'Family member not found' }), { status: 404 })
    }
    return new Response(JSON.stringify({ success: true, data: familyMember }), { status: 200 })
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 400 })
  }
}

export async function DELETE(request, { params }) {
  await dbConnect()

  const id = params.id
  try {
    const deletedFamilyMember = await FamilyMember.findByIdAndDelete(id)
    if (!deletedFamilyMember) {
      return new Response(JSON.stringify({ success: false, message: 'Family member not found' }), { status: 404 })
    }
    return new Response(JSON.stringify({ success: true, data: {} }), { status: 200 })
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 400 })
  }
}