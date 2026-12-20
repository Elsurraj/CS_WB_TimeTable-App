import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/timetable.css'

const AdminPanel = () => {
    return (
        <section className="admin-section">
          <div className="container">
            <div className="admin-header">
              <div>
                <span>Administration</span>
                <h1>Staff dashboard</h1>
              </div>
            </div>
            <div className="admin-grid">
              <Link className="admin-card" to="/timetable"><i className="ri-calendar-2-line"></i><div><h2>Timetable</h2><p>Generate and review academic schedules</p></div><i className="ri-arrow-right-line"></i></Link>
              <Link className="admin-card" to="/about"><i className="ri-building-line"></i><div><h2>University information</h2><p>Review portal and institution details</p></div><i className="ri-arrow-right-line"></i></Link>
              <div className="admin-card admin-card--disabled"><i className="ri-team-line"></i><div><h2>Manage students</h2><p>Student management is coming soon</p></div><span className="admin-card__badge">Soon</span></div>
              <div className="admin-card admin-card--disabled"><i className="ri-calendar-todo-line"></i><div><h2>Create schedule</h2><p>Schedule editor is coming soon</p></div><span className="admin-card__badge">Soon</span></div>
            </div>
          </div>
        </section>
    )
}

export default AdminPanel
