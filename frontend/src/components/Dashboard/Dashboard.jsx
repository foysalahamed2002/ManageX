import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import CurrencyFormat from 'react-currency-format';

const Dashboard = () => {
    // Static data for charts
    const staticExpenseChart = [
        { _id: '2023-09-01', TotalAmount: 400 },
        { _id: '2023-09-02', TotalAmount: 300 },
        // Add more data points as needed...
    ];
    const staticSaleChart = [
        { _id: '2023-09-01', TotalAmount: 500 },
        { _id: '2023-09-02', TotalAmount: 700 },
        // Add more data points as needed...
    ];
    const staticReturnChart = [
        { _id: '2023-09-01', TotalAmount: 200 },
        { _id: '2023-09-02', TotalAmount: 100 },
        // Add more data points as needed...
    ];
    const staticPurchaseChart = [
        { _id: '2023-09-01', TotalAmount: 600 },
        { _id: '2023-09-02', TotalAmount: 800 },
        // Add more data points as needed...
    ];

    const data = [
        { title: 'Total Company', value: '100', color: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)' },
        { title: 'Total User', value: '100', color: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)' },
        { title: 'Total Project', value: '100', color: 'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)' },
        { title: 'Total Insvestor', value: '100', color: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)' },
    ];
    // Static totals
    const staticExpenseTotal = 7000;
    const staticSaleTotal = 15000;
    const staticReturnTotal = 5000;
    const staticPurchaseTotal = 12000;

    return (
        <div className="container-fluid">
            <div className="row">
            {data.map((item, index) => (
                    <div className="col-md-3 mb-4" key={index}>
                        <div className="card text-black" style={{ background: item.color }}>
                            <div className="card-body">
                                <div className="d-flex align-items-center">
                                    <div>
                                        <h5 className="card-title">{item.title}</h5>
                                        <p className="card-text">{item.value}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                
                {/* <div className="col-md-3 p-2">
                    <div className="card">
                        <div className="card-body">
                            <span className="h5">
                                <CurrencyFormat value={staticReturnTotal} displayType={'text'} thousandSeparator={true} prefix={'$'} />
                            </span>
                            <p>Total Return</p>
                        </div>
                    </div>
                </div> */}
            </div>
            <div className="row">
                <div className="col-md-6 p-2">
                    <div className="card">
                        <div className="card-body">
                            <span className="h6">Expense Last 30 Days</span>
                            <ResponsiveContainer className="mt-4" width="100%" height={200}>
                                <AreaChart data={staticExpenseChart}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="_id" />
                                    <YAxis />
                                    <Tooltip />
                                    <Area type="monotone" dataKey="TotalAmount" stroke="#CB0C9F" fill="#CB0C9F" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 p-2">
                    <div className="card">
                        <div className="card-body">
                            <span className="h6">Sales Last 30 Days</span>
                            <ResponsiveContainer className="mt-4" width="100%" height={200}>
                                <AreaChart data={staticSaleChart}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="_id" />
                                    <YAxis />
                                    <Tooltip />
                                    <Area type="monotone" dataKey="TotalAmount" stroke="#8884d8" fill="#8884d8" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 p-2">
                    <div className="card">
                        <div className="card-body">
                            <span className="h6">Purchase Last 30 Days</span>
                            <ResponsiveContainer className="mt-4" width="100%" height={200}>
                                <AreaChart data={staticPurchaseChart}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="_id" />
                                    <YAxis />
                                    <Tooltip />
                                    <Area type="monotone" dataKey="TotalAmount" stroke="#00A884" fill="#00A884" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 p-2">
                    <div className="card">
                        <div className="card-body">
                            <span className="h6">Return Last 30 Days</span>
                            <ResponsiveContainer className="mt-4" width="100%" height={200}>
                                <AreaChart data={staticReturnChart}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="_id" />
                                    <YAxis />
                                    <Tooltip />
                                    <Area type="monotone" dataKey="TotalAmount" stroke="#CB0C9F" fill="#CB0C9F" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;