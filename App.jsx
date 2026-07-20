import React, { useState } from 'react';

const PlantCareWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedCareLevel, setSelectedCareLevel] = useState('all');

  // Sample plant data
  const plants = [
    {
      id: 47,
      name: 'Monstera Deliciosa',
      commonName: 'Monstera',
      location: '2nd Floor - Pods Area',
      floor: 2,
      placement: 'Near Desk B7',
      photo: '🌿',
      careLevel: 'Moderate',
      wateringFreq: 'Every 7-10 days',
      lastWatered: '2 days ago',
      nextWaterDate: 'July 25',
      sunlight: 'Bright, indirect',
      humidity: 'Prefers 60%+',
      fertilizer: 'Monthly in growing season',
      status: 'Healthy',
      urgency: 'low'
    },
    {
      id: 84,
      name: 'Pothos',
      commonName: 'Devil\'s Ivy',
      location: '1st Floor - CEO Office',
      floor: 1,
      placement: 'Window ledge',
      photo: '🍃',
      careLevel: 'Easy',
      wateringFreq: 'Every 10-14 days',
      lastWatered: '5 days ago',
      nextWaterDate: 'July 28',
      sunlight: 'Low to bright indirect',
      humidity: 'Tolerates low humidity',
      fertilizer: 'Every 2-3 months',
      status: 'Healthy',
      urgency: 'medium'
    },
    {
      id: 156,
      name: 'Snake Plant',
      commonName: 'Sansevieria',
      location: 'Rooftop - Garden Area',
      floor: 3,
      placement: 'Corner near railing',
      photo: '🌱',
      careLevel: 'Easy',
      wateringFreq: 'Every 2-3 weeks',
      lastWatered: '8 days ago',
      nextWaterDate: 'July 30',
      sunlight: 'Low to bright light',
      humidity: 'Drought tolerant',
      fertilizer: 'Rarely needed',
      status: 'Needs Attention',
      urgency: 'high'
    },
    {
      id: 23,
      name: 'Philodendron',
      commonName: 'Heartleaf Philodendron',
      location: '2nd Floor - Meeting Room A',
      floor: 2,
      placement: 'Hanging basket',
      photo: '🌳',
      careLevel: 'Easy',
      wateringFreq: 'Every 5-7 days',
      lastWatered: '3 days ago',
      nextWaterDate: 'July 24',
      sunlight: 'Medium indirect',
      humidity: 'Prefers 50%+',
      fertilizer: 'Monthly',
      status: 'Healthy',
      urgency: 'low'
    },
    {
      id: 92,
      name: 'Rubber Plant',
      commonName: 'Ficus elastica',
      location: '1st Floor - Lobby',
      floor: 1,
      placement: 'Corner near entrance',
      photo: '🌲',
      careLevel: 'Moderate',
      wateringFreq: 'Every 7-10 days',
      lastWatered: '1 day ago',
      nextWaterDate: 'July 26',
      sunlight: 'Bright indirect',
      humidity: 'Moderate 40-50%',
      fertilizer: 'Monthly',
      status: 'Healthy',
      urgency: 'low'
    },
    {
      id: 71,
      name: 'Spider Plant',
      commonName: 'Chlorophytum comosum',
      location: '1st Floor - Break Room',
      floor: 1,
      placement: 'Shelf near window',
      photo: '🌾',
      careLevel: 'Easy',
      wateringFreq: 'Every 7-10 days',
      lastWatered: '6 days ago',
      nextWaterDate: 'July 29',
      sunlight: 'Bright, indirect',
      humidity: 'Tolerates various',
      fertilizer: 'Monthly',
      status: 'Healthy',
      urgency: 'medium'
    }
  ];

  // Filter plants
  const filteredPlants = plants.filter(plant => {
    const matchesSearch = plant.commonName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          plant.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === 'all' || plant.floor === parseInt(selectedLocation);
    const matchesCareLevel = selectedCareLevel === 'all' || plant.careLevel === selectedCareLevel;
    return matchesSearch && matchesLocation && matchesCareLevel;
  });

  // Get today's tasks
  const todaysTasks = plants.filter(p => p.nextWaterDate === 'July 24' || p.nextWaterDate === 'July 25');

  const handlePlantClick = (plant) => {
    setSelectedPlant(plant);
    setCurrentPage('plant-detail');
  };

  // Home Page
  const HomePage = () => (
    <div style={{ paddingBottom: '40px' }}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #2d5016 0%, #3a7d1e 100%)',
        padding: '60px 40px',
        borderRadius: '12px',
        color: 'white',
        marginBottom: '40px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '36px', fontWeight: '500', marginBottom: '16px', color: 'white' }}>
          Emumba's Plant Care System
        </h1>
        <p style={{ fontSize: '16px', marginBottom: '24px', opacity: '0.95', color: 'white' }}>
          Transforming chaos into care. 150 plants, research-backed, automated reminders.
        </p>
        <button
          onClick={() => setCurrentPage('system')}
          style={{
            background: '#f5f5f0',
            color: '#2d5016',
            border: 'none',
            padding: '12px 32px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '500',
            fontSize: '15px'
          }}
        >
          Explore the System
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px', marginBottom: '40px' }}>
        {[
          { label: 'Plants monitored', value: '150' },
          { label: 'Species identified', value: '23' },
          { label: 'Office locations', value: '5' },
          { label: 'Annual tasks', value: '2.4K' }
        ].map((stat, i) => (
          <div key={i} style={{
            background: '#f9f9f7',
            border: '1px solid #e5e3db',
            borderRadius: '8px',
            padding: '20px 16px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '500', color: '#2d5016', marginBottom: '4px' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '12px', color: '#666' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Problem & Solution */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '500', marginBottom: '20px' }}>The Problem</h2>
        <div style={{
          background: '#f9f9f7',
          border: '1px solid #e5e3db',
          borderRadius: '12px',
          padding: '24px',
          marginBottom: '20px'
        }}>
          <p style={{ color: '#333', margin: '0 0 12px', lineHeight: '1.6' }}>
            Emumba has 150 plants distributed across 5 office locations. Without documentation or a system:
          </p>
          <ul style={{ color: '#666', margin: '12px 0', paddingLeft: '20px' }}>
            <li>No one knows which plants need what care</li>
            <li>Maintenance depends on individual memory, not process</li>
            <li>Plants suffer from inconsistent care</li>
            <li>There's no central visibility into plant health</li>
          </ul>
        </div>
      </div>

      {/* Solution */}
      <div>
        <h2 style={{ fontSize: '20px', fontWeight: '500', marginBottom: '20px' }}>Our Solution</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
          {[
            { icon: '📚', title: 'Research-backed', desc: 'Every plant\'s needs documented' },
            { icon: '📍', title: 'Location-aware', desc: 'Know where every plant thrives' },
            { icon: '🔔', title: 'Automated reminders', desc: 'Never miss a maintenance task' }
          ].map((item, i) => (
            <div key={i} style={{
              background: '#f9f9f7',
              border: '1px solid #e5e3db',
              borderRadius: '12px',
              padding: '20px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>{item.icon}</div>
              <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '8px', color: '#333' }}>{item.title}</h3>
              <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Dashboard Page
  const DashboardPage = () => (
    <div style={{ paddingBottom: '40px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: '500', marginBottom: '24px' }}>Plant Care Dashboard</h1>

      {/* Today's Tasks */}
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: '500', marginBottom: '16px' }}>Today's tasks ({todaysTasks.length})</h2>
        {todaysTasks.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {todaysTasks.map(task => (
              <div key={task.id} style={{
                background: '#f9f9f7',
                border: '1px solid #e5e3db',
                borderRadius: '8px',
                padding: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <div style={{ fontWeight: '500', marginBottom: '4px' }}>
                    {task.photo} Plant #{task.id} - {task.commonName}
                  </div>
                  <div style={{ fontSize: '13px', color: '#666' }}>
                    {task.location} • Water today
                  </div>
                </div>
                <button
                  onClick={() => handlePlantClick(task)}
                  style={{
                    background: 'transparent',
                    border: '1px solid #ccc',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '13px'
                  }}
                >
                  View details
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ background: '#f9f9f7', padding: '24px', borderRadius: '8px', textAlign: 'center' }}>
            <p style={{ color: '#666', margin: 0 }}>No tasks scheduled for today</p>
          </div>
        )}
      </div>

      {/* This Week's Overview */}
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: '500', marginBottom: '16px' }}>This week's overview</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
          {[
            { label: 'Watering needed', value: '5', color: '#2d5016' },
            { label: 'Fertilizer due', value: '2', color: '#3a7d1e' },
            { label: 'Relocations', value: '1', color: '#c85a17' },
            { label: 'Checks needed', value: '3', color: '#993C1D' }
          ].map((item, i) => (
            <div key={i} style={{
              background: '#f9f9f7',
              border: '1px solid #e5e3db',
              borderRadius: '8px',
              padding: '16px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '20px', fontWeight: '500', color: item.color, marginBottom: '4px' }}>
                {item.value}
              </div>
              <div style={{ fontSize: '12px', color: '#666' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 style={{ fontSize: '16px', fontWeight: '500', marginBottom: '16px' }}>Quick actions</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
          <button
            onClick={() => { setCurrentPage('directory'); setSearchTerm(''); }}
            style={{
              background: '#f9f9f7',
              border: '1px solid #ccc',
              padding: '16px',
              borderRadius: '8px',
              cursor: 'pointer',
              textAlign: 'center',
              fontSize: '13px'
            }}
          >
            View all plants
          </button>
          <button
            onClick={() => setCurrentPage('how-we-built')}
            style={{
              background: '#f9f9f7',
              border: '1px solid #ccc',
              padding: '16px',
              borderRadius: '8px',
              cursor: 'pointer',
              textAlign: 'center',
              fontSize: '13px'
            }}
          >
            See our research
          </button>
        </div>
      </div>
    </div>
  );

  // Plant Directory
  const DirectoryPage = () => (
    <div style={{ paddingBottom: '40px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: '500', marginBottom: '24px' }}>Plant Directory</h1>

      {/* Filters */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', marginBottom: '24px' }}>
        <div>
          <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '6px' }}>Search</label>
          <input
            type="text"
            placeholder="Plant name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #ccc',
              borderRadius: '6px',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
          />
        </div>
        <div>
          <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '6px' }}>Floor</label>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #ccc',
              borderRadius: '6px',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
          >
            <option value="all">All floors</option>
            <option value="1">Floor 1</option>
            <option value="2">Floor 2</option>
            <option value="3">Rooftop</option>
          </select>
        </div>
        <div>
          <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '6px' }}>Care Level</label>
          <select
            value={selectedCareLevel}
            onChange={(e) => setSelectedCareLevel(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #ccc',
              borderRadius: '6px',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
          >
            <option value="all">All levels</option>
            <option value="Easy">Easy</option>
            <option value="Moderate">Moderate</option>
          </select>
        </div>
      </div>

      {/* Plant Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px' }}>
        {filteredPlants.map(plant => (
          <div
            key={plant.id}
            onClick={() => handlePlantClick(plant)}
            style={{
              background: '#f9f9f7',
              border: '1px solid #e5e3db',
              borderRadius: '12px',
              padding: '16px',
              cursor: 'pointer',
              textAlign: 'center',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.borderColor = '#2d5016'}
            onMouseOut={(e) => e.currentTarget.style.borderColor = '#e5e3db'}
          >
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>{plant.photo}</div>
            <div style={{ fontWeight: '500', fontSize: '14px', marginBottom: '4px' }}>
              {plant.commonName}
            </div>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>
              #{plant.id}
            </div>
            <div style={{
              display: 'inline-block',
              fontSize: '11px',
              padding: '4px 8px',
              background: plant.status === 'Healthy' ? '#e8f5e0' : '#fff3e0',
              color: plant.status === 'Healthy' ? '#2d5016' : '#c85a17',
              borderRadius: '4px'
            }}>
              {plant.status}
            </div>
          </div>
        ))}
      </div>

      {filteredPlants.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 20px', color: '#666' }}>
          <p>No plants match your filters</p>
        </div>
      )}
    </div>
  );

  // Plant Detail Page
  const PlantDetailPage = () => (
    <div style={{ paddingBottom: '40px' }}>
      {selectedPlant && (
        <>
          <button
            onClick={() => setCurrentPage('directory')}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#2d5016',
              cursor: 'pointer',
              marginBottom: '20px',
              fontSize: '14px',
              padding: 0
            }}
          >
            ← Back to directory
          </button>

          <div style={{ background: '#f9f9f7', border: '1px solid #e5e3db', borderRadius: '12px', padding: '24px', marginBottom: '24px' }}>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>{selectedPlant.photo}</div>
              <h1 style={{ fontSize: '28px', fontWeight: '500', margin: '0 0 8px' }}>
                {selectedPlant.name}
              </h1>
              <p style={{ fontSize: '14px', color: '#666', margin: '0 0 12px' }}>
                #{selectedPlant.id} • {selectedPlant.location}
              </p>
              <div style={{
                display: 'inline-block',
                fontSize: '12px',
                padding: '6px 12px',
                background: selectedPlant.status === 'Healthy' ? '#e8f5e0' : '#fff3e0',
                color: selectedPlant.status === 'Healthy' ? '#2d5016' : '#c85a17',
                borderRadius: '4px'
              }}>
                {selectedPlant.status}
              </div>
            </div>

            {/* Care Requirements */}
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: '500', marginBottom: '12px' }}>Care requirements</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
                {[
                  { label: 'Watering', value: selectedPlant.wateringFreq },
                  { label: 'Sunlight', value: selectedPlant.sunlight },
                  { label: 'Humidity', value: selectedPlant.humidity },
                  { label: 'Fertilizer', value: selectedPlant.fertilizer }
                ].map((item, i) => (
                  <div key={i} style={{
                    background: '#fff',
                    padding: '12px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    border: '1px solid #e5e3db'
                  }}>
                    <div style={{ color: '#666', marginBottom: '4px' }}>{item.label}</div>
                    <div style={{ fontWeight: '500', fontSize: '13px' }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Maintenance History */}
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: '500', marginBottom: '12px' }}>Maintenance history</h2>
              <div style={{ fontSize: '13px', color: '#666' }}>
                <div style={{ marginBottom: '8px' }}>💧 Last watered: {selectedPlant.lastWatered}</div>
                <div style={{ marginBottom: '8px' }}>📅 Next watering: {selectedPlant.nextWaterDate}</div>
                <div>✅ Care level: {selectedPlant.careLevel}</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '12px' }}>
              <button style={{
                background: '#2d5016',
                color: 'white',
                border: 'none',
                padding: '10px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: '500'
              }}>
                Mark as watered
              </button>
              <button style={{
                background: 'transparent',
                border: '1px solid #ccc',
                padding: '10px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '13px'
              }}>
                Add note
              </button>
              <button style={{
                background: 'transparent',
                border: '1px solid #ccc',
                padding: '10px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '13px'
              }}>
                Report issue
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );

  // How We Built This
  const HowWeBuiltPage = () => (
    <div style={{ paddingBottom: '40px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: '500', marginBottom: '24px' }}>How We Built This</h1>

      {[
        {
          title: 'Problem analysis',
          content: 'We documented the challenges: without a centralized system, plant care was dependent on individual memory. There was no documentation of plant species, locations, or care requirements. This led to inconsistent care and declining plant health.'
        },
        {
          title: 'Research methodology',
          content: 'Our team identified all 150 plants across 5 office locations. We researched each plant species, documented specific care requirements including watering frequency, sunlight needs, humidity preferences, and seasonal adjustments. We also assessed current placement to recommend optimal locations.'
        },
        {
          title: 'System design',
          content: 'We designed a research-backed plant management system including: a digital plant registry, location mapping, maintenance scheduling, and automated reminder capabilities. The goal was to transform reactive maintenance into proactive plant care.'
        },
        {
          title: 'Technology stack',
          content: 'Frontend: React + Tailwind CSS. Database: Firebase for real-time data. Hosting: Vercel. Automation: Zapier for reminders via Slack/Email. The stack was chosen for scalability and ease of use for non-technical caretakers.'
        }
      ].map((section, i) => (
        <div key={i} style={{
          background: '#f9f9f7',
          border: '1px solid #e5e3db',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '16px'
        }}>
          <h2 style={{ fontSize: '16px', fontWeight: '500', marginBottom: '12px', textTransform: 'capitalize' }}>
            {section.title}
          </h2>
          <p style={{ color: '#666', lineHeight: '1.6', margin: 0 }}>
            {section.content}
          </p>
        </div>
      ))}

      <div style={{
        background: 'linear-gradient(135deg, #2d5016 0%, #3a7d1e 100%)',
        borderRadius: '12px',
        padding: '24px',
        color: 'white',
        textAlign: 'center',
        marginTop: '32px'
      }}>
        <h2 style={{ fontSize: '18px', fontWeight: '500', marginBottom: '12px', color: 'white' }}>
          Project success
        </h2>
        <p style={{ margin: 0, opacity: '0.95' }}>
          A caretaker unfamiliar with the plants can now check our system each morning and know exactly what actions to take — transforming plant care from reactive to proactive.
        </p>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '24px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Navigation */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', borderBottom: '1px solid #e5e3db', paddingBottom: '16px', flexWrap: 'wrap' }}>
        {[
          { id: 'home', label: 'Home' },
          { id: 'system', label: 'Dashboard' },
          { id: 'directory', label: 'Plants' },
          { id: 'how-we-built', label: 'About' }
        ].map(nav => (
          <button
            key={nav.id}
            onClick={() => {
              setCurrentPage(nav.id);
              setSelectedPlant(null);
              setSearchTerm('');
            }}
            style={{
              background: currentPage === nav.id ? '#2d5016' : 'transparent',
              color: currentPage === nav.id ? 'white' : '#333',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: currentPage === nav.id ? '500' : '400'
            }}
          >
            {nav.label}
          </button>
        ))}
      </div>

      {/* Page Content */}
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'system' && <DashboardPage />}
      {currentPage === 'directory' && <DirectoryPage />}
      {currentPage === 'plant-detail' && <PlantDetailPage />}
      {currentPage === 'how-we-built' && <HowWeBuiltPage />}

      {/* Footer */}
      <div style={{ marginTop: '40px', paddingTop: '24px', borderTop: '1px solid #e5e3db', textAlign: 'center', fontSize: '12px', color: '#666' }}>
        <p>Emumba Smart Plant Care System • Built by the internship team</p>
      </div>
    </div>
  );
};

export default PlantCareWebsite;
