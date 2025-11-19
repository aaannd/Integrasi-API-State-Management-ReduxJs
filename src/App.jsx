// src/App.jsx
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useMissions } from "./hooks/useMissions";
import {
  addMission,
  updateMission,
  deleteMission,
} from "./features/missionsSlice";
import {
  addMissionApi,
  updateMissionApi,
  deleteMissionApi,
} from "./services/api";

function App() {
  const dispatch = useDispatch();
  const missions = useMissions();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    setIsSubmitting(true);
    try {
      if (editingId) {
        const updated = await updateMissionApi(editingId, {
          title,
          body,
        });
        dispatch(updateMission(updated));
      } else {
        const created = await addMissionApi({
          title,
          body,
        });
        dispatch(addMission(created));
      }

      setTitle("");
      setBody("");
      setEditingId(null);
    } catch (error) {
      console.error("Gagal menyimpan mission:", error);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleEditClick(mission) {
    setEditingId(mission.id);
    setTitle(mission.title);
    setBody(mission.body);
  }

  async function handleDeleteClick(id) {
    const yakin = window.confirm("Yakin hapus mission ini?");
    if (!yakin) return;

    try {
      await deleteMissionApi(id);
      dispatch(deleteMission(id));
    } catch (error) {
      console.error("Gagal menghapus mission:", error);
    }
  }

  return (
    <div className="space-app">
      <header className="space-header">
        <h1>🚀 Andaru - Missions Control</h1>
        <p>
          Intergrasi API dan State Management <br />
          <strong>- React</strong>, <strong>Redux</strong>, dan{" "}
          <strong>API -</strong>
          <br />
        </p>
      </header>

      <main className="space-main">
        <section className="space-panel">
          <h2>{editingId ? "Edit Mission" : "Add New Mission"}</h2>
          <form className="space-form" onSubmit={handleSubmit}>
            <input
              className="space-input"
              type="text"
              placeholder="Judul misi, contoh: Menjelajah Nebula Orion"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              className="space-textarea"
              placeholder="Deskripsi misi, tujuan eksplorasi, crew, dll..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={3}
            />
            <button
              className="space-button"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Processing..."
                : editingId
                ? "Update Mission"
                : "Launch Mission 🚀"}
            </button>

            {editingId && (
              <button
                type="button"
                className="space-button space-button-secondary"
                onClick={() => {
                  setEditingId(null);
                  setTitle("");
                  setBody("");
                }}
              >
                Batal Edit
              </button>
            )}
          </form>
        </section>

        <section className="space-panel">
          <div className="space-panel-header">
            <h2>Mission List</h2>
            <span className="mission-badge">
              {missions ? missions.length : 0} active mission
            </span>
          </div>

          <div className="missions-grid">
            {(!missions || missions.length === 0) && (
              <p className="space-empty">
                Belum ada mission, tambahkan misi pertamamu di galaksi ini ✨
              </p>
            )}

            {missions &&
              missions.map((mission) => (
                <article key={mission.id} className="mission-card">
                  <div className="mission-card-header">
                    <h3 className="mission-title">{mission.title}</h3>
                    <span className="mission-tag">Sector #{mission.id}</span>
                  </div>
                  <p className="mission-body">{mission.body}</p>
                  <div className="mission-actions">
                    <button
                      className="space-button small"
                      type="button"
                      onClick={() => handleEditClick(mission)}
                    >
                      Edit
                    </button>
                    <button
                      className="space-button small danger"
                      type="button"
                      onClick={() => handleDeleteClick(mission.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
          </div>
        </section>
      </main>

      <footer className="space-footer">
        <span>
          🛰️ All Rights Reserved © 2025 Portfolio Design by: Andaru Nugrahanto
        </span>
      </footer>
    </div>
  );
}

export default App;
