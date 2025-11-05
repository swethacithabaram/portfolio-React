import './navbar.css'
function Navbar() {
  return (
    <>
   
    <div className="navbar">
          <h1>portfolio</h1>
     <ul className="nav-menu">
       <li><a href="#header">header</a></li>
        <li><a href="#about">about</a></li>
         <li><a href="#skill">skill</a></li>
          <li><a href="#project">project</a></li>
           <li><a href="#contact">contact</a></li>
     </ul>
     <nav className="nav-connect">connect with me</nav>
    </div>
   

    </>
  );
}

export default Navbar;