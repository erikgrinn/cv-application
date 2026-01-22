// import { useState } from "react"
// import "../styles/form.module.css"

// export default function HeaderContact() {
//   const [eduUniversity, setCollegeUniversity] = useState("")
//   const [eduDate, setEduDate] = useState("")

//   return (
//     <>
//       <form action="#" method="post">
//         <fieldset style={{ display: "flex", justifyContent: "space-between" }}>
//           <legend>Education</legend>
//           <input
//             type="text"
//             id="eduUniversity"
//             value={eduUniversity}
//             placeholder="University of Mars"
//             onChange={(event) => setCollegeUniversity(event.target.value)}
//             required
//           />
//           <input
//             type="date"
//             id="eduDate"
//             value={eduDate}
//             placeholder="date"
//             onChange={(event) => setEduDate(event.target.value)}
//             required
//           />
//         </fieldset>
//       </form>
//     </>
//   )
// }

// import { useState } from "react"
// import "../styles/form.module.css"

// export default function Education() {
//   const [educations, setEducations] = useState([
//     { eduUniversity: "", eduDate: "" }
//   ])

//   const handleChange = (index, field, value) => {
//     const updated = educations.map((edu, idx) =>
//       idx === index ? { ...edu, [field]: value } : edu
//     )
//     setEducations(updated)
//   }

//   const handleAddField = () => {
//     setEducations([...educations, { eduUniversity: "", eduDate: "" }])
//   }

//   return (
//     <>
//       <form>
//         <fieldset style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
//           <legend>Education</legend>
//           {educations.map((edu, idx) => (
//             <div key={idx} style={{ display: "flex", gap: "1rem" }}>
//               <input
//                 type="text"
//                 value={edu.eduUniversity}
//                 placeholder="University of Mars"
//                 onChange={e => handleChange(idx, "eduUniversity", e.target.value)}
//                 required
//               />
//               <input
//                 type="date"
//                 value={edu.eduDate}
//                 placeholder="date"
//                 onChange={e => handleChange(idx, "eduDate", e.target.value)}
//                 required
//               />
//             </div>
//           ))}
//           <button type="button" onClick={handleAddField}>
//             Add Education
//           </button>
//         </fieldset>
//       </form>
//     </>
//   )
// }

import { useState } from "react";
import "../styles/form.module.css";

export default function Education() {
  // Start with one education entry
  const [educations, setEducations] = useState([]);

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
    setEducations(educations.slice(0, -1)); // slice makes a new array
    // setEducations([...educations].slice(0, -1));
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
                />
                <input
                  type="text"
                  name="eduLocation"
                  value={edu.eduLocation}
                  placeholder="Location"
                  onChange={(e) => handleInputChange(e, idx)}
                  required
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
                />
                <input
                  type="date"
                  name="eduDate"
                  value={edu.eduDate}
                  onChange={(e) => handleInputChange(e, idx)}
                  required
                />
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
// Yes, the syntax [...array, newItem]—using a comma to add a new item at the end—only works with the spread operator (or similar array literals).
// [...array, newItem] — adds newItem to the end.
// [newItem, ...array] — adds newItem to the beginning.
// [...array1, ...array2] — combines two arrays.
// No, it is not possible to use spread syntax without brackets ([ ] for arrays) or curly braces ({ } for objects).
