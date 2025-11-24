const Factcard = (props) => {
    return ( <>
     <div className="bg bg-white h-25 w-55 rounded-3xl p-3 flex gap-5 items-center">
          <div className="bg-[#ee9d1e] h-18 w-18  rounded-2xl content-center grid justify-center">
            <img src={props.Factimg} alt="img" />
          </div>
       <span><h1 className="text-2xl font-extrabold">{props.number}</h1>  <p>{props.facter}</p></span>
     </div>


    </> );
}
 
export default Factcard;