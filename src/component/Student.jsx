import { useContext } from "react"
import { Cont } from "../App"

function Student() {

    const u = useContext(Cont)
    return (
        <>
            {u.s && <div className="student">
                <div className="cross">
                    <svg onClick={() => { u.sets(false), u.setm(true) }} xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi bi-x-circle-fill x" viewBox="0 0 16 16">
                        <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293z" />
                    </svg>
                </div>
               
               <label htmlFor="s" className="elabel">Student Name</label> <br />
               <center><input id="s" className="ninput" type="text" placeholder="Student name"/></center>

               <div className="d4">
                <label className="elabel" htmlFor="i">Student ID</label>
                <input id="i" className="cinput" type="text" placeholder="ex: 123456"/>
               </div>
               <div className="d4">
                <label className="elabel" htmlFor="c">Class</label>
                <input id="c" className="cinput" type="number"/>
               </div>
               <div className="d4">
                <label className="elabel" htmlFor="d">Date</label>
                <input id="d" className="cinput" type="date"/>
               </div>
               <div className="d4">
                <label className="elabel" htmlFor="si">Signature</label>
                <input id="si" className="cinput" type="file"/>
               </div>
               
            </div>}
        </>
    )
}
export default Student