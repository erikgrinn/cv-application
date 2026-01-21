import { useState } from "react";
import "../styles/headerContact.module.css";

export default function HeaderContact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  return (
    <>
      <form action="#" method="post">
        <fieldset>
          <legend>Name</legend>
          {/* <label htmlFor="firstName">First Name: </label> */}
          <input type="text" id="firstName" value={firstName} placeholder="John" onChange={(event) => setFirstName(event.target.value)} required/>
          <input type="text" id="lastName" value={lastName} placeholder="Doe" onChange={(event) => setLastName(event.target.value)} required/>
        </fieldset>
      </form>
    </>
  );
}
