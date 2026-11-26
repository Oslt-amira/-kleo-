"use client";

import type React from "react";
import { motion } from "motion/react";

import { useState, useEffect } from "react";
import Noise from "./Noise";
import WaitlistForm from "./WaitlistForm";
import WaitlistModal from "./WaitlistModal";

export default function WaitlistComponent() {
  const [email, setEmail] = useState<string>("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (status === "success") {
      setShowModal(true);
    }
  }, [status]);

  useEffect(() => {
    if (!showModal) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowModal(false);
        setStatus("idle");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showModal]);

  const closeModal = () => {
    setShowModal(false);
    setStatus("idle");
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    const res = await fetch("/api/waitlist", {
      method: "POST",
      body: JSON.stringify({ email }),
    });

    if (res.ok) {
      const data = await res.json();
      if (typeof data.count === "number") {
        window.dispatchEvent(
          new CustomEvent("waitlist-count", { detail: { count: data.count } }),
        );
      }
      setStatus("success");
      setEmail("");
    } else {
      setStatus("error");
    }
  };

  return (
    <div className="flex min-h-[100svh] w-full items-center justify-center px-5 py-12 sm:px-12 sm:py-20 lg:h-screen lg:min-h-0 lg:w-auto lg:px-20">
      <div className="pointer-events-none absolute inset-0 z-[-2] bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,255,255,0.6),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,255,255,0.04),transparent_65%)]" />
      <Noise
        patternSize={250}
        patternScaleX={1}
        patternScaleY={1}
        patternRefreshInterval={4}
        patternAlpha={9}
      />
      {showModal ? (
        <WaitlistModal onClose={closeModal} />
      ) : (
        <WaitlistForm
          email={email}
          setEmail={setEmail}
          onSubmit={handleSubmit}
          status={status}
        />
      )}
    </div>
  );
}
