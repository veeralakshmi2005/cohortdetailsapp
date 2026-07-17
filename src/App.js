import CohortDetails from "./CohortDetails";

function App() {
  const cohorts = [
    {
      name: "INTADMDF10 - .NET FSD",
      startedOn: "22-Feb-2022",
      status: "ongoing",
      coach: "John Doe",
      trainer: "Jane Smith",
    },
    {
      name: "ADM21JF014 - Java FSD",
      startedOn: "10-Sep-2021",
      status: "completed",
      coach: "David",
      trainer: "Robert",
    },
    {
      name: "CDBJF21025 - Java FSD",
      startedOn: "24-Dec-2021",
      status: "completed",
      coach: "Michael",
      trainer: "James",
    },
  ];

  return (
    <div>
      <h1>Cohort Details</h1>

      {cohorts.map((cohort, index) => (
        <CohortDetails key={index} cohort={cohort} />
      ))}
    </div>
  );
}

export default App;