export const candidateSchema = {
  id: String,
  name: String,
  email: String,
  phone: String,
  skills: [String],
  experience: Number,
  currentCompany: String,
  status: String,
  appliedJobs: [String],
  createdAt: Date,
  updatedAt: Date
};

class Candidate {
  constructor(data) {
    Object.assign(this, data);
    this.createdAt = new Date();
  }
}

export default Candidate;
