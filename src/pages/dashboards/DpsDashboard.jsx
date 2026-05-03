import React from 'react';

const DpsDashboard = () => {
  return (
    <div className="container-fluid">
      <div className="upper_banner-text">
        <div className="top_content"><h4>DPS School Dashboard</h4></div>
      </div>
      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card card-custom shadow-sm p-4 text-center">
            <h5>Registered Teachers</h5>
            <h3 style={{ color: '#f7971e', fontWeight: 'bold' }}>45</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card card-custom shadow-sm p-4 text-center">
            <h5>Total Students</h5>
            <h3 style={{ color: '#f7971e', fontWeight: 'bold' }}>1,200</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card card-custom shadow-sm p-4 text-center">
            <h5>Avg Performance</h5>
            <h3 style={{ color: '#f7971e', fontWeight: 'bold' }}>78%</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DpsDashboard;
