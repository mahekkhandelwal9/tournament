import React, { useState } from 'react';
import Step1Sport from './Step1Sport';
import Step2BasicInfo from './Step2BasicInfo';
import Step3Config from './Step3Config';
import Step4Review from './Step4Review';
import { saveTournament } from '../../utils/storage';

function Wizard({ onCancel, onComplete }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [eventData, setEventData] = useState({
    sport: '',
    eventName: '',
    bannerAction: '', // 'upload' or 'ai'
    whatsappLink: '',
    isCorporate: false,
    
    // Cricket specific
    ballType: '',
    cricketFieldType: '',
    cricketTotalOvers: '',
    
    // Football specific
    footballFieldType: '',
    
    // Shared Config
    startDate: '',
    endDate: '',
    numberOfTeams: '',
    playersPerTeam: '',
    
    // Final
    tournamentFee: '',
  });

  const updateData = (newData) => {
    setEventData(prev => ({ ...prev, ...newData }));
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const handleComplete = () => {
    // Save to Mock DB
    const saved = saveTournament(eventData);
    setEventData(prev => ({ ...prev, id: saved.id }));
    setCurrentStep(5);
  };

  // Progress Bar
  const renderProgress = () => {
    if (currentStep === 5) return null;
    return (
      <div className="wizard-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
          <span>Step {currentStep} of 4</span>
          <span>{currentStep === 1 ? 'Sport' : currentStep === 2 ? 'Basic Info' : currentStep === 3 ? 'Configuration' : 'Review'}</span>
        </div>
        <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
          <div style={{ width: `${(currentStep / 4) * 100}%`, height: '100%', background: 'var(--primary)', transition: 'width 0.3s ease' }}></div>
        </div>
      </div>
    );
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      {renderProgress()}

      <div style={{ flex: 1 }}>
        {currentStep === 1 && <Step1Sport data={eventData} updateData={updateData} />}
        {currentStep === 2 && <Step2BasicInfo data={eventData} updateData={updateData} />}
        {currentStep === 3 && <Step3Config data={eventData} updateData={updateData} />}
        {currentStep === 4 && <Step4Review data={eventData} updateData={updateData} />}
        
        {currentStep === 5 && (
          <div className="animate-fade-in" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
            <h2 style={{ color: 'var(--success)' }}>Tournament Created!</h2>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>Your tournament has been successfully created.</p>
            <div className="summary-card" style={{ display: 'inline-block', textAlign: 'left', minWidth: '300px' }}>
              <div className="summary-row">
                <span className="summary-label">Tournament ID</span>
                <span className="summary-value" style={{ color: 'var(--primary)' }}>{eventData.id || 'Pending'}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Master Link</span>
                <span className="summary-value">/master-register/{eventData.id}</span>
              </div>
            </div>
            <div style={{ marginTop: '2rem' }}>
              <button className="btn btn-primary" onClick={onComplete}>Back to Dashboard</button>
            </div>
          </div>
        )}
      </div>

      {currentStep < 5 && (
        <div className="wizard-footer">
          <button className="btn btn-secondary" onClick={currentStep === 1 ? onCancel : prevStep}>
            {currentStep === 1 ? 'Cancel' : 'Back'}
          </button>
          
          {currentStep < 4 ? (
            <button className="btn btn-primary" onClick={nextStep} disabled={currentStep === 1 && !eventData.sport}>
              Next Step &rarr;
            </button>
          ) : (
            <button className="btn btn-primary" onClick={handleComplete} style={{ background: 'var(--success)', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)' }}>
              Create Tournament
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default Wizard;
