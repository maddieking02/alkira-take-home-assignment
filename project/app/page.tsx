export default function Home() {
  return (
    <section className="hero flex-center">
      <aside style={{ alignSelf: "start" }}>
        <div className="card flex-center column" style={{ width: 420 }}>
          <h2 style={{ marginTop: 0 }}>Get started</h2>
          <p className="text-secondary">Create an account to preview the OTP flow.</p>
          <div className="flex-center column" style={{ marginTop: 12, width: 200 }}>
            <a className="btn btn-primary" href="/signup" style={{ width: "100%", textAlign: "center" }}>Create Account</a>
          </div>
        </div>
      </aside>
    </section>
  );
}