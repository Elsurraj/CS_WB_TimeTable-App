import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { Container, Row } from 'reactstrap';
import LoginImg from '../assest/images/hero4.jpeg';
import '../styles/loginTimetable.css';

const GenerateTT = () => {
    // State variables to store form input values
    const [regNumber, setRegNumber] = useState('');
    const [faculty, setFaculty] = useState('');
    const [department, setDepartment] = useState('');
    const [semester, setSemester] = useState('');
    const [session, setSession] = useState('');
    const [level, setLevel] = useState('');
    const [formError, setFormError] = useState('');

    const navigate = useNavigate(); // Initialize useNavigate hook

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent default form submission
        setFormError('');

        // Check the conditions for navigation
        if (
            regNumber && // Ensure reg number is entered
            faculty === 'computing' &&
            department === 'Computer Science' &&
            semester && // Ensure semester is selected
            session // Ensure session is selected
        ) {
            switch (level) {
                case '100L':
                    navigate('/oneHL');
                    break;
                case '200L':
                    navigate('/twoHL');
                    break;
                case '300L':
                    navigate('/threeHL'); // Assuming this should be /threeHL based on typical progression
                    break;
                case '400L': // You had 400L in your select but no rule for it
                    navigate('/fourHL'); // Added a rule for 400L
                    break;
                case '500L':
                    navigate('/fiveHL');
                    break;
                default:
                    setFormError('Please select a valid academic level.');
                    break;
            }
        } else {
            setFormError('Please complete every field and select Computing / Computer Science.');
        }
    };

    return (
        <section className="auth-section timetable-generator">
            <Container>
                <Row className="justify-content-center">
                    <div className="auth-layout generator-layout">
                        <div className="auth-visual">
                            <img src={LoginImg} className="bg-image" alt="ATBU timetable planning" />
                            <div className="auth-visual-overlay">
                                <span>Academic Schedule</span>
                                <h2>Your classes, organized.</h2>
                            </div>
                        </div>
                        <div className="auth-card generator-card">
                            <div className="auth-card__header">
                                <span className="auth-card__icon"><i className="ri-calendar-2-line"></i></span>
                                <h1>Generate timetable</h1>
                                <p>Select your academic details to continue.</p>
                            </div>
                            <form className="auth-form generator-form" onSubmit={handleSubmit}>
                                <label htmlFor="regNumber">Registration number</label>
                                <input id="regNumber"
                                                type="text"
                                                placeholder="Enter registration number"
                                                required
                                                value={regNumber}
                                                onChange={(e) => setRegNumber(e.target.value)}
                                            />
                                            <div className="generator-grid">
                                            <div>
                                            <label htmlFor="faculty">Faculty</label>
                                                <select id="faculty" value={faculty} onChange={(e) => setFaculty(e.target.value)}>
                                                    <option value=''>Select faculty</option>
                                                    <option value='computing'>Computing</option>
                                                    <option value='science'>Science</option>                                                    
                                                </select>
                                            </div>
                                            <div>
                                            <label htmlFor="department">Department</label>
                                                <select id="department" value={department} onChange={(e) => setDepartment(e.target.value)}>
                                                    <option value="">Department</option>                                               
                                                    <option value='Computer Science'>Computer Science</option>
                                                    <option value='Cyber Security'>Cyber Security</option>
                                                    <option value='AI'>AI</option>
                                                    <option value='Data Science'>Data Science</option>
                                                </select>
                                            </div>
                                            <div>
                                            <label htmlFor="semester">Semester</label>
                                                    <select id="semester" value={semester} onChange={(e) => setSemester(e.target.value)}>
                                                        <option value="">Select semester</option>
                                                        <option value="1st">1st</option>
                                                        <option value="2nd">2nd</option>
                                                    </select>
                                            </div>
                                            <div>
                                            <label htmlFor="session">Session</label>
                                                    <select id="session" value={session} onChange={(e) => setSession(e.target.value)}>
                                                        <option value="">Select session</option>
                                                        <option value="2018/2019">2018/2019</option>
                                                        <option value="2019/2020">2019/2020</option>
                                                        <option value="2020/2021">2020/2021</option>
                                                        <option value="2021/2022">2021/2022</option>
                                                        <option value="2022/2023">2022/2023</option>
                                                        <option value="2023/2024">2023/2024</option>
                                                    </select>
                                            </div>
                                            </div>
                                            <label htmlFor="level">Academic level</label>
                                          <select id="level" value={level} onChange={(e) => setLevel(e.target.value)}>
                                                <option value="">Select level</option>
                                                <option value="100L">100L</option>
                                                <option value="200L">200L</option>
                                                <option value="300L">300L</option>
                                                <option value="400L">400L</option>
                                                <option value="500L">500L</option>
                                            </select>
                            {formError && <p className="auth-error" role="alert">{formError}</p>}
                                            <button type="submit" className="auth-submit">
                                                Generate timetable <i className="ri-arrow-right-line"></i>
                                            </button>
                            </form>
                        </div>
                    </div>
                </Row>
            </Container>
        </section>
    );
};

export default GenerateTT;