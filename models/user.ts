import * as mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    userId: String,
    fullName: String,
    email: String,
    phoneNumber: String,
    password: String,
    sex: String,
    department: String,
    ip: String,
    location: String,
    notification: String,
    createdBy: String,
    role: {
      type: String,
      enum: ['admin', 'user'],
      default: 'user',
    },

    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
    },
  },
  {
    timestamps: true,
  }
)

const Users = mongoose.model('Users', userSchema)

export default Users
