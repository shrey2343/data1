import { Component } from "react" 
import "./Forms.css"


class Form extends Component{
    constructor()
    {
        super();
        this.state={
            username:'',
            comments:'',
            topic:'react'
        }
    }
    handelUsernameChange=(event)=>{
        this.setState({
            username:event.target.value
        })
    }
     handelCommentsChange=(event)=>{
        this.setState({
            comments:event.target.value
        })
    }
     handelTopicChange=(event)=>{
        this.setState({
            topic:event.target.value
        })
    }
     handelSubmit=(event)=>{
       alert(`${this.state.username},${this.state.comments},${this.state.topic}`)
        event.preventDefault();
       
    }
    render(){
        return(
            <form onSubmit={this.handelSubmit} >
                <div>
                    <label>Enter user name...</label>
                    <input type="text" value={this.state.username} onChange={this.handelUsernameChange}></input>
                </div>
                <div>
                    <label>Enter comments</label>
                    <input type="text" value={this.state.comments} onChange={this.handelCommentsChange}></input>
                </div>
                <div>
                    <label>Enter topic</label>
                    {/* <input type="text" value={this.state.topic} onChange={this.handelTopicChange}></input> */}
                   <select value={this.state.topic} onChange={this.handelTopicChange}>
                        <option value="react">React</option>
                        <option value="java">JAVA</option>
                        <option value="javascript">JavaScript</option>
                   </select>
                </div>
                <button className="myButton" >submit</button>
            </form>
        )
    }
}
export default  Form;