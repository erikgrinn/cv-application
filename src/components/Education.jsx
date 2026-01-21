import { useState } from "react";
import "../styles/form.module.css";

export default function HeaderContact() {
  const [collegeUniversity, setCollegeUniversity] = useState("");


  return (
    <>
      <form action="#" method="post">
        <fieldset>
          <legend>Education</legend>
          <input
            type="text"
            id="collegeUniversity"
            value={collegeUniversity}
            placeholder="University of Mars"
            onChange={(event) => setCollegeUniversity(event.target.value)}
            required
          />
        </fieldset>
      </form>
    </>
  );
}
