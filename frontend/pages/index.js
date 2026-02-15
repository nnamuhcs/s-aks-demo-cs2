import { useState, useEffect } from 'react';
import Head from 'next/head';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';

export default function Home() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock fetching data from our backend
  useEffect(() => {
    // In a real k8s setup, this would hit the backend service URL
    // For this static demo, we'll simulate the data structure
    const mockData = [
      { id: 1, name: "AK-47 | Asiimov", price: 45.50, trend: "up", history: [40, 42, 41, 44, 45.5] },
      { id: 2, name: "AWP | Dragon Lore", price: 12000.00, trend: "stable", history: [11900, 12000, 11950, 12000, 12000] },
      { id: 3, name: "M4A4 | Howl", price: 3500.00, trend: "up", history: [3200, 3300, 3400, 3450, 3500] },
      { id: 4, name: "Glock-18 | Fade", price: 1200.00, trend: "down", history: [1300, 1280, 1250, 1220, 1200] }
    ];
    setData(mockData);
    setLoading(false);
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', background: '#0d1117', color: '#c9d1d9', minHeight: '100vh' }}>
      <Head>
        <title>CS2 Skin Investment Tracker</title>
      </Head>

      <header style={{ borderBottom: '1px solid #30363d', paddingBottom: '1rem', marginBottom: '2rem' }}>
        <h1 style={{ margin: 0, color: '#58a6ff' }}>💎 CS2 Skin Investment Tracker</h1>
        <p>Live Market Analysis & Opportunity Detection</p>
      </header>

      {loading ? <p>Loading market data...</p> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          {data.map(item => (
            <div key={item.id} style={{ background: '#161b22', padding: '1rem', borderRadius: '8px', border: '1px solid #30363d' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 style={{ margin: 0, fontSize: '1.2rem' }}>{item.name}</h2>
                <span style={{ 
                  background: item.trend === 'up' ? 'rgba(35, 134, 54, 0.2)' : item.trend === 'down' ? 'rgba(218, 54, 51, 0.2)' : 'rgba(139, 148, 158, 0.2)', 
                  color: item.trend === 'up' ? '#3fb950' : item.trend === 'down' ? '#f85149' : '#8b949e',
                  padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold'
                }}>
                  {item.trend.toUpperCase()}
                </span>
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                ${item.price.toFixed(2)}
              </div>
              <div style={{ height: '150px' }}>
                <Line 
                  data={{
                    labels: ['4d ago', '3d ago', '2d ago', 'Yesterday', 'Today'],
                    datasets: [{
                      label: 'Price History',
                      data: item.history,
                      borderColor: '#58a6ff',
                      tension: 0.4
                    }]
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: { x: { display: false }, y: { display: false } }
                  }}
                />
              </div>
              <button style={{ 
                width: '100%', marginTop: '1rem', padding: '0.8rem', border: 'none', borderRadius: '6px', 
                background: '#238636', color: 'white', fontWeight: 'bold', cursor: 'pointer' 
              }}>
                Analyze Opportunity
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}