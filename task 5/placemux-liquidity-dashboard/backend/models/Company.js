export const companySchema = {
  id: String,
  name: String,
  industry: String,
  email: String,
  phone: String,
  totalJobs: Number,
  openPositions: Number,
  filledPositions: Number,
  description: String,
  logo: String,
  website: String,
  createdAt: Date,
  updatedAt: Date
};

class Company {
  constructor(data) {
    Object.assign(this, data);
    this.createdAt = new Date();
  }
}

export default Company;
