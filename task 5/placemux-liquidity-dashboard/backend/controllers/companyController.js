export async function getAllCompanies(req, res) {
  try {
    const companies = [
      { id: 1, name: 'Tech Corp', industry: 'Technology', totalJobs: 45 },
      { id: 2, name: 'Finance Inc', industry: 'Finance', totalJobs: 28 },
      { id: 3, name: 'Health Solutions', industry: 'Healthcare', totalJobs: 35 }
    ];
    res.json(companies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getCompanyById(req, res) {
  try {
    const { id } = req.params;
    const company = {
      id,
      name: 'Tech Corp',
      industry: 'Technology',
      totalJobs: 45,
      openPositions: 12,
      filledPositions: 33
    };
    res.json(company);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function createCompany(req, res) {
  try {
    const { name, industry } = req.body;
    const company = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      industry,
      totalJobs: 0,
      createdAt: new Date()
    };
    res.status(201).json(company);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function updateCompany(req, res) {
  try {
    const { id } = req.params;
    const updates = req.body;
    const company = { id, ...updates, updatedAt: new Date() };
    res.json(company);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function deleteCompany(req, res) {
  try {
    const { id } = req.params;
    res.json({ message: 'Company deleted', id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getCompanyJobs(req, res) {
  try {
    const { id } = req.params;
    const jobs = [
      { id: 1, title: 'Senior Developer', status: 'open' },
      { id: 2, title: 'Product Manager', status: 'filled' }
    ];
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
