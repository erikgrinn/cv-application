// ParentComponent.jsx
import { useState } from "react";
import Contact from "./Contact";
import Education from "./Education";
import Experience from "./Experience";
import Wrapper from "./Wrapper";

export default function App() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [linkedIn, setLinkedIn] = useState("");
  const [educations, setEducations] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [isLocked, setIsLocked] = useState({ lockedContact: false, lockedEdu: false, lockedExp: false });

  function handleSubmit(e) {
    e.preventDefault();
    // Collect all data
    const formData = {
      firstName,
      lastName,
      email,
      phoneNumber,
      linkedIn,
      educations,
      experiences,
    };
    console.log("Form submitted:", formData);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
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
          isLocked={isLocked}
          setIsLocked={setIsLocked}
        />
        <hr />
        <Education
          educations={educations}
          setEducations={setEducations}
          isLocked={isLocked}
          setIsLocked={setIsLocked}
        />
        <hr />
        <Experience
          experiences={experiences}
          setExperiences={setExperiences}
          isLocked={isLocked}
          setIsLocked={setIsLocked}
        />

        <div style={{ display: "flex", gap: 4, marginTop: 12 }}>
          <button style={{ flex: 1 }} type="submit" disabled={Object.values(isLocked).every(Boolean) === false}>
            Submit
          </button>
        </div>
        {/* <Wrapper>
          <h1>Hello!</h1>
          <p>This content is passed as children.</p>
        </Wrapper> */}
      </form>
    </>
  );
}
