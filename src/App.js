import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { VocabularyProvider } from "./VocabularyContext";
import { publicRoute } from "./router";
import ReactDOM from "react-dom/client";
function App() {
  return (
    <VocabularyProvider>
      <BrowserRouter>
        <Routes>
          {publicRoute.map((route, index) => {
            const Component = route.component;
            return (
              <Route key={index} path={route.path} element={<Component />} />
            );
          })}
        </Routes>
      </BrowserRouter>
    </VocabularyProvider>
  );
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
export default App;
