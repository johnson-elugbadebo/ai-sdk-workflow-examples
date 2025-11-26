import ChatPage from '@/components/ChatPage';
import './App.css';
import CompletionPage from '@/components/CompletionPage';
import StreamPage from '@/components/StreamPage';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import StructuredDataPage from '@/components/StructuredDataPage';
import StructuredArrayPage from '@/components/StructuredArrayPage';
import StructuredEnumPage from '@/components/StructuredEnumPage';
import MultiModalChatPage from '@/components/MultiModalChat';
import GenerateImagePage from '@/components/GenerateImagePage';
import TranscribeAudioPage from '@/components/TranscribeAudioPage';
import GenerateSpeechPage from '@/components/GenerateSpeechPage';
import ToolsChatPage from '@/components/ToolsChatPage';
import ToolsMultipleChatPage from '@/components/ToolsMultipleChatPage';
import ToolsChatPageAPI from '@/components/ToolsChatPageAPI';
import ToolsChatPageWebSearch from '@/components/ToolsChatPageWebSearch';
import ToolsMultiModalChatGenerateImagePage from '@/components/ToolsMultiModalChatGenerateImage';
import ToolsClientSidePage from '@/components/ToolsClientSide';
import ToolsChatMCPPage from '@/components/ToolsChatPageMCP';
import ChatReasoningPage from '@/components/ChatReasoningPage';
import ChatMetaDataPage from '@/components/ChatMetaDataPage';
import ChatProviderMgmtPage from '@/components/ChatProviderMgmt';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* prettier-ignore */}
        <Route path="completion" element={<CompletionPage />} />
        {/* prettier-ignore */}
        <Route path='stream' element={<StreamPage />}/>
        {/* prettier-ignore */}
        <Route path='chat' element={<ChatPage />} />
        {/* prettier-ignore */}
        <Route path='structured-data' element={<StructuredDataPage />} />
        {/* prettier-ignore */}
        <Route path='structured-array' element={<StructuredArrayPage />} />
        {/* prettier-ignore */}
        <Route path='structured-enum' element={<StructuredEnumPage />} />
        {/* prettier-ignore */}
        <Route path='multi-modal-chat' element={<MultiModalChatPage />} />
        {/* prettier-ignore */}
        <Route path='generate-image' element={<GenerateImagePage />} />
        {/* prettier-ignore */}
        <Route path='transcribe-audio' element={<TranscribeAudioPage />} />
        {/* prettier-ignore */}
        <Route path='generate-speech' element={<GenerateSpeechPage />} />
        {/* prettier-ignore */}
        <Route path='tools' element={<ToolsChatPage />} />
        {/* prettier-ignore */}
        <Route path='tools-multiple' element={<ToolsMultipleChatPage />} />
        {/* prettier-ignore */}
        <Route path='tools-api' element={<ToolsChatPageAPI />} />
        {/* prettier-ignore */}
        <Route path='tools-websearch' element={<ToolsChatPageWebSearch />} />
        {/* prettier-ignore */}
        <Route path='tools-generate-image' element={<ToolsMultiModalChatGenerateImagePage />} />
        {/* prettier-ignore */}
        <Route path='tools-client-side' element={<ToolsClientSidePage />} />
        {/* prettier-ignore */}
        <Route path='tools-mcp' element={<ToolsChatMCPPage />} />
        {/* prettier-ignore */}
        <Route path='reasoning' element={<ChatReasoningPage />} />
        {/* prettier-ignore */}
        <Route path='meta-data' element={<ChatMetaDataPage />} />
        {/* prettier-ignore */}
        <Route path='provider-management' element={<ChatProviderMgmtPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
