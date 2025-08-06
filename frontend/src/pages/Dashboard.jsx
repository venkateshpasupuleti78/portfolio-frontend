import React, { useEffect, useState } from 'react';
import OverviewCards from '../components/OverviewCards';
import { getHoldings } from '../api/portfolio';

function Dashboard() {
  const [holdings, setHoldings] = useState([]);
  useEffect(() => {
    getHoldings().then(res => setHoldings(res.data));
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Portfolio Dashboard</h1>
      <OverviewCards />
      <pre>{JSON.stringify(holdings, null, 2)}</pre>
    </div>
  );
}
export default Dashboard;