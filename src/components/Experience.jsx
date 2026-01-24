import { useState } from "react";
import "../styles/form.module.css";

export default function Experience({ experiences, setExperiences, isLocked, setIsLocked }) {
  const [buttonText, setButtonText] = useState("Lock");

  // Update a specific field for a specific education entry
  function handleInputChange(event, idx) {
    const { name, value } = event.target;
    const newExperiences = [...experiences];
    newExperiences[idx][name] = value;
    setExperiences(newExperiences);
  }

  // Add a new empty experience entry
  function handleAddField() {
    setExperiences([
      ...experiences,
      { expCompany: "", expLocation: "", expTitle: "", expDate1: "", expDate2: "", expDesc1: "" },
    ]);
  }

  // Add a new empty experience entry
  function handleRemoveField() {
    if (experiences.length === 1 && buttonText === "Edit") {
      setButtonText("Lock");
      setIsLocked({ ...isLocked, lockedExp: false });
    }
    // else if (experiences.length === 1 && isLocked.lockedExp === true) {
    //   setIsLocked({ ...isLocked, lockedExp: false });
    // }

    setExperiences(experiences.slice(0, -1)); // slice makes a new array
    // setExperiences([...experiences].slice(0, -1));
  }

  function handleClick() {
    isLocked.lockedExp ? setIsLocked({ ...isLocked, lockedExp: false }) : setIsLocked({ ...isLocked, lockedExp: true });
    buttonText == "Lock" ? setButtonText("Edit") : setButtonText("Lock");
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
                  disabled={isLocked.lockedExp}
                />
                <input
                  type="text"
                  name="expLocation"
                  value={exp.expLocation}
                  placeholder="Location"
                  onChange={(e) => handleInputChange(e, idx)}
                  required
                  disabled={isLocked.lockedExp}
                />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                {/* align items because of nested date div, otherwise title would be taller
                default is alignItems "stretch" */}
                <input
                  type="text"
                  name="expTitle"
                  value={exp.expTitle}
                  placeholder="Title"
                  onChange={(e) => handleInputChange(e, idx)}
                  required
                  disabled={isLocked.lockedExp}
                />
                <div>
                  <input
                    type="date"
                    name="expDate1"
                    value={exp.expDate1}
                    onChange={(e) => handleInputChange(e, idx)}
                    required
                    disabled={isLocked.lockedExp}
                  />
                  <span>-</span>
                  <input
                    type="date"
                    name="expDate2"
                    value={exp.expDate2}
                    onChange={(e) => handleInputChange(e, idx)}
                    required
                    disabled={isLocked.lockedExp}
                  />
                </div>
              </div>
              {/* cols is manual and looks exact, but if perfect fit needed then use width */}
              <textarea
                rows="10"
                cols="67"
                name="expDesc1"
                value={exp.expDesc1}
                onChange={(e) => handleInputChange(e, idx)}
                required
                disabled={isLocked.lockedExp}
                style={{ resize: "none" }}
              />
            </div>
          ))}
          <div style={{ display: "flex", gap: 4 }}>
            <button style={{ flex: 1 }} type="button" onClick={handleAddField}>
              Add
            </button>
            <button style={{ flex: 1 }} type="button" onClick={handleRemoveField} disabled={experiences.length === 0}>
              Remove
            </button>
            <button style={{ flex: 1 }} type="button" onClick={handleClick} disabled={experiences.length === 0}>
              {buttonText}
            </button>
          </div>
        </fieldset>
      </form>
    </>
  );
}
