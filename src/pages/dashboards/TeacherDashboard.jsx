import React from 'react';

const TeacherDashboard = () => {
  return (
    <div className="container-fluid">
      <div className="upper_banner-text">
        <div className="top_content"><h4>Teacher Dashboard</h4></div>
      </div>
      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card card-custom shadow-sm p-4 text-center">
            <h5>My Classes</h5>
            <h3 style={{ color: '#40c057', fontWeight: 'bold' }}>5</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card card-custom shadow-sm p-4 text-center">
            <h5>My Students</h5>
            <h3 style={{ color: '#40c057', fontWeight: 'bold' }}>150</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card card-custom shadow-sm p-4 text-center">
            <h5>Pending Assignments</h5>
            <h3 style={{ color: '#40c057', fontWeight: 'bold' }}>12</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
