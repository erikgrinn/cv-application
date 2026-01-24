import { useState } from "react";
import styles from "../styles/form.module.css";

export default function Contact({
  firstName,
  setFirstName,
  lastName,
  setLastName,
  email,
  setEmail,
  phoneNumber,
  setPhoneNumber,
  linkedIn,
  setLinkedIn
}) {
  // const [firstName, setFirstName] = useState("");
  // const [lastName, setLastName] = useState("");
  // const [email, setEmail] = useState("");
  // const [phoneNumber, setPhoneNumber] = useState("");
  // const [linkedIn, setLinkedIn] = useState("");
  const [isLocked, setIsLocked] = useState(false);
  const [buttonText, setButtonText] = useState("Lock");

  function handleClick() {
    isLocked ? setIsLocked(false) : setIsLocked(true);
    buttonText == "Lock" ? setButtonText("Edit") : setButtonText("Lock")
  }

  return (
    <>
      <form className={styles.contact}>
        <fieldset>
          <legend>Contact</legend>
          {/* <label htmlFor="firstName">First Name: </label> */}
          <input
            type="text"
            id="firstName"
            value={firstName}
            placeholder="John"
            onChange={(event) => setFirstName(event.target.value)}
            required
            disabled={isLocked}
          />
          <input
            type="text"
            id="lastName"
            value={lastName}
            placeholder="Doe"
            onChange={(event) => setLastName(event.target.value)}
            required
            disabled={isLocked}
          />
          <br />
          <input
            type="email"
            id="email"
            value={email}
            placeholder="johndoe@example.com"
            onChange={(event) => setEmail(event.target.value)}
            required
            disabled={isLocked}
            // autoComplete=""
          />
          {/* TODO */}
          <input
            type="tel"
            id="phoneNumber"
            value={phoneNumber}
            pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
            placeholder="123-456-7890"
            onChange={(event) => setPhoneNumber(event.target.value)}
            required
            disabled={isLocked}
          />
          <input
            type="url"
            id="linkedIn"
            value={linkedIn}
            placeholder="https://"
            pattern="https://.*"
            onChange={(event) => setLinkedIn(event.target.value)}
            required
            disabled={isLocked}
          />

          <div style={{ display: "flex", gap: 4, marginTop: 12 }}>
            <button style={{ flex: 1 }} type="button" onClick={handleClick}>
              {buttonText}
            </button>
          </div>
        </fieldset>
      </form>
    </>
  );
}
