import { useState } from "react";
import "../styles/form.module.css";

export default function Experience() {
  // Start with one education entry
  const [experiences, setExperiences] = useState([]);

  // Update a specific field for a specific education entry
  function handleInputChange(event, idx) {
    const { name, value } = event.target;
    const newExperiences = [...experiences];
    newExperiences[idx][name] = value;
    setExperiences(newExperiences);
  }

  // Add a new empty education entry
  function handleAddField() {
    setExperiences([
      ...experiences,
      { expCompany: "", expLocation: "", expTitle: "", expDate1: "", expDate2: "", expDesc1: "" },
    ]);
  }

  // Add a new empty education entry
  function handleRemoveField() {
    setExperiences(experiences.slice(0, -1)); // slice makes a new array
    // setExperiences([...experiences].slice(0, -1));
  }

  return (
    <>
      <form>
        <fieldset style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <legend>Experience</legend>
          {experiences.map((exp, idx) => (
            <div key={idx}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <input
                  type="text"
                  name="expCompany"
                  value={exp.expCompany}
                  placeholder="Company"
                  onChange={(e) => handleInputChange(e, idx)}
                  required
                />
                <input
                  type="text"
                  name="expLocation"
                  value={exp.expLocation}
                  placeholder="Location"
                  onChange={(e) => handleInputChange(e, idx)}
                  required
                />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <input
                  type="text"
                  name="expTitle"
                  value={exp.expTitle}
                  placeholder="Title"
                  onChange={(e) => handleInputChange(e, idx)}
                  required
                />
                <div>
                  <input
                    type="date"
                    name="expDate1"
                    value={exp.expDate1}
                    onChange={(e) => handleInputChange(e, idx)}
                    required
                  />
                  <span>-</span>
                  <input
                    type="date"
                    name="expDate2"
                    value={exp.expDate2}
                    onChange={(e) => handleInputChange(e, idx)}
                    required
                  />
                </div>
              </div>
            </div>
          ))}
          <div style={{ display: "flex", gap: 4 }}>
            <button style={{ flex: 1 }} type="button" onClick={handleAddField}>
              Add
            </button>
            <button style={{ flex: 1 }} type="button" onClick={handleRemoveField}>
              Remove
            </button>
          </div>
        </fieldset>
      </form>
    </>
  );
}
