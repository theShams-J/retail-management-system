export default function Select(props) {
    return (
        <>   <div className="mb-3 row">               
                <label className="col-sm-2 col-form-label" htmlFor={props.name}>
                    {props.label}
                </label>
                <div className="col-sm-10">
                    <select className="form-select" {...props} name={props.name} id={props.name} type={props.type}>
                        <option value="">Select</option>
                        {props.children}
                    </select>
                </div>
            </div>
        </>
    )
}