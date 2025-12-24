import { useContext } from "react"
import { Cont } from "../App"
import Student from "./Student"

function Edupage() {

    const u = useContext(Cont)
    return (
        <>
            <div className="main-container">
                <div>
                    <center><div className="mcap">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi bi-mortarboard cap" viewBox="0 0 16 16">
                            <path d="M8.211 2.047a.5.5 0 0 0-.422 0l-7.5 3.5a.5.5 0 0 0 .025.917l7.5 3a.5.5 0 0 0 .372 0L14 7.14V13a1 1 0 0 0-1 1v2h3v-2a1 1 0 0 0-1-1V6.739l.686-.275a.5.5 0 0 0 .025-.917zM8 8.46 1.758 5.965 8 3.052l6.242 2.913z" />
                            <path d="M4.176 9.032a.5.5 0 0 0-.656.327l-.5 1.7a.5.5 0 0 0 .294.605l4.5 1.8a.5.5 0 0 0 .372 0l4.5-1.8a.5.5 0 0 0 .294-.605l-.5-1.7a.5.5 0 0 0-.656-.327L8 10.466zm-.068 1.873.22-.748 3.496 1.311a.5.5 0 0 0 .352 0l3.496-1.311.22.748L8 12.46z" />
                        </svg>
                    </div></center>
                    <div className="edumanage">
                        <ul>
                            <li className="first">EduManage Pro</li>
                            <li className="second">Sign in to your account</li>
                        </ul>
                    </div>
                </div>

                {u.m && <div className="container">
                    <ul className="login-font">
                        <li className="first1">Login</li>
                        <li className="second1">Enter your credentials to access the system</li>
                    </ul>

                    <label htmlFor="" className="elabel">Email</label> <br />
                    <center><input type="text" placeholder="Enter your email" /></center> <br />
                    <label htmlFor="" className="elabel">Password</label> <br />
                    <center> <input type="text" placeholder="Enter your password" /></center> <br />
                    <center><button>Sign In</button></center>
                </div>}

                <Student />

                <div className="container2">
                    <ul className="login-font">
                        <li className="first2">Demo Accounts</li>
                        <li className="second1">Click any account below to auto-fill login </li>
                    </ul>

                    <div className="group-div">
                        <div className="double-div">
                            <button className="sf"><span onClick={() => { u.sets(true), u.setm(false) }}>Student</span></button>
                            <button className="sf"><span>Faculty</span></button>
                        </div>
                        <div className="double-div">
                            <button className="sf"><span>Manager</span></button>
                            <button className="sf"><span>Owner</span></button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Edupage