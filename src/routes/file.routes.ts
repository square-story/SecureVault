import { Router } from 'express';
import { fileController } from '@/controllers/file.controller';
import { validate } from '@/middlewares/validate.middleware';
import { uploadUrlSchema, confirmUploadSchema } from '@/validators/file.validator';
import { authMiddleware } from '@/middlewares/auth.middleware';

const router = Router();

// All file routes are protected
router.use(authMiddleware);

router.post('/upload-url', validate(uploadUrlSchema), fileController.getUploadUrl);
router.post('/confirm', validate(confirmUploadSchema), fileController.confirmUpload);
router.get('/:id/url', fileController.getDownloadUrl);
router.get('/', fileController.listFiles);
router.delete('/:id', fileController.deleteFile);

export default router;
