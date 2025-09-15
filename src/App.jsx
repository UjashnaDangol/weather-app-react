import { useState } from 'react'


function App() {
const [search , setSearch] = useState("");
const [information , setInformation] = useState([]);

const info = {
  "lat": 27.7,
  "lon": 85.3,
  "timezone": "Asia/Kathmandu",
  "city": "Kathmandu",
  "current": {
    "dt": 1694455200,
    "temp": 21.5,
    "feels_like": 21.1,
    "humidity": 60,
    "weather": [
      {
        "id": 801,
        "main": "Clouds",
        "description": "few clouds",
        "icon": "02d"
      }
    ]
  },
  "hourly": [
    {
      "dt": 1694458800,
      "temp": 22.1,
      "weather": [
        { "id": 500, "main": "Rain", "description": "light rain", "icon": "10d" }
      ]
    },
    {
      "dt": 1694462400,
      "temp": 23.0,
      "weather": [
        { "id": 800, "main": "Clear", "description": "clear sky", "icon": "01d" }
      ]
    }
  ],
  "daily": [
    {
      "dt": 1694484000,
      "temp": {
        "day": 24.5,
        "min": 18.0,
        "max": 26.1
      },
      "weather": [
        { "id": 802, "main": "Clouds", "description": "scattered clouds", "icon": "03d" }
      ]
    }
  ]
}



const fetchSearch = () =>{
info.city.toLowerCase() === search.toLowerCase() ? setInformation([info]): setInformation([]);

console.log(information);
}




  return (
    <>
     
     <div>

    {/*search-bar*/}
      <input 
      value={search}
      type="text" 
      placeholder='search city here'
      onChange = {(e) => setSearch(e.target.value)}
      />
      
    {/*search-button*/}

    <button
    value={search}
    onClick={fetchSearch}>
    Search
    </button>
     </div>

     <div>
      {
        information.map((m)=>
        <>
    <p>City: {information[0].city}</p>
    <p>Timezone: {information[0].timezone}</p>
    <p>Temperature: {information[0].current.temp}°C</p>
    <p>Feels Like: {information[0].current.feels_like}°C</p>
    <p>Weather: {information[0].current.weather[0].description}</p>
    <p>Humidity: {information[0].current.humidity}%</p>
    
        </>
      
      )
      }
     </div>
        
    </>
  )
}

export default App
