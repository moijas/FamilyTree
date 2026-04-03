import mongoose from 'mongoose'

const FamilyMemberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name for this family member.'],
    maxlength: [100, 'Name cannot be more than 100 characters'],
  },
  relation: {
    type: String,
    required: [true, 'Please specify the relation to this family member.'],
    enum: ['Father', 'Mother', 'Son', 'Daughter', 'Brother', 'Sister', 'Grandfather', 'Grandmother', 'Uncle', 'Aunt', 'Cousin', 'Other'],
  },
  dob: {
    type: Date,
    required: false,
  },
  location: {
    type: String,
    required: false,
    maxlength: [200, 'Location cannot be more than 200 characters'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
})

// Update the updatedAt field before saving
FamilyMemberSchema.pre('save', function(next) {
  this.updatedAt = Date.now()
  next()
})

// Create index for better search performance
FamilyMemberSchema.index({ name: 'text', relation: 'text', location: 'text' })

export default mongoose.models.FamilyMember || mongoose.model('FamilyMember', FamilyMemberSchema)