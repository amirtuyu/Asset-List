import Navbarr from "../../Components/Navbar/Navbar";
import "./AssetList.css";
import { useState } from "react";
import FilterList from "../../Components/FilterList/FilterList";
import ElementBuilder from "../../Components/ElementBuilder/ElementBuilder";
function AssetList() {
   const[stateFilter,setStateFilter]=useState({1:true,2:false,3:false})
   const [inputstate,setInputstate]=useState('')

  return (
    <div className="pages">
      <Navbarr />
      <div className="container-list">
        <div className="Navbar">
          <input value={inputstate} onChange={(e)=>setInputstate(e.target.value)} type="text" placeholder="جستجو" />
          <FilterList setstateFilter={setStateFilter} stateFilter={stateFilter}/>
        </div>
        <hr />
        <ElementBuilder serching={inputstate} stateFilter={stateFilter} />
      </div>
    </div>
  );
}

export default AssetList;
