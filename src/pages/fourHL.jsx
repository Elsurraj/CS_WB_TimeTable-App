import React from 'react'
import '../styles/timetable.css'

const fourHL = () => {
    return (
        <div className="container timetable-page">
        <div className="row">
           <div className="timetable">
               <div className="heading">
                   <h1>Abubakar Tafawa <span>balewa</span> University <span>Bauchi</span></h1>
                   <h2>faculty of Computing</h2>
                   <h3>Department of <span>computer</span> Science <span>Timetable</span></h3>
               </div> <br />
             <div className="it-notice">
                <span><i className="ri-briefcase-line"></i></span>
                <h1>400 level students are on industrial training</h1>
                <p>There is no timetable for 400 level because students are completing their one-year IT placement.</p>
             </div>
                    </div>
                  </div>
                </div>
    )
}

export default fourHL
