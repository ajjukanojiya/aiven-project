import React from 'react';

const StemDashboard = () => {
  return (
    <div className="container-fluid">
      <div className="upper_banner-text">
        <div className="top_content"><h4>STEM Admin Dashboard</h4></div>
      </div>
      <div className="row mt-4">
        <div className="col-md-3">
          <div className="card card-custom shadow-sm p-4 text-center">
            <h5>Total Schools</h5>
            <h3 style={{ color: '#b084cc', fontWeight: 'bold' }}>124</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card card-custom shadow-sm p-4 text-center">
            <h5>Total Teachers</h5>
            <h3 style={{ color: '#b084cc', fontWeight: 'bold' }}>450</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card card-custom shadow-sm p-4 text-center">
            <h5>Total Students</h5>
            <h3 style={{ color: '#b084cc', fontWeight: 'bold' }}>12,500</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card card-custom shadow-sm p-4 text-center">
            <h5>Active Courses</h5>
            <h3 style={{ color: '#b084cc', fontWeight: 'bold' }}>32</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StemDashboard;
