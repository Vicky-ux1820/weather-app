import React, { useEffect, useRef, useState } from "react";

const Weather = () => {
  const inputRef = useRef();
  const [weatherData, setWeatherData] = useState([]);
  const [Loading, setLoading] = useState(false);

  const searchWeather =()=>{
     const city = inputRef.current.value;
     setLoading(true);
     fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_API_KEY}`)
     .then(res=>res.json())
     .then(data=>setWeatherData(data))
     setLoading(false);
  }

  useEffect(()=>{
    inputRef.current.value = "London"
  }, [])


  return (
    <div className="bg-[#fafafa] flex flex-col justify-start gap-4 p-4 rounded min-w-[45%]  min-h-[40vh]">
      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          placeholder="Enter City Name"
          className="px-4 py-2 border rounded-md outline outline-blue-300 border-gray-300"
        />
        <button
        onClick={searchWeather}
        className="bg-blue-800 text-white px-4 py-2.5 rounded-md cursor-pointer">
          Search
        </button>
      </div>
      { weatherData.main && 
        <div className="flex flex-col gap-4">
          {Loading && <p className="text-blue-800">Loading...</p>}
          <h1 className="text-3xl font-bold">{weatherData.main.temp}</h1>
          <p className="text-2xl font-semibold">{weatherData.main.humidity}</p>
          <p className="text-xl font-medium">{weatherData.wind.speed}</p>
        </div>}
      
    </div>
  );
};

export default Weather;
