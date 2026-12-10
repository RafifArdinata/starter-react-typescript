import { useState } from "react";
import { RegistrationForm } from "./components/RegistrationForm";
import { SummaryCard } from "./components/SummaryCard";
import { RegistrationFormData } from "./schemas/registrationSchema";

function App() {
  const [submittedData, setSubmittedData] =
    useState<RegistrationFormData | null>(null);

  return (
    <main className="min-h-screen bg-white py-10 px-4">
      <div className="max-w-[440px] mx-auto flex flex-col gap-5">
        <RegistrationForm onSuccessSubmit={(data) => setSubmittedData(data)} />

        {submittedData && <SummaryCard data={submittedData} />}
      </div>
    </main>
  );
}

export default App;