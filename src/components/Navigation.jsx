import React,{useState,useEffect} from 'react'
import './Navigation.css';
import axios from 'axios';

const Navigation = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);

  useEffect(()=>{
    if (!searchQuery) { setResults([]); return; }
    const fetchSearchResults = async () => {
      try{
        const res = await axios.get(`http://localhost:3001/search/${encodeURIComponent(searchQuery)}`);
        setResults(res.data || []);
      } catch(err){
        // fail silently for now; could show a small toast
        setResults([]);
      }
    }
    const t = setTimeout(fetchSearchResults, 220);
    return ()=> clearTimeout(t);
  },[searchQuery]);

  const navLinks = ['Home','Games','Store','Levels'];

  return (
    <header className="navbarContainer" role="banner">
      <nav className="navbar" aria-label="Main navigation">
        <div className="nav-left">
          <img src="/assets/logo.png" alt="RetroKonnect" className="navbarLogo"/>
        </div>

        <ul className="nav-links" role="menubar">
          {navLinks.map((l) => (
            <li key={l} role="none"><a role="menuitem" href="#" className="nav-link">{l}</a></li>
          ))}
        </ul>

        <div className="navContainer">
          <div className="searchWrap">
            <input aria-label="Search games" type="text" placeholder="Search Games..." value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} className="searchBar" />
            {results.length > 0 && (
              <ul className="searchResult" role="list">
                {results.slice(0,6).map((r,i)=> <li key={i} role="listitem" className="searchItem">{r.name ?? r}</li>)}
              </ul>
            )}
          </div>

          <button className="small-btn" aria-label="Sign in">Sign In</button>
        </div>
      </nav>
    </header>
  )
}

export default Navigation
