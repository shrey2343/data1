function NameList(){

    const names=['deepika','rashmika','ritika'];

    return(
        <div>
{/* <h2>{names[0]}</h2>
<h2>{names[1]}</h2>
<h2>{names[2]}</h2> */}
<marquee behavior="" direction="">
<h2>List of Names</h2>
<ul>
    {
        names.map((name,index)=>(<li key="index">{name}</li>))
    }
</ul>
</marquee>

        </div>
    )
}

export default NameList;