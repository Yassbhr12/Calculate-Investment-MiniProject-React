export function Input({label , onSelect , name , newInput}){
    return (
        <p >
            <label >{label}</label>
            <input onChange={onSelect} value={newInput} type="number" name={name} required/>
        </p>
    )
}