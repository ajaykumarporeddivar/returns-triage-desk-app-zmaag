/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        triagePrimary: '#1E40AF', // A deep blue for primary actions and branding
        triageAccent: '#FBBF24', // An amber for highlights and warnings
        triageSuccess: '#10B981', // Green for approved/resolved items
        triageDanger: '#EF4444', // Red for rejected/critical issues
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}