export default function Button(props) {
    return (
        <>   
           <div className="mb-3 row">              
                <div className="col-sm-10">
                    <input className="btn btn-primary offset-2" {...props}  name={props.name} id={props.name} />
                </div>
            </div>
        </>
    )
}