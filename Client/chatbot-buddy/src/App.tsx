import { SignedIn, SignedOut, SignIn } from "@clerk/clerk-react";
import ChatWidget from "./chat/ChatWidget";
import "./App.css";

const App = () => {
  return (
    <div className="app-root">
      <SignedOut>
        <div className="login-card">
          <h1 className="login-title">Welcome to Chat-Buddy</h1>
          <p className="login-subtitle">
            Sign in to start chatting
          </p>
          <SignIn />
        </div>
      </SignedOut>

      <SignedIn>
        <ChatWidget />
      </SignedIn>
    </div>
  );
};

export default App;
