import React from 'react';

const StudentDashboard = () => {
  return (
    <div className="container-fluid">
      <div className="upper_banner-text">
        <div className="top_content"><h4>Student Dashboard</h4></div>
      </div>
      
      <div className="row mt-4">
        <div className="col-md-6">
          <div className="card card-custom shadow-sm p-4" style={{ height: '100%' }}>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6>Overall<br/>Class Score</h6>
                <div className="score-number" style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#3b5bdb' }}>68%</div>
              </div>
              <div className="trophy">
                <img src="images/sadmin-img/cup.png" alt="cup" style={{ width: '80px' }} />
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card card-custom shadow-sm p-4" style={{ height: '100%' }}>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6>Course<br/>Assigned</h6>
                <div className="score-number" style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#f59f00' }}>24</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center" style={{ backgroundColor: '#ff7675', color: 'white', border: 'none', borderRadius: '10px' }}>
            <h6>Active Enrollments</h6>
            <h2>23</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center" style={{ backgroundColor: '#74b9ff', color: 'white', border: 'none', borderRadius: '10px' }}>
            <h6>Upcoming Sessions</h6>
            <h2>2</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center" style={{ backgroundColor: '#55efc4', color: 'white', border: 'none', borderRadius: '10px' }}>
            <h6>Avg Performance</h6>
            <h2>80%</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center" style={{ backgroundColor: '#a29bfe', color: 'white', border: 'none', borderRadius: '10px' }}>
            <h6>Assessment Grade</h6>
            <h2>A</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
