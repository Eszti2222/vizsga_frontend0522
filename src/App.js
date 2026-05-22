import {getEsemenyek,getKategoriak,modositEsemeny,torolEsemeny } from "./services/api.js";
import './App.css';
import Kategoria from "./components/Kategoria.js";
import {useEffect,useState } from react;

function App() {
  const [esemenyek,setEsemenyek]=useState([]);

  function betoltLista(){
    getEsemenyek.then((data=>{
      setEsemenyek(data);
    }));
  }
  useEffect(()=>{
    betoltLista();
  },[]);

  createEsemenyek(adat).then(()=>{
    betoltLista();
  });
{kivalaszt }

  return (
    <Kategoria getKategoriak={getKategoriak} />,
    <KartyaEsemeny modositEsemeny={modositEsemeny} torolEsemeny={torolEsemeny} kivalaszt={kivalaszt}/>
  );
}

export default App;
