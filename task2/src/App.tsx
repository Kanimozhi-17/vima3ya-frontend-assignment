import React, { Suspense, lazy } from "react";

const ModelViewer = lazy(() => import("./Components/ModelViewer"));

const App: React.FC = () => {
  return (
    <div className="app">
      <h1>3D Model Viewer</h1>

      <Suspense fallback={<div className="loading">Loading viewer...</div>}>
        <ModelViewer/>
      </Suspense>
    </div>
  );
};

export default App;