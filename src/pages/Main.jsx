import {useState,useEffect} from 'react'
import './Main.css';
import Card from '../components/Card.jsx';
import axios from 'axios';
const Main = () => {
  const [trendingGames,setTrendingGames]=useState([]);
  const [carouselIndex,setCarouselIndex]=useState(0);
  useEffect(() => {
      const fetchData = async () => {
        try{
          let response = await axios.get('http://localhost:3001/newly-launched-games');
          setTrendingGames(response.data);
          console.log(response.data);
        }catch(err){
          console.log("Error Occured",err);
        }
      };
      fetchData();
  },[]);
  return trendingGames.length>0 ?(
    <div style={{color:'white'}}>
    <div className="banner" style={{backgroundImage:` linear-gradient(to top, black, transparent), url("${trendingGames[carouselIndex].image}")`}}>
      {console.log(trendingGames[1].image)}
      <div className="bannerBox">
        <h1 className="bannerTitle">{trendingGames[carouselIndex].name}</h1>
        <p>{trendingGames[carouselIndex].description}</p>
        <button className="button">View More</button>
        <ul className="carousel">
          {
            trendingGames.map((game)=>{
              console.log("Game in carousel",trendingGames.indexOf(game));
              return(
              <li onClick={()=>setCarouselIndex(trendingGames.indexOf(game))}>
                <img src={game.image} />
              </li>
              )
            })
          }
        </ul>
      </div>
      
    </div>
    <div style={{paddingLeft:'80px'}}>
      <h1>Trending Games</h1>
      <div className="container">
        {
          trendingGames.map((game)=>{
            return <Card game={game}/>
          })
        }
      </div>
    </div>
    </div>
  ):""
}

export default Main
