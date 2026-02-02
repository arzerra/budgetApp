function App() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const url =
      "https://script.google.com/macros/s/AKfycbzOlcffiD60i-e5c4Eb-k4V3ZSu9qfJs_eBPq5xlZB02446XPwrWBNd1a2e8V53OTTTZQ/exec";
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `Date=${e.target.date.value}&Name=${e.target.name.value}&Email=${e.target.email.value}&Gender=${e.target.gender.value}`,
    })
      .then((res) => res.text())
      .then((data) => {
        alert(data);
      })
      .catch((error) => console.log(error));
  };
  return (
    <>
      <h1>Welcome, Lovers</h1>
      <p>Never forget to track your expenses 😜</p>
      <form onSubmit={handleSubmit}>
        <input type="date" name="date" placeholder="Date" />
        <input type="text" name="name" placeholder="Name" />
        <input type="text" name="email" placeholder="Email" />
        <input type="text" name="gender" placeholder="Gender" />
        <button>Add</button>
      </form>
    </>
  );
}

export default App;
