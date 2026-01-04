import React from 'react';
import './LearnModal.css';

const WORD_DEFINITIONS = {
  SUSPECT: {
    icon: "🕵️",
    definition: "A person believed to be guilty of a crime or wrongdoing but not yet proven so. In criminal investigations, suspects are individuals who have come under scrutiny based on evidence or circumstantial factors.",
    example: "The detective questioned the suspect for hours about their whereabouts on the night of the robbery."
  },
  FORENSIC: {
    icon: "🔬",
    definition: "Relating to scientific methods and techniques used in connection with the detection of crime. Forensic science includes areas like DNA analysis, fingerprint examination, and ballistics.",
    example: "Forensic evidence found at the crime scene linked the perpetrator to three other unsolved cases."
  },
  UNDERCOVER: {
    icon: "🥸",
    definition: "An operation or agent working secretly within a community or organization to investigate and gather evidence. Undercover work involves assuming a false identity to gain trust.",
    example: "The undercover officer spent six months infiltrating the criminal organization before making any arrests."
  },
  INTERROGATION: {
    icon: "💬",
    definition: "The formal and systematic questioning of someone, especially in a legal or official context. Police interrogations aim to extract confessions or gather information about crimes.",
    example: "During the interrogation, the witness finally revealed crucial details about the incident."
  },
  SURVEILLANCE: {
    icon: "📹",
    definition: "Close observation of a person, place, or group, especially by the police or military, to gather information. Modern surveillance uses cameras, drones, and electronic monitoring.",
    example: "The surveillance team monitored the building for weeks before the raid was executed."
  }
};

const LearnModal = ({ onClose }) => {
  return (
    <div className="ua-learn-modal-overlay" onClick={onClose}>
      <div className="ua-learn-modal" onClick={e => e.stopPropagation()}>
        <div className="ua-learn-header">
          <h2 className="ua-learn-title">📚 Detective Vocabulary</h2>
          <p className="ua-learn-subtitle">Learn about the words you discovered</p>
        </div>
        
        <div className="ua-learn-content">
          {Object.entries(WORD_DEFINITIONS).map(([word, data]) => (
            <div key={word} className="ua-learn-word-section">
              <div className="ua-learn-word-header">
                <span className="ua-learn-word-icon">{data.icon}</span>
                <h3 className="ua-learn-word-title">{word}</h3>
              </div>
              <p className="ua-learn-word-definition">{data.definition}</p>
              <p className="ua-learn-word-example">"{data.example}"</p>
            </div>
          ))}
        </div>
        
        <div className="ua-learn-footer">
          <button className="ua-learn-close-btn" onClick={onClose}>
            Got it! ✓
          </button>
        </div>
      </div>
    </div>
  );
};

export default LearnModal;
