"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/brand";
import { Button, Card, Field, inputClass } from "@/components/ui";
import { useDemoStore } from "@/lib/store";

export default function StaffLoginPage() {
  const router = useRouter();
  const staffLogin = useDemoStore((state) => state.staffLogin);
  const staffDemoLogin = useDemoStore((state) => state.staffDemoLogin);
  const [username, setUsername] = useState("host");
  const [password, setPassword] = useState("demo123");
  const [error, setError] = useState("");
  function submit() {
    if (staffLogin(username, password)) router.push("/staff");
    else setError("Неверные demo credentials. Используйте host / demo123.");
  }
  return (
    <main className="grid min-h-screen place-items-center bg-ivory p-4">
      <Card className="w-full max-w-md p-6">
        <Logo />
        <h1 className="mt-8 font-display text-4xl font-bold text-forest">Staff Web</h1>
        <p className="mt-2 text-sm text-[#6a6258]">Demo login для команды ресторана Nomad.</p>
        <div className="mt-6 grid gap-4">
          <Field label="Username"><input className={inputClass} value={username} onChange={(event) => setUsername(event.target.value)} /></Field>
          <Field label="Password"><input className={inputClass} type="password" value={password} onChange={(event) => setPassword(event.target.value)} /></Field>
          {error ? <p className="rounded-xl bg-[#fff0e8] p-3 text-sm font-bold text-[#9d4128]">{error}</p> : null}
          <Button onClick={submit}>Войти</Button>
          <Button variant="secondary" onClick={() => { staffDemoLogin(); router.push("/staff"); }}>Войти в демо-режим</Button>
          <Link href="/for-restaurants" className="text-center text-sm font-bold text-forest">Вернуться на страницу для ресторанов</Link>
        </div>
      </Card>
    </main>
  );
}
