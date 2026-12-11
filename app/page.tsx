"use client";

import { FormEvent, useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

type Society = { name: string; city: string; location: string; residents: number };
type Resident = { name: string; society: string; detail: string; price: number };

const societyImages: Record<string, string> = {
  "DLF The Crest": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
  "Prestige Lakeside": "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
  "Godrej Rivergreens": "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
};

export default function Home() {
  const [societies, setSocieties] = useState<Society[]>([]);
  const [residents, setResidents] = useState<Resident[]>([]);
  const [query, setQuery] = useState("");
  const [apiStatus, setApiStatus] = useState("Connecting...");
  const [modal, setModal] = useState<"booking" | "host" | null>(null);
  const [selectedResident, setSelectedResident] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function loadSocieties(city = ""): Promise<Society[]> {
    const response = await fetch(`${API_URL}/api/societies${city ? `?city=${encodeURIComponent(city)}` : ""}`);
    if (!response.ok) throw new Error("Unable to load societies");
    return response.json();
  }

  async function loadResidents(society = ""): Promise<Resident[]> {
    const response = await fetch(`${API_URL}/api/residents${society ? `?society=${encodeURIComponent(society)}` : ""}`);
    if (!response.ok) throw new Error("Unable to load residents");
    return response.json();
  }

  useEffect(() => {
    fetch(`${API_URL}/api/health`)
      .then((response) => response.json())
      .then((data) => setApiStatus(data.status === "ok" ? "API connected" : "API unavailable"))
      .catch(() => setApiStatus("API unavailable"));
    loadSocieties()
      .then(setSocieties)
      .catch(() => setApiStatus("API unavailable"));
    loadResidents()
      .then(setResidents)
      .catch(() => setApiStatus("API unavailable"));
  }, []);

  function searchSocieties(event: FormEvent) {
    event.preventDefault();
    loadSocieties(query.trim())
      .then(setSocieties)
      .catch(() => setApiStatus("API unavailable"));
  }

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      meeting_type: String(form.get("meetingType") ?? ""),
      preferred_date: String(form.get("date") ?? ""),
      message: String(form.get("message") ?? ""),
    };

    const response = await fetch(`${API_URL}/api/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (response.ok) setSubmitted(true);
  }

  function openModal(type: "booking" | "host", resident = "") {
    setSelectedResident(resident);
    setSubmitted(false);
    setModal(type);
  }

  return (
    <>
      <nav>
        <div className="logo">NextDoor<span> India.</span></div>
        <div className="navlinks">
          <a href="#societies">Explore societies</a>
          <a href="#residents">Meet residents</a>
          <a href="#how">How it works</a>
          <button className="btn" onClick={() => openModal("host")}>Become a resident host</button>
        </div>
      </nav>

      <header className="hero">
        <div className="heroInner">
          <div className="eyebrow">A better way to buy a home</div>
          <h1>Don&apos;t just buy a house.<br /><span>Meet the people.</span></h1>
          <p>Before you invest your life savings in a home, meet the people who already live there. Discover your future neighbors, ask honest questions and make a smarter decision.</p>
          <form className="search" onSubmit={searchSocieties}>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search city or society (e.g. Gurugram)" />
            <button className="btn" type="submit">Find my neighbors →</button>
          </form>
          <div className="apiStatus"><span className={apiStatus === "API connected" ? "dot online" : "dot"} />{apiStatus}</div>
        </div>
      </header>

      <section id="societies">
        <div className="sectionHead"><div><div className="eyebrow">Explore communities</div><h2>Find your future society</h2><div className="sub">Discover what life is really like inside a community.</div></div></div>
        <div className="grid">
          {societies.map((society) => (
            <article className="card" key={society.name}>
              <img className="cardImg" src={societyImages[society.name]} alt={society.name} />
              <div className="cardBody"><span className="tag">{society.residents} participating residents</span><h3>{society.name}</h3><div className="meta">{society.location}</div><button className="btnLight" onClick={() => loadResidents(society.name).then(setResidents).catch(() => setApiStatus("API unavailable"))}>Meet residents →</button></div>
            </article>
          ))}
        </div>
      </section>

      <section id="residents" className="residentSection">
        <div className="wide"><div className="sectionHead"><div><div className="eyebrow">Real people, real experiences</div><h2>Meet your potential neighbors</h2><div className="sub">Book a conversation with a participating resident.</div></div><button className="btnLight" onClick={() => loadResidents().then(setResidents).catch(() => setApiStatus("API unavailable"))}>Explore residents →</button></div>
          <div className="grid">{residents.map((resident) => (
            <article className="card" key={resident.name}><div className="resident"><div className="avatar">{resident.name.split(" ").map((part) => part[0]).join("")}</div><div><strong>{resident.name}</strong><div className="meta">✓ Verified demo profile · {resident.detail}</div></div></div><div className="residentFooter"><div><div className="price">₹{resident.price}</div><small className="meta">per session</small></div><button className="btn" onClick={() => openModal("booking", resident.name)}>Meet resident</button></div></article>
          ))}</div>
        </div>
      </section>

      <section id="how"><div className="center"><div className="eyebrow">Simple and transparent</div><h2>How NextDoor India works</h2></div><div className="grid steps"><div className="card cardBody"><h3>01. Find a society</h3><p className="sub">Search for the apartment where you plan to live.</p></div><div className="card cardBody"><h3>02. Discover residents</h3><p className="sub">Browse participating residents and their experiences.</p></div><div className="card cardBody"><h3>03. Book a meeting</h3><p className="sub">Choose a convenient time for coffee or a video call.</p></div></div></section>

      {modal && <div className="modal" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(null); }}><div className="modalBox"><button className="close" onClick={() => setModal(null)}>×</button>{submitted ? <div className="center"><h2>{modal === "host" ? "Registration submitted!" : "Request submitted!"}</h2><p className="sub">Submitted successfully to the FastAPI backend.</p><button className="btn" onClick={() => setModal(null)}>Done</button></div> : <><h2>{modal === "host" ? "Become a resident host" : `Meet ${selectedResident}`}</h2><p className="sub">{modal === "host" ? "Register your interest in becoming a verified host." : "Send a meeting request to this resident."}</p><form onSubmit={submitRequest}><label>Your name</label><input name="name" required /><label>Email address</label><input name="email" type="email" required />{modal === "booking" && <><label>Meeting type</label><select name="meetingType"><option>Coffee meeting – 60 minutes</option><option>Video call – 30 minutes</option></select><label>Preferred date</label><input name="date" type="date" required /></>}<label>{modal === "host" ? "About your society" : "Your message"}</label><textarea name="message" rows={3} /><button className="btn full" type="submit">{modal === "host" ? "Submit registration" : "Submit request"}</button></form></>}</div></div>}

      <footer><div><div className="logo">NextDoor<span> India.</span></div><p>Meet the people before you buy the place.</p></div><p>© 2026 NextDoor India. Concept MVP.</p></footer>
    </>
  );
}
