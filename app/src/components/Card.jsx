function Card(props){
    return(
        <>
        <div className="card mb-3">   
            <div className="card-header">            
               <div className="row flex-between-end">
                <div className="col-auto align-self-center">
                   <h5 className="mb-0" data-anchor="data-anchor" id="readonly-plain-text">{props.title}
                    <a classname="anchorjs-link"  aria-label="Anchor"  data-anchorjs-icon="#" href="#readonly-plain-text" style={{ paddingLeft: "0.375em" }}></a>
                  </h5>                
                </div>               
              </div>
            </div>     
            <div className="card-body">              
               {props.children}
            </div>         
        </div>         
        </>
    );
}

export default Card;