export default function Input(props) {
    return (
        <div className="mb-3">
            <label className="form-label" htmlFor={props.name}>
                {props.label}
            </label>
            <input className="form-control" {...props} name={props.name} id={props.name} type={props.type} />
        </div>
    )
}