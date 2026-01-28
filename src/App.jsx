import Header from "./components/Header";
import ComingSoon from "./components/ComingSoon";
import EmailSignup from "./components/EmailSignup";
import SocialIcons from "./components/SocialIcons";

function App() {
  return (
    <div className="container">
      <div className="card">
        <Header />
        <ComingSoon />
        <EmailSignup />
        <SocialIcons />
      </div>
    </div>
  );
}

export default App;
