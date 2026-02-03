function App() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const url =
      "https://script.google.com/macros/s/AKfycbzOlcffiD60i-e5c4Eb-k4V3ZSu9qfJs_eBPq5xlZB02446XPwrWBNd1a2e8V53OTTTZQ/exec";
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `Date=${e.target.date.value}&Name= ${e.target.name.value}&Email=${e.target.email.value}&Gender=${e.target.gender.value}`,
    })
      .then((res) => res.text())
      .then((data) => {
        alert(data);
      })
      .catch((error) => console.log(error));
  };
  return (
    <>
      <div className="">
        <h1 className="text-4xl">Welcome, Lovers</h1>
        <p>Never forget to track your expenses 😜</p>
        <form onSubmit={handleSubmit}>
          <input type="date" name="date" placeholder="Date" />
          <br />
          <input type="text" name="name" placeholder="Shoppee" />
          <br />
          <input type="text" name="email" placeholder="Email" />
          <br />
          <input type="text" name="gender" placeholder="Gender" />
          <br />
          <button>Add</button>
        </form>
      </div>
    </>
  );
}

export default App;
