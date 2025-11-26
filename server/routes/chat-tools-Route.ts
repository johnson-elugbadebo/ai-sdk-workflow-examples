import express from 'express';
import { handleChatWithTools } from '../controllers/chat-tools-Controller';
import { handleChatWithMultipleTools } from '../controllers/chat-tools-multiple-Controller';
import { handleChatWithToolsAPI } from '../controllers/chat-tools-api-Controller';
import { handleChatWithToolsWebSearch } from '../controllers/chat-tools-websearch-Controller';
import { handleMultiModalGenerateImageChat } from '../controllers/chat-tools-generate-image-Controller.js';
import { handleMultiModalGenerateImageChatClientSideTools } from '../controllers/chat-tools-client-side-Controller';
import { handleChatWithToolsMCP } from '../controllers/chat-tools-mcp-Controller';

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

router.post('/stream-with-tools', handleChatWithTools);
router.post('/stream-with-multiple-tools', handleChatWithMultipleTools);
router.post('/stream-with-tools-api', handleChatWithToolsAPI);
router.post('/stream-with-tools-webSearch', handleChatWithToolsWebSearch);
router.post('/multi-modal-chat-generate-image', handleMultiModalGenerateImageChat);
router.post('/client-side-tools', handleMultiModalGenerateImageChatClientSideTools);
router.post('/mcp-tools', handleChatWithToolsMCP);

export default router;
