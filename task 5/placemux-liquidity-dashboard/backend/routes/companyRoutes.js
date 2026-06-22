import express from 'express';
import * as companyController from '../controllers/companyController.js';

const router = express.Router();

// Get all companies
router.get('/', companyController.getAllCompanies);

// Get company by ID
router.get('/:id', companyController.getCompanyById);

// Create company
router.post('/', companyController.createCompany);

// Update company
router.put('/:id', companyController.updateCompany);

// Delete company
router.delete('/:id', companyController.deleteCompany);

// Get company job listings
router.get('/:id/jobs', companyController.getCompanyJobs);

export default router;
