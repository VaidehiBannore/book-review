import { useState } from "react";
import Login from "./Login";
import Books from "./Books";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="container">
      <h1>📚 Book Review App</h1>
      {isLoggedIn ? (
        <Books />
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}
    </div>
  );
}

export default App;




