import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { SubmitButton } from "./submit";
import { ReactFlowProvider } from "reactflow";

function App() {
  return (
    <ReactFlowProvider>
      <div className="h-screen flex flex-col bg-slate-950 text-white">
        
        {/* Top Bar */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-white/10 bg-slate-900">
          <PipelineToolbar />
          <SubmitButton />
        </div>

        {/* Canvas Area */}
        <div className="flex-1">
          <PipelineUI />
        </div>

      </div>
    </ReactFlowProvider>
  );
}

export default App;