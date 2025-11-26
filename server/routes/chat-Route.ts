import express from 'express';
import { handleChat } from '../controllers/chat-Controller';
import { handleMultiModalChat } from '../controllers/multi-modal-chat-Controller';
import { handleChatMetaData } from '../controllers/chat-metadata-Controller';
import { handleProviderMgmtChat } from '../controllers/chat-provider-management-Controller';

const router = express.Router();

// Get: Get all the Tasks; app.get('/api/v1/tasks')
// Post: Create a New Task; app.post('/api/v1/tasks')
// Get: Get a Single Task; app.get('/api/v1/tasks/:id')
// Patch: Update Task; app.patch('/api/v1/tasks/:id')
// Put: replaces existing document
// Delete: Delete Task; app.delete('/api/v1/tasks/:id')
// Put: replaces existing document
// Patch: partially updates existing document
// Patch: only resource you pass in is updated, rest of document stays the same
// Put: replaces existing document
// Patch: partially updates existing document
// Patch: only resource you pass in is updated, rest of document stays the same

router.post('/stream-text', handleChat);
router.post('/multi-modal-chat', handleMultiModalChat);
router.post('/chat-meta-data', handleChatMetaData);
router.post('/provider-management', handleProviderMgmtChat);

export default router;
