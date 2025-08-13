# **App Name**: Udyam Form Replicator

## Core Features:

- Form Field Extraction: Web scraping of Udyam portal (limited to Aadhaar/PAN validation pages) to extract form fields and validation rules.
- Responsive UI: Responsive UI form built with Next.js, replicating the Udyam form's layout (Steps 1 & 2).
- Dynamic Validation: Dynamic form rendering based on scraped data, including real-time validation using regex for PAN, Aadhaar etc.
- Address Auto-Complete: Integration with the PostPin API to auto-fill city/state based on PIN code input.
- Step Progress: Progress tracker for Steps 1 & 2.

## Style Guidelines:

- Primary color: A vibrant blue (#29ABE2) to represent trust and efficiency.
- Background color: Light blue (#E0F7FA) for a clean, professional look.
- Accent color: Green (#8BC34A) for positive feedback and completion states.
- Body and headline font: 'Inter', a grotesque-style sans-serif, for a clean and modern user experience.
- Use simple, outline-style icons to represent different form fields and validation states.
- Mobile-first responsive design with clear, concise form labels and error messages.
- Subtle animations for form transitions and loading states to enhance user experience.