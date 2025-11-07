import {useState, useEffect, useCallback} from 'react'
import './Main.css';
import Card from '../components/Card.jsx';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Main = () => {
  const navigate = useNavigate();
  const [trendingGames, setTrendingGames] = useState([]);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextGame = useCallback(() => {
    if (trendingGames.length > 0) {
      setCarouselIndex(prevIndex => 
        prevIndex === trendingGames.length - 1 ? 0 : prevIndex + 1
      );
    }
  }, [trendingGames.length]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let response = await axios.get('http://localhost:3001/newly-launched-games');
        setTrendingGames(response.data);
      } catch(err) {
        console.log("Error Occurred", err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    let intervalId;
    if (!isPaused && trendingGames.length > 0) {
      intervalId = setInterval(nextGame, 2000);
    }
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isPaused, nextGame, trendingGames.length]);
  return trendingGames.length>0 ? (
    <div style={{color:'white'}}>
      <div 
        className="banner"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div 
          className="banner-image" 
          style={{
            backgroundImage: `linear-gradient(to top, black, transparent), url("${trendingGames[carouselIndex].image}")`,
            opacity: 1
          }}
        />
        <div className="bannerBox">
          <h1 className="bannerTitle">{trendingGames[carouselIndex].name}</h1>
          <p>{trendingGames[carouselIndex].description}</p>
          <button className="button" onClick={()=>navigate(`/game/${trendingGames[carouselIndex].name}`)}>View More</button>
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
