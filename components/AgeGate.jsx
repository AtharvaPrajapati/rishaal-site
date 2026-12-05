"use client";

import { useEffect, useRef, useState } from "react";

export default function AgeGate() {
  const dialog = useRef(null);
  const [declined, setDeclined] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("rishaal-age-confirmed") === "yes") return;
    } catch {
      // Confirmation still works when browser storage is unavailable.
    }
    dialog.current.showModal();
  }, []);

  function confirm() {
    try {
      sessionStorage.setItem("rishaal-age-confirmed", "yes");
    } catch {
      // The confirmation applies to this page visit.
    }
    dialog.current.close();
  }

  return (
    <dialog ref={dialog} className="age-gate" aria-labelledby="age-title"
      onCancel={(event) => event.preventDefault()}>
      <p className="eyebrow">Rishaal Industries</p>
      <h2 id="age-title">{declined ? "For adult visitors only" : "Age confirmation"}</h2>
      <p>{declined ? "Please return when you reach the legal drinking age in your location."
        : "Are you of legal drinking age in your location?"}</p>
      {declined ? <button className="button red" onClick={() => setDeclined(false)}>Go back</button> : (
        <div className="actions">
          <button className="button red" onClick={confirm}>Yes, enter</button>
          <button className="button" onClick={() => setDeclined(true)}>No</button>
        </div>
      )}
    </dialog>
  );
}
