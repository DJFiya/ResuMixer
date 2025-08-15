import React, { useEffect, useState } from "react";
import axios from "axios";
import { DragDropContext } from "react-beautiful-dnd";
import { saveAs } from "file-saver";
import Section from "./components/Section.jsx";
import AddItemForm from "./components/AddItemForm.jsx";

export default function App() {
  const sections = ["projects", "experiences", "education", "skills"];
  const [data, setData] = useState({});

  useEffect(() => {
    sections.forEach(sec => {
      axios.get(`/api/${sec}/`).then(res => {
        setData(prev => ({
          ...prev,
          [sec]: { active: [], inactive: res.data }
        }));
      });
    });
  }, []);

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const [sourceSection, sourceList] = result.source.droppableId.split("-");
    const [destSection, destList] = result.destination.droppableId.split("-");

    // Prevent cross-section moves
    if (sourceSection !== destSection) return;

    const items = Array.from(data[sourceSection][sourceList]);
    const [moved] = items.splice(result.source.index, 1);

    const destItems =
      sourceList === destList ? items : Array.from(data[destSection][destList]);

    destItems.splice(result.destination.index, 0, moved);

    setData(prev => {
      const updated = { ...prev };
      if (sourceList === destList) {
        updated[sourceSection][sourceList] = destItems;
      } else {
        updated[sourceSection][sourceList] = items;
        updated[destSection][destList] = destItems;
      }
      return updated;
    });
  };

  const exportJSON = () => {
    const exportData = {};
    sections.forEach(sec => {
      exportData[sec] = data[sec]?.active || [];
    });
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    saveAs(blob, "resume_data.json");
  };

  const addItem = (section, item) => {
    axios.post(`/api/${section}/`, item).then(res => {
      setData(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          inactive: [...(prev[section]?.inactive || []), res.data]
        }
      }));
    });
  };

  return (
    <div style={{ padding: 20, maxWidth: 1200, margin: "0 auto" }}>
      <h1>Resume Builder</h1>
      <p>Drag from Inactive → Active to include in resume. Reorder within Active. Refresh resets to all inactive.</p>

      {sections.map(sec => (
        <AddItemForm key={sec} section={sec} onAdd={addItem} />
      ))}

      <DragDropContext onDragEnd={onDragEnd}>
        {sections.map(sec => (
          <Section
            key={sec}
            sectionId={sec}
            activeItems={data[sec]?.active || []}
            inactiveItems={data[sec]?.inactive || []}
          />
        ))}
      </DragDropContext>

      <button onClick={exportJSON} style={{ marginTop: 20 }}>Export JSON</button>
    </div>
  );
}