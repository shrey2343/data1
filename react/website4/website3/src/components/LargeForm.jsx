import { useState } from "react";

function LargeForm() {
    const [name, setname] = useState("");
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [gender, setgender] = useState("");
    const [agree, setagree] = useState(false);
    const [country, setcountry] = useState("");
    const [bio, setbio] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Name: ${name}
Email: ${email}
Password: ${password}
Gender: ${gender}
Agreed: ${agree ? "Yes" : "No"}
Country: ${country}
Bio: ${bio}`);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h1>Registration Form</h1>

            <div>
                <label>Enter Name: </label>
                <input type="text" value={name} onChange={(e) => setname(e.target.value)} />
            </div>

            <div>
                <label>Enter Email: </label>
                <input type="email" value={email} onChange={(e) => setemail(e.target.value)} />
            </div>

            <div>
                <label>Enter Password: </label>
                <input type="password" value={password} onChange={(e) => setpassword(e.target.value)} />
            </div>

            <div>
                <label>Gender: </label>
                <input
                    type="radio"
                    name="gender"
                    value="male"
                    checked={gender === "male"}
                    onChange={(e) => setgender(e.target.value)}
                /> Male
                <input
                    type="radio"
                    name="gender"
                    value="female"
                    checked={gender === "female"}
                    onChange={(e) => setgender(e.target.value)}
                /> Female
            </div>

            <div>
                <label>
                    <input type="checkbox" checked={agree} onChange={(e) => setagree(e.target.checked)} />
                    Accept terms and Conditions
                </label>
            </div>
            <div>
                <label>Country: </label>
                <select value={country} onChange={(e) => setcountry(e.target.value)}>
                    <option value="">Select Country</option>
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                </select>
            </div>

            <div>
                <label>Bio: </label>
                <textarea value={bio} onChange={(e) => setbio(e.target.value)} />
            </div>


            <button type="submit">Register</button>
        </form>
    );
}

export default LargeForm;
