import { useState } from "react";


export default function Settings() {
  const [name, setName] = useState("Sanjay Singh"),
    [email, setEmail] = useState("sanjay892000@gmail.com"),
    [saved, setSaved] = useState(false);

  return (
    <div className="page settings-page">
      <span className="eyebrow">PREFERENCES</span>
      <h1>Settings</h1>
      <p className="page-subtitle">
        Manage your workspace profile and preferences.
      </p>
      <section className="settings-card">
        <h2>Profile information</h2>
        <p>Update the details associated with your TaskFlow profile.</p>
        <label>
          Display name
          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setSaved(false);
            }}
          />
        </label>
        <label>
          Email address
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setSaved(false);
            }}
          />
        </label>
        <button className="btn primary" onClick={() => setSaved(true)}>
          Save changes
        </button>
        {saved && (
          <span className="saved-note">
            Your preferences are saved for this session.
          </span>
        )}
      </section>
      <section className="settings-card">
        <h2>Data & privacy</h2>
        <p>
          Your boards and tasks are stored locally in this browser using
          LocalStorage. No application backend is required.
        </p>
        <div className="privacy-row">
          <span>Local data storage</span>
          <b className="status-enabled">Enabled</b>
        </div>
      </section>
    </div>
  );
}
