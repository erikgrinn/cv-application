//   const handleChange = (index, field, value) => {
//     const updated = educations.map((edu, idx) =>
//       idx === index ? { ...edu, [field]: value } : edu
//     )
//     setEducations(updated)
//   }

import { useState } from "react";
import "../styles/form.module.css";

export default function Education({ educations, setEducations, isLocked, setIsLocked }) {
  const [buttonText, setButtonText] = useState("Lock");

  // Update a specific field for a specific education entry
  function handleInputChange(event, idx) {
    const { name, value } = event.target;
    const newEducations = [...educations];
    newEducations[idx][name] = value;
    setEducations(newEducations);
  }

  // Add a new empty education entry
  function handleAddField() {
    setEducations([...educations, { eduUniversity: "", eduLocation: "", eduMajor: "", eduDate: "" }]);
  }

  // Add a new empty education entry
  function handleRemoveField() {
    if (educations.length === 1 && buttonText === "Edit") {
      setButtonText("Lock")
      setIsLocked({...isLocked, lockedEdu: false }) 
    } 
    // else if (educations.length === 1 && isLocked.lockedEdu === true) {
    //   setIsLocked({...isLocked, lockedEdu: false })
    // }
    
    setEducations(educations.slice(0, -1)); // slice makes a new array
    // setEducations([...educations].slice(0, -1));
  }

  function handleClick() {
    isLocked.lockedEdu ? setIsLocked({ ...isLocked, lockedEdu: false }) : setIsLocked({ ...isLocked, lockedEdu: true });
    buttonText == "Lock" ? setButtonText("Edit") : setButtonText("Lock");
  }

  return (
    <>
      <form>
        <fieldset style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <legend>Education</legend>
          {educations.map((edu, idx) => (
            <div key={idx}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <input
                  type="text"
                  name="eduUniversity"
                  value={edu.eduUniversity}
                  placeholder="College/University"
                  onChange={(e) => handleInputChange(e, idx)}
                  required
                  disabled={isLocked.lockedEdu}
                />
                <input
                  type="text"
                  name="eduLocation"
                  value={edu.eduLocation}
                  placeholder="Location"
                  onChange={(e) => handleInputChange(e, idx)}
                  required
                  disabled={isLocked.lockedEdu}
                />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <input
                  type="text"
                  name="eduMajor"
                  value={edu.eduMajor}
                  placeholder="Degree"
                  onChange={(e) => handleInputChange(e, idx)}
                  required
                  disabled={isLocked.lockedEdu}
                />
                <input
                  type="date"
                  name="eduDate"
                  value={edu.eduDate}
                  onChange={(e) => handleInputChange(e, idx)}
                  required
                  disabled={isLocked.lockedEdu}
                />
              </div>
            </div>
          ))}
          <div style={{ display: "flex", gap: 4 }}>
            <button style={{ flex: 1 }} type="button" onClick={handleAddField}>
              Add
            </button>
            <button style={{ flex: 1 }} type="button" onClick={handleRemoveField} disabled={educations.length === 0}>
              Remove
            </button>
            <button style={{ flex: 1 }} type="button" onClick={handleClick} disabled={educations.length === 0}>
              {buttonText}
            </button>
          </div>
        </fieldset>
      </form>
    </>
  );
}
// Yes, the syntax [...array, newItem]—using a comma to add a new item at the end—only works with the spread operator (or similar array literals).
// [...array, newItem] — adds newItem to the end.
// [newItem, ...array] — adds newItem to the beginning.
// [...array1, ...array2] — combines two arrays.
// No, it is not possible to use spread syntax without brackets ([ ] for arrays) or curly braces ({ } for objects).
