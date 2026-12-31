import { useState } from 'react'
import Header from './Header.jsx'
import Body from './Body.jsx'
import Footer from './Footer.jsx'

export default function App() {
  const [results, setResults] = useState(null);
  const [nicheQuery, setNicheQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');

  const handleSearch = async() => {
    if (!locationQuery) return;

    try {
      const response = await fetch(`https://bizdata-web.vercel.app/api/businesses?location=${encodeURIComponent(locationQuery)}&category=${encodeURIComponent(nicheQuery)}&limit=30`);

      if (!response.ok) {
        setResults({businesses: []});
        return;
      }


      const data = await response.json();
      console.log(data);

      setResults(data && Array.isArray(data.businesses) ? data : {businesses: []});
    } catch(error) {
      console.error("Search failed:", error);
      setResults({businesses: []});
    }
  };

  return (
    <div className = "bg-zinc-100 min-h-screen flex flex-col">
      <Header 
        onSearch = {handleSearch}
        nicheQuery={nicheQuery}
        setNicheQuery={setNicheQuery}
        locationQuery={locationQuery}
        setLocationQuery={setLocationQuery}/>
      <Body results = {results}
        nicheQuery={nicheQuery}
        locationQuery={locationQuery}/>
      <Footer/>
    </div>
  )
}
