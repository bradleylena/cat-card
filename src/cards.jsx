import catimage from "./assets/cat.jpg";
import "./index.css";

function Cards() {
  return (
    <div className="cards">
      <img src={catimage} width="150px"></img>
      <h1>El gato</h1>
      <p>Wassup guys im a grey cat</p>
    </div>
  );
}

export default Cards;
