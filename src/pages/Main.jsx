import {useState,useEffect,useRef} from 'react'
import './Main.css';
import Card from '../components/Card.jsx';
import Navigation from '../components/Navigation.jsx';
import axios from 'axios';
const Main = () => {
  const [trendingGames,setTrendingGames]=useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [carouselIndex,setCarouselIndex]=useState(0);
  const [bannerFading, setBannerFading] = useState(false);
  const bannerHover = useRef(false);
  const bannerAutoRef = useRef(null);
  const rowHover = useRef(false);
  const rowAutoRef = useRef(null);
    const rowRef = useRef(null);
    const scrollByAmount = () => {
      if (!rowRef.current) return 600;
      return Math.floor(rowRef.current.clientWidth * 0.8);
    };
    const rowPrev = () => {
      if (!rowRef.current) return;
      rowRef.current.scrollBy({ left: -scrollByAmount(), behavior: 'smooth' });
    };
    const rowNext = () => {
      if (!rowRef.current) return;
      rowRef.current.scrollBy({ left: scrollByAmount(), behavior: 'smooth' });
    };
    const prevBanner = () => setCarouselIndex(i => (i - 1 + trendingGames.length) % trendingGames.length);
    const nextBanner = () => setCarouselIndex(i => (i + 1) % trendingGames.length);
  useEffect(() => {
      const fetchData = async () => {
        setIsLoading(true);
        setError(null);
        try{
          let response = await axios.get('http://localhost:3001/newly-launched-games');
          setTrendingGames(response.data || []);
        }catch(err){
          setError('Failed to load games. Please try again later.');
          console.error("Error Occurred",err);
        }finally{
          setIsLoading(false);
        }
      };
      fetchData();
  },[]);
  const active = trendingGames[carouselIndex] || {};
  useEffect(()=>{
    // trigger a brief fade animation when the active banner changes
    setBannerFading(true);
    const t = setTimeout(()=>setBannerFading(false), 450);
    return ()=>clearTimeout(t);
  },[carouselIndex]);

  // hero auto-advance every 5s, pause while hovering
  useEffect(()=>{
    if (!trendingGames || trendingGames.length <= 1) return;
    bannerAutoRef.current = setInterval(()=>{
      if (bannerHover.current) return;
      setCarouselIndex(i => (i + 1) % trendingGames.length);
    }, 5000);
    return ()=> clearInterval(bannerAutoRef.current);
  },[trendingGames]);

  // optional row auto-scroll every 6s, pause on hover
  useEffect(()=>{
    if (!rowRef.current) return;
    rowAutoRef.current = setInterval(()=>{
      if (rowHover.current) return;
      rowRef.current.scrollBy({ left: scrollByAmount(), behavior: 'smooth' });
    }, 6000);
    return ()=> clearInterval(rowAutoRef.current);
  },[trendingGames]);
  if (isLoading) {
    return (
      <div className="main-root loading">
        <Navigation />
        <div className="banner skeleton-loading" />
        <div className="page-container">
          <div className="skeleton-cards">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton-card pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) return (
    <div className="main-root error">
      <Navigation />
      <div className="error-message">
        <h2>Oops!</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="button gradient">
          Try Again
        </button>
      </div>
    </div>
  );

  const renderBannerContent = () => (
    <div className={`bannerBox ${bannerFading ? 'fade' : ''}`}>
      <h1 className="bannerTitle">{active.name}</h1>
      <p className="bannerDescription">{active.description}</p>
      <div className="bannerActions">
        <button className="button gradient">
          <span>Play Now</span>
          <span className="arrow-icon">→</span>
        </button>
      </div>
      <ul className="carousel">
              {trendingGames.map((game, idx) => (
                <li
                  key={game.id ?? idx}
                  className={idx === carouselIndex ? 'selected' : ''}
                  onClick={() => setCarouselIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter') setCarouselIndex(idx); }}
                  aria-label={`Show ${game.name}`}
                >
                  <img src={game.image} alt={game.name || `game-${idx}`} onError={(e)=>{ e.currentTarget.style.display='none'; }} />
                </li>
              ))}
        </ul>
            <div className="indicator-dots" role="tablist" aria-label="Featured items">
              {trendingGames.map((_, i) => (
                <button key={i} className={i===carouselIndex? 'active':''} onClick={()=>setCarouselIndex(i)} aria-label={`Show item ${i+1}`} />
              ))}
            </div>
            <div className="bannerThumbControls">
              <button className="thumb-arrow left" onClick={prevBanner} aria-label="Previous featured">‹</button>
              <button className="thumb-arrow right" onClick={nextBanner} aria-label="Next featured">›</button>
            </div>
    </div>
  );

  const renderTrendingSection = () => (
    <div className="trendingSection">
      <div className="trendingHeader">
        <h1>Featured Games</h1>
        <div className="header-actions">
          <div className="rowButtons">
            <button 
              className="nav-btn" 
              onClick={rowPrev}
              aria-label="Previous games"
            >
              <span className="arrow">←</span>
            </button>
            <button 
              className="nav-btn" 
              onClick={rowNext}
              aria-label="Next games"
            >
              <span className="arrow">→</span>
            </button>
          </div>
          <button className="button gradient">Browse Library</button>
        </div>
      </div>

      <div
        className="row-carousel"
        ref={rowRef}
        onMouseEnter={()=> (rowHover.current = true)} onMouseLeave={()=> (rowHover.current = false)}
        role="list"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') rowPrev();
          if (e.key === 'ArrowRight') rowNext();
        }}
        aria-label="Trending games carousel"
      >
        {trendingGames.map((game, idx) => (
          <div className="card-wrapper" role="listitem" key={game.id ?? idx}>
            <Card game={game} />
          </div>
        ))}
      </div>
    </div>
  );

  return trendingGames.length > 0 ? (
    <div className="main-root">
      <Navigation />
      <div className="banner" 
        onMouseEnter={() => bannerHover.current = true}
        onMouseLeave={() => bannerHover.current = false}
      >
        <div className="banner-overlay" />
        {active.image && (
          <img
            src={active.image}
            alt={active.name}
            className="banner-img"
            loading="eager"
            onError={(e) => e.currentTarget.style.display = 'none'}
          />
        )}
        {renderBannerContent()}
      </div>
      <div className="page-container">
        {renderTrendingSection()}
      </div>
    </div>
  ) : null;
}

export default Main
