import express from 'express';
import { claimEnquiry, createEnquiry, getMyEnquiries, getPublicEnquiries } from '../controllers/enquiryController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';


const enquiryRouter = express.Router();

enquiryRouter.post('/', createEnquiry);
enquiryRouter.get('/public', getPublicEnquiries);

enquiryRouter.put('/claim/:enquiryId', authMiddleware, claimEnquiry);
enquiryRouter.get('/my', authMiddleware, getMyEnquiries);

export default enquiryRouter;