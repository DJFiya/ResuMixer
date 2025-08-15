import React from "react";
import { Droppable, Draggable } from "react-beautiful-dnd";

export default function Section({ sectionId, activeItems, inactiveItems }) {
  return (
    <div style={{ marginBottom: 30 }}>
      <h2 style={{ textTransform: "capitalize" }}>{sectionId}</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        {/* Inactive List */}
        <Droppable droppableId={`${sectionId}-inactive`}>
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              style={{ flex: 1, border: "1px solid #999", padding: 10, borderRadius: 8, minHeight: 100 }}
            >
              <h4>Inactive</h4>
              {inactiveItems.map((item, index) => (
                <Draggable key={item.id} draggableId={`${sectionId}-inactive-${item.id}`} index={index}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      style={{
                        padding: "8px",
                        marginBottom: "5px",
                        background: "#f5f5f5",
                        borderRadius: 6,
                        border: "1px solid #ddd",
                        ...provided.draggableProps.style
                      }}
                    >
                      <strong>{item.title}</strong>
                      {item.url && <a href={item.url} target="_blank" rel="noreferrer"> [Link]</a>}
                      {item.description && <p style={{ margin: "6px 0 0" }}>{item.description}</p>}
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>

        {/* Active List */}
        <Droppable droppableId={`${sectionId}-active`}>
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              style={{ flex: 1, border: "1px solid #2e7d32", padding: 10, borderRadius: 8, minHeight: 100 }}
            >
              <h4>Active</h4>
              {activeItems.map((item, index) => (
                <Draggable key={item.id} draggableId={`${sectionId}-active-${item.id}`} index={index}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      style={{
                        padding: "8px",
                        marginBottom: "5px",
                        background: "#e8f5e9",
                        borderRadius: 6,
                        border: "1px solid #c8e6c9",
                        ...provided.draggableProps.style
                      }}
                    >
                      <strong>{item.title}</strong>
                      {item.url && <a href={item.url} target="_blank" rel="noreferrer"> [Link]</a>}
                      {item.description && <p style={{ margin: "6px 0 0" }}>{item.description}</p>}
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>
    </div>
  );
}