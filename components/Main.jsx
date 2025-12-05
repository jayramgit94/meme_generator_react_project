import { useState, useEffect } from "react";

export default function Main() {
  const [meme, setMeme] = useState({
    topText: "One Does Not Simply",
    bottomText: "Walk into mordor",
    randomImage: "http://i.imgflip.com/1bij.jpg",
  });

  const [allMemes, setAllMemes] = useState([]);

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then((res) => res.json())
      .then((data) => {
        const memesArray = data.data.memes;
        setAllMemes(memesArray);
      });
  }, []);

  function getMeneImage() {
    const randomNumber = Math.floor(Math.random() * allMemes.length);
    const url = allMemes[randomNumber].url;
    setMeme((prevMeme) => ({
      ...prevMeme,
      randomImage: url,
    }));
  }

  function handleChange(event) {
    const { value, name } = event.currentTarget;
    setMeme((prevMeme) => ({
      ...prevMeme,
      [name]: value,
    }));
  }

  return (
    <main>
      <div className="form">
        <label>
          Top Text
          <input
            type="text"
            placeholder="One Does Not Simply"
            name="topText"
            onChange={handleChange}
            value={meme.topText}
          />
        </label>

        <label>
          bottom Text
          <input
            type="text"
            placeholder="Walk into mordor"
            name="bottomText"
            onChange={handleChange}
            value={meme.bottomText}
          />
        </label>
        <button onClick={getMeneImage}>get a new meme image</button>
        <div>
          <div className="meme">
            <img src={meme.randomImage} />
            <span className="top">{meme.topText}</span>
            <span className="bottom">{meme.bottomText}</span>{" "}
          </div>
        </div>
      </div>
    </main>
  );
}
