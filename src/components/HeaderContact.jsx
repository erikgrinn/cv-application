import { useState } from "react";
import styles from "../styles/form.module.css";

export default function HeaderContact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [linkedIn, setLinkedIn] = useState("");

  return (
    <>
      <form action="#" method="post" className={styles.headerContact}>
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
          />
          <input
            type="text"
            id="lastName"
            value={lastName}
            placeholder="Doe"
            onChange={(event) => setLastName(event.target.value)}
            required
          />
          <br />
          <input
            type="email"
            id="email"
            value={email}
            placeholder="johndoe@example.com"
            onChange={(event) => setEmail(event.target.value)}
            required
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
          />
          <input
            type="url"
            id="linkedIn"
            value={linkedIn}
            placeholder="https://"
            pattern="https://.*"
            onChange={(event) => setLinkedIn(event.target.value)}
            required
          />
        </fieldset>
      </form>
    </>
  );
}
