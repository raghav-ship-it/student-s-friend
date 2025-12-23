'use client'

import { useState, useEffect } from 'react'
import Sidebar from '../../../components/sidebar/sidebar'
import { supabase } from '../../../util/supabase'
import '../styles.css'
import "../../../styles/iconnavbar.css";
import IconNavbar from "../../../components/IconNavbar/iconnavbar";

export default function BuilderStack() {
    const [formValues, setFormValues] = useState({
        didWork: false,
        softwareUsed: '',
        projectTime: 0,
        achievements: ''
    });
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    // Load existing data for today if it exists
    useEffect(() => {
        const loadTodayData = async () => {
            const today = new Date().toISOString().split('T')[0];
            const { data, error } = await supabase
                .from('daily_entries')
                .select('data')
                .eq('date', today)
                .single();

            if (data && data.data) {
                // If building stack data exists within the day's record
                const buildingData = {
                    didWork: data.data.didWork || false,
                    softwareUsed: data.data.softwareUsed || '',
                    projectTime: data.data.projectTime || 0,
                    achievements: data.data.achievements || ''
                };
                setFormValues(buildingData);
            }
        };
        loadTodayData();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const finalValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

        setFormValues(prevValues => ({
            ...prevValues,
            [name]: finalValue
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const today = new Date().toISOString().split('T')[0];

        try {
            // Get existing entry for today to merge
            const { data: existingEntry } = await supabase
                .from('daily_entries')
                .select('data')
                .eq('date', today)
                .single();

            const updatedData = {
                ...(existingEntry?.data || {}),
                ...formValues,
                date: today
            };

            const { error } = await supabase
                .from('daily_entries')
                .upsert([
                    {
                        date: today,
                        data: updatedData,
                        updated_at: new Date().toISOString()
                    }
                ], { onConflict: 'date' });

            if (error) throw error;
            alert('Building stack synced to cloud!');
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to sync. Check console.');
        }
    };

    return (
        <>
            <button className="menu-button" onClick={() => setSidebarOpen(true)}>☰</button>
            <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
            <IconNavbar />

            <div className="tracker-container">
                <h1>🔨 Building Stack</h1>
                <form onSubmit={handleSubmit} className="tracker-form">
                    <div className="stack-card building-stack" style={{ margin: '0 auto', maxWidth: '600px' }}>
                        <h2>Projects & Creation</h2>
                        <p className="stack-description">Focus on what you are building today.</p>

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
                                        rows={5}
                                        placeholder="What did you build or accomplish today?"
                                    />
                                </div>
                            </>
                        )}
                    </div>

                    <button type="submit" className="submit-btn" style={{ marginTop: '2rem' }}>
                        Save Building Progress
                    </button>
                </form>
            </div>
        </>
    );
}
