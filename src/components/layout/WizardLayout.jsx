function WizardLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white shadow-lg rounded-xl w-full max-w-4xl p-8">
        {children}
      </div>
    </div>
  );
}

export default WizardLayout;