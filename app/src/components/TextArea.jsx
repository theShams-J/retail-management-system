export default function TextArea(props) {
    return (
        <>   <div className="mb-3 row">               
                <label className="col-sm-2 col-form-label" htmlFor={props.name}>
                    {props.label}
                </label>
                <div className="col-sm-10">
                    <textarea className="form-control" {...props} name={props.name} id={props.name}></textarea>
                </div>
            </div>
        </>
    )
}