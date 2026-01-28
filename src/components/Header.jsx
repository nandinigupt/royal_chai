import logo from "../assets/logo1.png";

function Header() {
  return (
    <div className="header">
      <img
        src={logo}
        alt="Royal Chai"
        className="logo"
      />

      <h1>Brew the Royal Tradition</h1>

      <div className="divider"></div>

      <p>
        A premium instant chai tea premix inspired by royal Indian households.
        Rich, aromatic, and crafted for modern royalty.
      </p>
    </div>
  );
}

export default Header;
