import React from 'react';
function OverviewCards() {
  return (
    <div className="grid grid-cols-2 gap-4 mt-4">
      <div className="p-4 shadow-lg bg-white rounded-xl">Total Value: ₹700000</div>
      <div className="p-4 shadow-lg bg-white rounded-xl text-green-600">Gain: ₹100000</div>
    </div>
  );
}
export default OverviewCards;