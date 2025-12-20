"use client";

import { SignInButton, SignedIn, SignedOut, UserButton, useUser } from "@clerk/nextjs";

function Greeting() {
  const { user } = useUser();
  return <h1 className="title">Hello, {user?.firstName || user?.username}</h1>;
}

export default function Home() {
  return (
    <section className="section">
      <div className="container has-text-centered">
        <SignedOut>
          <h1 className="title mb-4">Welcome to Key App</h1>
          <SignInButton mode="modal">
            <button className="button is-primary">Sign In</button>
          </SignInButton>
        </SignedOut>
        
        <SignedIn>
          <div className="mb-4">
            <UserButton />
          </div>
          <Greeting />
        </SignedIn>
      </div>
    </section>
  );
}
