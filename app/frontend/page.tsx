'use client'

import { useState } from 'react'
import Sidebar from '../../components/sidebar/sidebar'
import { supabase } from '../../util/supabase'
import './styles.css'

export default function DailyTracker() {
    const [formValues, setFormValues] = useState({
        // Inner Stack
        wokeUpTime: '',
        roundsChanted: 0,
        meditationMinutes: 0,

        // Academic Stack
        readingMinutes: 0,
        studyMinutes: 0,
        subjectsStudied: '',
        assignmentsCompleted: 0,

        // Building Stack
        didWork: false,
        softwareUsed: '',
        projectTime: 0,
        achievements: '',

        // Universal
        journal: '',
        screenTime: [{ app: '', minutes: 0 }]
    });

    const [isSidebarOpen, setSidebarOpen] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const finalValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

        setFormValues(prevValues => ({
            ...prevValues,
            [name]: finalValue
        }));
    };

    const handleScreenTimeChange = (index: number, field: 'app' | 'minutes', value: string | number) => {
        const updatedScreenTime = [...formValues.screenTime];
        updatedScreenTime[index] = {
            ...updatedScreenTime[index],
            [field]: value
        };
        setFormValues(prev => ({ ...prev, screenTime: updatedScreenTime }));
    };

    const addScreenTimeEntry = () => {
        setFormValues(prev => ({
            ...prev,
            screenTime: [...prev.screenTime, { app: '', minutes: 0 }]
        }));
    };

    const removeScreenTimeEntry = (index: number) => {
        setFormValues(prev => ({
            ...prev,
            screenTime: prev.screenTime.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const entry = {
            ...formValues,
            date: new Date().toISOString().split('T')[0] // Use YYYY-MM-DD for easier querying
        };

        // 1. Save to localStorage (Offline support)
        const existingEntries = JSON.parse(localStorage.getItem('dailyEntries') || '[]');
        existingEntries.push({ ...entry, timestamp: new Date().toISOString() });
        localStorage.setItem('dailyEntries', JSON.stringify(existingEntries));

        // 2. Push to Supabase
        try {
            const { data, error } = await supabase
                .from('daily_entries')
                .upsert([
                    {
                        date: entry.date,
                        data: entry,
                        updated_at: new Date().toISOString()
                    }
                ], { onConflict: 'date' });

            if (error) throw error;

            console.log('Saved to Supabase:', data);
            alert('Daily entry synced to cloud!');
        } catch (error) {
            console.error('Error saving to Supabase:', error);
            alert('Saved locally! Cloud sync failed.');
        }

        console.log('Saved entry:', entry);
    };

    return (
        <>
            <button className="menu-button" onClick={() => setSidebarOpen(true)}>
                ☰
            </button>

            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="tracker-container">
                <h1>Daily Tracker</h1>

                <form onSubmit={handleSubmit} className="tracker-form">
                    <div className="stacks-grid">
                        {/* INNER STACK */}
                        <div className="stack-card inner-stack">
                            <h2>🧘‍♂️ Inner Stack</h2>
                            <p className="stack-description">Personal & Spiritual Growth</p>

                            <div className="form-group">
                                <label htmlFor="wokeUpTime">Woke Up At</label>
                                <input
                                    type="time"
                                    id="wokeUpTime"
                                    name="wokeUpTime"
                                    value={formValues.wokeUpTime}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="roundsChanted">Rounds Chanted</label>
                                <input
                                    type="number"
                                    id="roundsChanted"
                                    name="roundsChanted"
                                    value={formValues.roundsChanted}
                                    onChange={handleChange}
                                    min="0"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="meditationMinutes">Meditation (minutes)</label>
                                <input
                                    type="number"
                                    id="meditationMinutes"
                                    name="meditationMinutes"
                                    value={formValues.meditationMinutes}
                                    onChange={handleChange}
                                    min="0"
                                />
                            </div>
                        </div>

                        {/* ACADEMIC STACK */}
                        <div className="stack-card academic-stack">
                            <h2>📚 Academic Stack</h2>
                            <p className="stack-description">Learning & Education</p>

                            <div className="form-group">
                                <label htmlFor="readingMinutes">Reading (minutes)</label>
                                <input
                                    type="number"
                                    id="readingMinutes"
                                    name="readingMinutes"
                                    value={formValues.readingMinutes}
                                    onChange={handleChange}
                                    min="0"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="studyMinutes">Study Time (minutes)</label>
                                <input
                                    type="number"
                                    id="studyMinutes"
                                    name="studyMinutes"
                                    value={formValues.studyMinutes}
                                    onChange={handleChange}
                                    min="0"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="subjectsStudied">Subjects Studied</label>
                                <input
                                    type="text"
                                    id="subjectsStudied"
                                    name="subjectsStudied"
                                    value={formValues.subjectsStudied}
                                    onChange={handleChange}
                                    placeholder="Math, Physics, etc."
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="assignmentsCompleted">Assignments Completed</label>
                                <input
                                    type="number"
                                    id="assignmentsCompleted"
                                    name="assignmentsCompleted"
                                    value={formValues.assignmentsCompleted}
                                    onChange={handleChange}
                                    min="0"
                                />
                            </div>
                        </div>

                        {/* BUILDING STACK */}
                        <div className="stack-card building-stack">
                            <h2>🔨 Building Stack</h2>
                            <p className="stack-description">Projects & Creation</p>

                            <div className="form-group checkbox-group">
                                <label htmlFor="didWork">
                                    <input
                                        type="checkbox"
                                        id="didWork"
                                        name="didWork"
                                        checked={formValues.didWork}
                                        onChange={handleChange}
                                    />
                                    Did you work on a project today?
                                </label>
                            </div>

                            {formValues.didWork && (
                                <>
                                    <div className="form-group">
                                        <label htmlFor="softwareUsed">Software/Tools Used</label>
                                        <input
                                            type="text"
                                            id="softwareUsed"
                                            name="softwareUsed"
                                            value={formValues.softwareUsed}
                                            onChange={handleChange}
                                            placeholder="VS Code, Figma, etc."
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="projectTime">Project Time (minutes)</label>
                                        <input
                                            type="number"
                                            id="projectTime"
                                            name="projectTime"
                                            value={formValues.projectTime}
                                            onChange={handleChange}
                                            min="0"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="achievements">Achievements/Progress</label>
                                        <textarea
                                            id="achievements"
                                            name="achievements"
                                            value={formValues.achievements}
                                            onChange={handleChange}
                                            rows={3}
                                            placeholder="What did you build or accomplish?"
                                        />
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* SCREEN TIME SECTION */}
                    <div className="full-width-section screen-time-section">
                        <h2>📱 Screen Time Tracking</h2>
                        {formValues.screenTime.map((entry, index) => (
                            <div key={index} className="screen-time-entry">
                                <input
                                    type="text"
                                    placeholder="App name"
                                    value={entry.app}
                                    onChange={(e) => handleScreenTimeChange(index, 'app', e.target.value)}
                                />
                                <input
                                    type="number"
                                    placeholder="Minutes"
                                    value={entry.minutes}
                                    onChange={(e) => handleScreenTimeChange(index, 'minutes', parseInt(e.target.value) || 0)}
                                    min="0"
                                />
                                {formValues.screenTime.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeScreenTimeEntry(index)}
                                        className="remove-btn"
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>
                        ))}
                        <button type="button" onClick={addScreenTimeEntry} className="add-btn">
                            + Add App
                        </button>
                    </div>

                    {/* JOURNAL SECTION */}
                    <div className="full-width-section journal-section">
                        <h2>📝 Daily Journal</h2>
                        <textarea
                            id="journal"
                            name="journal"
                            value={formValues.journal}
                            onChange={handleChange}
                            rows={6}
                            placeholder="How was your day? Write your thoughts, reflections, and learnings..."
                        />
                    </div>

                    <button type="submit" className="submit-btn">
                        Save Daily Entry
                    </button>
                </form>
            </div>
        </>
    )
}
