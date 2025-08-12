import './FilterList.css'
function FilterList(props){
    const HandlerButton =(key)=>{
        props.setstateFilter({1:false,2:false,3:false,[key]:true})
    }
return(
    <div className="filter-container">
        <button className={props.stateFilter[1] ? "toggle" : ""} onClick={()=>HandlerButton(1)} key={1}>همه</button>
        <button className={props.stateFilter[2] ? "toggle" : ""} onClick={()=>HandlerButton(2)} key={2}>فعال</button>
        <button className={props.stateFilter[3] ? "toggle" : ""} onClick={()=>HandlerButton(3)} key={3}>غیرفعال</button>
    </div>
)
}
export default FilterList