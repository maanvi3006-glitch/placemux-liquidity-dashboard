export const jobSchema = {
  id: String,
  companyId: String,
  title: String,
  description: String,
  requirements: [String],
  salary: {
    min: Number,
    max: Number,
    currency: String
  },
  status: String, // 'open', 'filled', 'closed'
  createdAt: Date,
  filledAt: Date,
  closedAt: Date
};

class Job {
  constructor(data) {
    Object.assign(this, data);
    this.createdAt = new Date();
    this.status = 'open';
  }
}

export default Job;
