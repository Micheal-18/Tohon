import React from 'react';

const Loyalty = () => {
  const programs = [
    { tier: 'Bronze', points: 0, reward: '10% off next purchase' },
    { tier: 'Silver', points: 500, reward: 'Free shipping' },
    { tier: 'Gold', points: 1200, reward: 'Exclusive launches' },
  ];

  return (
    <section className="min-h-screen bg-white p-6 rounded-lg shadow-sm">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Loyalty Program</h1>
        <p className="text-gray-500 mt-2">Track loyalty tiers, rewards, and customer engagement.</p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {programs.map(program => (
          <div key={program.tier} className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-3">{program.tier}</h2>
            <p className="text-gray-600 mb-4">Points needed: <span className="font-semibold">{program.points}</span></p>
            <p className="text-gray-700">Reward: {program.reward}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold mb-4">How it works</h2>
        <ul className="space-y-3 text-gray-700">
          <li>• Earn points for every purchase.</li>
          <li>• Reach higher tiers to unlock better rewards.</li>
          <li>• Customers can redeem points for discounts and special offers.</li>
        </ul>
      </div>
    </section>
  );
};

export default Loyalty;
