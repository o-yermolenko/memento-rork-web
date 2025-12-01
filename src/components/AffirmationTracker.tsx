import { useState } from 'react';
import { Sparkles, Plus, Trash2 } from 'lucide-react';
import { useAffirmations, type AffirmationEntry } from '../hooks/useLocalStorage';
import './AffirmationTracker.css';

export function AffirmationTracker() {
  const [newAffirmation, setNewAffirmation] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const { entries, isLoading, addEntry, deleteEntry } = useAffirmations();

  const handleAddAffirmation = async () => {
    if (!newAffirmation.trim()) {
      alert('Please enter an affirmation before saving.');
      return;
    }

    const success = await addEntry(newAffirmation.trim());
    if (success) {
      setNewAffirmation('');
      setIsAdding(false);
    } else {
      alert('Failed to save affirmation. Please try again.');
    }
  };

  const handleDeleteEntry = (id: string) => {
    if (window.confirm('Are you sure you want to delete this affirmation?')) {
      deleteEntry(id);
    }
  };

  return (
    <div className="affirmation-tracker-container">
      <div className="affirmation-tracker-header">
        <Sparkles size={24} />
        <h3 className="affirmation-tracker-title">My Affirmations</h3>
      </div>

      {!isAdding && (
        <button
          className="affirmation-tracker-add-btn"
          onClick={() => setIsAdding(true)}
        >
          <Plus size={20} />
          <span>Create Your Own Affirmation</span>
        </button>
      )}

      {isAdding && (
        <div className="affirmation-tracker-input-container">
          <textarea
            className="affirmation-tracker-input"
            value={newAffirmation}
            onChange={(e) => setNewAffirmation(e.target.value)}
            placeholder="Write your affirmation in present tense..."
            rows={3}
            autoFocus
          />
          <div className="affirmation-tracker-actions">
            <button
              className="affirmation-tracker-action-btn affirmation-tracker-cancel-btn"
              onClick={() => {
                setNewAffirmation('');
                setIsAdding(false);
              }}
            >
              Cancel
            </button>
            <button
              className="affirmation-tracker-action-btn affirmation-tracker-save-btn"
              onClick={handleAddAffirmation}
            >
              Save Affirmation
            </button>
          </div>
        </div>
      )}

      {!isLoading && entries.length > 0 && (
        <div className="affirmation-tracker-entries">
          <h4 className="affirmation-tracker-entries-title">
            Your Practice History ({entries.length} affirmation{entries.length !== 1 ? 's' : ''})
          </h4>
          <div className="affirmation-tracker-entries-list">
            {entries.map((entry) => (
              <EntryCard
                key={entry.id}
                entry={entry}
                onDelete={() => handleDeleteEntry(entry.id)}
              />
            ))}
          </div>
        </div>
      )}

      {!isLoading && entries.length === 0 && !isAdding && (
        <div className="affirmation-tracker-empty">
          <p>No affirmations yet. Create your first one above!</p>
        </div>
      )}
    </div>
  );
}

interface EntryCardProps {
  entry: AffirmationEntry;
  onDelete: () => void;
}

function EntryCard({ entry, onDelete }: EntryCardProps) {
  return (
    <div className="affirmation-entry-card">
      <div className="affirmation-entry-header">
        <Sparkles size={20} />
        <span className="affirmation-entry-date">{entry.date}</span>
      </div>
      <p className="affirmation-entry-text">{entry.affirmation}</p>
      <button className="affirmation-entry-delete-btn" onClick={onDelete}>
        <Trash2 size={18} />
      </button>
    </div>
  );
}

