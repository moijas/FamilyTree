import dbConnect from '../../../lib/mongodb'
import FamilyMember from '../../../models/FamilyMember'

const sampleData = [
  { name: 'Emma Johnson', relation: 'Mother', dob: '1981-01-07', location: 'Austin, TX' },
  { name: 'Liam Johnson', relation: 'Father', dob: '1979-05-10', location: 'Austin, TX' },
  { name: 'Noah Johnson', relation: 'Son', dob: '2010-11-28', location: 'Austin, TX' },
  { name: 'Mia Johnson', relation: 'Daughter', dob: '2013-03-16', location: 'Austin, TX' },
  { name: 'Olivia Smith', relation: 'Grandmother', dob: '1958-09-21', location: 'Houston, TX' }
]

export default async function handler(req, res) {
  const { method } = req

  await dbConnect()

  switch (method) {
    case 'POST':
      try {
        // Clear existing data
        await FamilyMember.deleteMany({})

        // Insert sample data
        const familyMembers = await FamilyMember.insertMany(sampleData)

        res.status(201).json({
          success: true,
          message: 'Database seeded successfully',
          data: familyMembers,
          count: familyMembers.length
        })
      } catch (error) {
        res.status(400).json({ success: false, error: error.message })
      }
      break

    default:
      res.status(400).json({ success: false, message: 'Method not allowed. Use POST to seed database.' })
      break
  }
}