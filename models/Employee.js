const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  employeeId: {
    type: String,
    required: [true, 'Employee ID is required'],
    trim: true
  },
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot exceed 50 characters']
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [50, 'Last name cannot exceed 50 characters']
  },
  email: {
    type: String,
    lowercase: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please provide a valid email'
    ]
  },
  phone: {
    type: String,
    trim: true
  },
  dateOfBirth: {
    type: Date
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other']
  },
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  position: {
    type: String,
    trim: true
  },
  department: {
    type: String,
    trim: true
  },
  salary: {
    type: Number,
    min: [0, 'Salary cannot be negative']
  },
  dateHired: {
    type: Date,
    default: Date.now
  },
  employmentType: {
    type: String,
    enum: ['full-time', 'part-time', 'contract', 'intern'],
    default: 'full-time'
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'terminated'],
    default: 'active'
  },
  // Sponsorship and certificate information
  sponsorship: {
    sponsorLicenceNumber: { type: String, trim: true },
    sponsorName: { type: String, trim: true },
    certificateNumber: { type: String, trim: true },
    certificateStatus: { type: String, trim: true },
    currentCertificateStatusDate: { type: Date },
    dateAssigned: { type: Date },
    expiryDate: { type: Date },
    sponsorshipWithdrawn: { type: Boolean, default: false },
    sponsorNote: { type: String, trim: true },
    migrantApplicationStatus: { type: String, trim: true },
    certificateData: { type: String } // Base64 encoded PDF
  },
  // Personal & identification
  familyName: { type: String, trim: true },
  givenName: { type: String, trim: true },
  nationality: { type: String, trim: true },
  placeOfBirth: { type: String, trim: true },
  countryOfResidence: { type: String, trim: true },
  ukIdCardNumber: { type: String, trim: true },
  // Passport information
  passport: {
    passportNumber: { type: String, trim: true },
    issueDate: { type: Date },
    expiryDate: { type: Date },
    placeOfIssue: { type: String, trim: true },
    imageData: { type: String } // Base64 encoded image
  },
  // Addresses
  currentAddress: {
    address: { type: String, trim: true },
    city: { type: String, trim: true },
    postcode: { type: String, trim: true },
    country: { type: String, trim: true }
  },
  mainAddress: {
    address: { type: String, trim: true },
    city: { type: String, trim: true },
    postcode: { type: String, trim: true }
  },
  // Work details
  workDates: {
    start: { type: Date },
    end: { type: Date }
  },
  reenterNeeded: { type: Boolean, default: false },
  totalWeeklyHours: { type: Number, min: [0, 'Total weekly hours cannot be negative'] },
  // Migrant employment
  migrantsEmployment: {
    jobTitle: { type: String, trim: true },
    jobType: { type: String, trim: true },
    jobDescription: { type: String, trim: true },
    newEntrant: { type: Boolean, default: false },
    grossSalary: { type: Number, min: [0, 'Gross salary cannot be negative'] }
  },
  migrantMaintenance: { type: Boolean, default: false },
  academicTechnologyRequired: { type: Boolean, default: false },
  payeReferenceSupplied: { type: Boolean, default: false },
  referenceNumber: { type: String, trim: true },
  phdRequired: { type: Boolean, default: false },
  profilePicture: {
    type: String, // Base64 encoded image
    default: null
  },
  emergencyContact: {
    name: String,
    relationship: String,
    phone: String
  },
  organization: {
    type: mongoose.Schema.ObjectId,
    ref: 'Organization',
    required: [true, 'Employee must belong to an organization']
  }
}, {
  timestamps: true
});

// Compound index to ensure unique employee ID within organization
employeeSchema.index({ employeeId: 1, organization: 1 }, { unique: true });

module.exports = mongoose.model('Employee', employeeSchema);