import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useThoughtEntries, type ThoughtEntry } from '../hooks/useLocalStorage';
import './ThoughtEntryTable.css';

export function ThoughtEntryTable() {
  const { entries, addEntry, deleteEntry } = useThoughtEntries();
  const [modalVisible, setModalVisible] = useState(false);
  const [originalThought, setOriginalThought] = useState('');
  const [challengeEvidence, setChallengeEvidence] = useState('');
  const [reframedThought, setReframedThought] = useState('');

  const handleAddEntry = async () => {
    if (!originalThought.trim() || !challengeEvidence.trim() || !reframedThought.trim()) {
      alert('Please fill in all three fields.');
      return;
    }

    const success = await addEntry(originalThought, challengeEvidence, reframedThought);
    if (success) {
      setOriginalThought('');
      setChallengeEvidence('');
      setReframedThought('');
      setModalVisible(false);
    } else {
      alert('Failed to add entry. Please try again.');
    }
  };

  const handleDeleteEntry = (id: string) => {
    if (window.confirm('Are you sure you want to delete this thought entry?')) {
      deleteEntry(id);
    }
  };

  return (
    <div className="thought-entry-table-container">
      <div className="thought-entry-header">
        <h3 className="thought-entry-title">Your Thought Transformations</h3>
        <button className="thought-entry-add-btn" onClick={() => setModalVisible(true)}>
          <Plus size={20} />
          <span>Add Entry</span>
        </button>
      </div>

      {entries.length === 0 ? (
        <div className="thought-entry-empty">
          <p>No entries yet. Start by adding your first thought transformation!</p>
        </div>
      ) : (
        <div className="thought-entry-table-wrapper">
          <table className="thought-entry-table">
            <thead>
              <tr>
                <th>Original Thought</th>
                <th>Challenge Evidence</th>
                <th>Reframed Thought</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <EntryRow
                  key={entry.id}
                  entry={entry}
                  onDelete={() => handleDeleteEntry(entry.id)}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalVisible && (
        <div className="thought-entry-modal-overlay" onClick={() => setModalVisible(false)}>
          <div className="thought-entry-modal" onClick={(e) => e.stopPropagation()}>
            <div className="thought-entry-modal-header">
              <h2>Add Thought Entry</h2>
              <button
                className="thought-entry-modal-close"
                onClick={() => setModalVisible(false)}
              >
                ✕
              </button>
            </div>

            <div className="thought-entry-modal-content">
              <div className="thought-entry-field">
                <label>Original Thought</label>
                <p className="thought-entry-helper">
                  Write down the negative or unhelpful thought you're experiencing
                </p>
                <textarea
                  value={originalThought}
                  onChange={(e) => setOriginalThought(e.target.value)}
                  placeholder="e.g., I'm not good enough..."
                  rows={3}
                />
              </div>

              <div className="thought-entry-field">
                <label>Challenge Evidence</label>
                <p className="thought-entry-helper">
                  What evidence contradicts this thought? What would you tell a friend?
                </p>
                <textarea
                  value={challengeEvidence}
                  onChange={(e) => setChallengeEvidence(e.target.value)}
                  placeholder="e.g., I've succeeded at similar tasks before..."
                  rows={3}
                />
              </div>

              <div className="thought-entry-field">
                <label>Reframed Thought</label>
                <p className="thought-entry-helper">
                  Create a more balanced, constructive version of the original thought
                </p>
                <textarea
                  value={reframedThought}
                  onChange={(e) => setReframedThought(e.target.value)}
                  placeholder="e.g., I'm learning and improving every day..."
                  rows={3}
                />
              </div>

              <button className="thought-entry-save-btn" onClick={handleAddEntry}>
                Save Entry
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface EntryRowProps {
  entry: ThoughtEntry;
  onDelete: () => void;
}

function EntryRow({ entry, onDelete }: EntryRowProps) {
  return (
    <tr className="thought-entry-row">
      <td>{entry.originalThought}</td>
      <td>{entry.challengeEvidence}</td>
      <td className="thought-entry-reframed">{entry.reframedThought}</td>
      <td>
        <button className="thought-entry-delete-btn" onClick={onDelete}>
          <Trash2 size={18} />
        </button>
      </td>
    </tr>
  );
}

