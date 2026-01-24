// ParentComponent.jsx
import { useState } from "react";
import Contact from "./Contact";
import Education from "./Education";
import Experience from "./Experience";

export default function App() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [linkedIn, setLinkedIn] = useState("");
  const [educations, setEducations] = useState([]);
  const [experiences, setExperiences] = useState([]);

  return (
    <>
      <Contact
        firstName={firstName}
        setFirstName={setFirstName}
        lastName={lastName}
        setLastName={setLastName}
        email={email}
        setEmail={setEmail}
        phoneNumber={phoneNumber}
        setPhoneNumber={setPhoneNumber}
        linkedIn={linkedIn}
        setLinkedIn={setLinkedIn}
      />
      <hr />
      <Education educations={educations} setEducations={setEducations} />
      <hr />
      <Experience experiences={experiences} setExperiences={setExperiences} />

      <div style={{ display: "flex", gap: 4, marginTop: 12 }}>
        <button style={{ flex: 1 }} type="submit">
          Submit
        </button>
      </div>
    </>
  );
}
