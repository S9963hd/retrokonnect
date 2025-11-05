import React,{useState,useEffect} from 'react'
import './Navigation.css';
import axios from 'axios';
const Navigation = () => {
  const [searchItems,setSearchItems]=useState("");
  useEffect(()=>{
    const fetchSearchResults=async()=>{
      try{
        let response=await axios.get(`http://localhost:3001/search/${searchItems}`);
        console.log("Search Results",response.data);
      }
      catch(err){
        console.log("Error Occured",err);
      }
    }
    fetchSearchResults();
  },[searchItems]);
  return (
    <div className="navbarContainer">
      <div className="navbar">
        <img src="/assets/logo.png" alt="RetroKonnect Logo" className="navbarLogo"/>
        <div className="navContainer">
          <img src="/assets/email.png" alt="email" className="userIcon"/>
          <input type="text" placeholder="Search Games..." onChange={(e)=>setSearchItems(e.target.value)} className="searchBar"/>
          <img src="/assets/userIcon.png" alt="userIcon" className="userIcon"/>
          {searchItems.length?<ul className="searchResult">
            {
              searchItems.length && searchItems.split("").map((item)=>{
                return <li className="searchItem">sanjay</li>
              })
            }
          </ul>:""}
        </div>
      </div>
    </div>
  )
}

export default Navigation
