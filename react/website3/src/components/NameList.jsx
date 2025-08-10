function NameList()
{

const names =['deepika','rashmika','ritika'];


return(
    <div>
        <h2>List of names</h2>
        <ul>
{/* <h2>{names[0]}</h2>
<h2>{names[1]}</h2>
<h2>{names[2]}</h2> */}
{names.map((name, index) => <li key="index">{name}</li>)}
</ul>
    </div>
)


}
export default NameList;