import React from "react";
import {createRoot} from "react-dom/client";

function App(){
 return <main>
   <h1>AI Operations Teammate</h1>
   <p>Your reliable operations coworker.</p>
 </main>
}
createRoot(document.getElementById("root")!).render(<App/>);
