"use client";

import { useSearchParams } from "next/navigation";

export default function ResultMessage() {
  const params = useSearchParams();
  const demo = params.get("demo");
  const order = params.get("order");
  // TODO: citește statusul comenzii de pe server după `order`.
  return (
    <>
      <p className="lead">
        {demo
          ? "Mod demo: cheile NETOPIA nu sunt încă configurate, deci nu s-a făcut nicio plată."
          : "Am primit cererea de plată. Îți trimitem confirmarea pe email imediat ce banca o aprobă."}
      </p>
      {order && <p className="muted" style={{ marginTop: 12 }}>Comanda: {order}</p>}
    </>
  );
}
