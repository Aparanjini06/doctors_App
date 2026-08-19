import Addnewdoctor from "./components/Addnewdoctor";
import Doctorcard from "./components/Doctorcard";
import Navbar from "./components/Navbar";
import Section from "./components/Section";
import Footer from "./components/Footer";
import "./components/styles.css";
import { useState } from "react";
import { useEffect } from "react";
function App() {

 // const [count, setCount] = useState(0);
  let [count,setCount]=useState(0)
  let [othercount,setOthercount]=useState(0)
  useEffect(()=>{
    console.log('api call logic is running')
  },[othercount])
  return (
    <div>

   { /* {count}

      <button onClick={() => setCount(count + 1)}>
        Click
      </button>*/}
      {count}
      <button onClick={()=>setCount(count+1)}>click</button>
      {othercount}
      <button onClick={()=>setOthercount(othercount+1)}>click count</button>
      <Navbar />
      <Section />

      <div className="doctorcontainer">

        <Doctorcard
          name="John"
          specialization="Heart specialist"
          gender="male"
        />

        <Doctorcard
          name="Madhu"
          specialization="Neuro specialist"
          gender="female"
        />

        <Doctorcard
          name="Shiva"
          specialization="Orthopedic"
          gender="male"
        />

        <Doctorcard
          name="Ram"
          specialization="Dentist"
          gender="male"
        />

        <Doctorcard
          name="Jessy"
          specialization="Pediatrician"
          gender="female"
        />

        <Doctorcard
          name="Sita"
          specialization="Veterinary"
          gender="female"
        />

       
      </div>
    <Addnewdoctor/>
    <Footer/>
    </div>
  );
}

export default App;