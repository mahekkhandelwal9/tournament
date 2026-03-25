import React from 'react';

function Step2BasicInfo({ data, updateData }) {
  return (
    <div className="animate-fade-in" style={{ padding: '1rem 0' }}>
      <h2>Basic Info</h2>
      <p style={{ marginBottom: '2rem' }}>Let's get the essential details for your {data.sport} tournament.</p>

      <div className="form-group">
        <label>Event Name</label>
        <input 
          type="text" 
          placeholder="e.g. Summer Super League 2026" 
          value={data.eventName}
          onChange={(e) => updateData({ eventName: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label>Event Banner</label>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            className={`btn ${data.bannerAction === 'upload' ? 'btn-primary' : 'btn-secondary'}`} 
            style={{ flex: 1 }}
            onClick={() => updateData({ bannerAction: 'upload' })}
          >
            Upload Image
          </button>
          <button 
            className={`btn ${data.bannerAction === 'ai' ? 'btn-primary' : 'btn-secondary'}`} 
            style={{ flex: 1 }}
            onClick={() => updateData({ bannerAction: 'ai' })}
          >
            Create with AI ✨
          </button>
        </div>
        {data.bannerAction === 'upload' && (
          <div style={{ padding: '2rem', border: '2px dashed var(--border-light)', borderRadius: '12px', textAlign: 'center', marginTop: '1rem', color: 'var(--text-muted)' }}>
            Choose a file or drag it here
          </div>
        )}
        {data.bannerAction === 'ai' && (
          <div style={{ padding: '2rem', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid var(--primary)', borderRadius: '12px', textAlign: 'center', marginTop: '1rem' }}>
            <p>Describe your tournament and AI will generate a stunning banner.</p>
            <input type="text" placeholder="A futuristic cricket stadium at night..." style={{ marginTop: '1rem' }} />
          </div>
        )}
      </div>

      <div className="form-group">
        <label>Event WhatsApp Group Link (Optional)</label>
        <p style={{ fontSize: '0.8rem', marginTop: '-0.3rem', marginBottom: '0.5rem' }}>This link will be shared dynamically only with registered players.</p>
        <input 
          type="text" 
          placeholder="https://chat.whatsapp.com/..." 
          value={data.whatsappLink}
          onChange={(e) => updateData({ whatsappLink: e.target.value })}
        />
      </div>

      <div className="form-group" style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h4 style={{ margin: 0, marginBottom: '0.3rem' }}>Corporate Tournament?</h4>
            <p style={{ margin: 0, fontSize: '0.85rem' }}>Toggle on if this is exclusively for corporate teams.</p>
          </div>
          <div className="toggle-container" onClick={() => updateData({ isCorporate: !data.isCorporate })}>
            <div className={`toggle-switch ${data.isCorporate ? 'active' : ''}`}>
              <div className="toggle-slider"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Step2BasicInfo;
