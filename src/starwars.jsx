import {useState,useEffect} from "react";

export default function Starwars() {
  const [starWardata, setStarWardata] = useState({});
  const [count, setCount] = useState(1);
  useEffect(() => {
    fetch(`https://breakingbadapi.com/api/characters/${count}`)
      .then((res) => res.json())
      .then((data) => setStarWardata(data));
    
  }, [count]);
    

  useEffect(() => {
    fetch(`https://breakingbadapi.com/api/characters/${count}`)
      .then((res) => res.json())
      .then((data) => setStarWardata(data[0]));


  // React.useEffect(() => {
  //   fetch(`https://api.adviceslip.com/advice`)
  //     .then((res) => res.json())
  //     .then((data) => setStarWardata(data));
    
  //   }, [count]);
    // React.useEffect(() => {
      //   fetch(`https://dog.ceo/api/breeds/image/random`)
      //     .then((res) => res.json())
      //     .then((data) => setStarWardata(data));
      {/* <img src={starWardata.message} alt="Random Dog" /> */}
      
      // }, [count]);
      // React.useEffect(() => {
        //   fetch(`https://catfact.ninja/fact`)
  //     .then((res) => res.json())
  //     .then((data) => setStarWardata(data));
    
  // }, [count]);
  // React.useEffect(() => {
  //   fetch(`https://swapi.dev/api/people/${count}`)
  //     .then((res) => res.json())
  //     .then((data) => setStarWardata(data));
  // }, [count]);
  

  return (
    <>
      <div>
        <h2>The count is {count}</h2>
        <button onClick={() => setCount((prev) => prev + 1)}>
          Get next character
        </button>

        {/* Show JSON */}
        <pre>{JSON.stringify(starWardata, null, 2)}</pre>
        {/* <h1>{starWardata.slip?.advice}</h1> */}
        <h>{starWardata.name}</h>
        <p>{starWardata.char_id}</p>
        <img src={starWardata.img} alt={starWardata.name} />
        <h1>Nickname is : {starWardata.nickname}</h1>

       

        
      </div>
    </>
  );
}
