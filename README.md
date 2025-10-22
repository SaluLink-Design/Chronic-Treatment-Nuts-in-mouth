# SaluLink Chronic Treatment App

A comprehensive React-based application for medical specialists to document, analyze, and manage chronic cardiovascular and endocrine conditions in a compliant and structured manner.

## Features

### 8-Step Workflow Process

1. **Patient Note Input** - Enter patient symptoms, findings, or preliminary diagnosis
2. **Condition Selection** - ClinicalBERT analysis suggests appropriate chronic conditions
3. **ICD-10 Mapping** - Authi 1.0 maps conditions to relevant ICD-10 codes
4. **Treatment Basket** - Select diagnostic tests and management procedures
5. **Test Results Upload** - Upload files or enter text results for selected treatments
6. **Medicine Selection** - Choose medications based on medical plan coverage
7. **Prescription & Motivation** - Write prescriptions for covered medicines and motivations for excluded ones
8. **Claim Summary** - Review and export complete documentation

### Key Components

- **ClinicalBERT Integration** - AI-powered analysis of patient notes
- **Authi 1.0 System** - Automated ICD-10 mapping and treatment selection
- **PMB Compliance** - Aligned with Prescribed Minimum Benefit rules
- **Medical Plan Support** - Core, Priority, Saver, Executive, and Comprehensive plans
- **File Upload** - Support for images, PDFs, and text files
- **Export Functionality** - JSON export and print capabilities

## Technology Stack

- **Framework**: Next.js 14 with React 18
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **File Handling**: React Dropzone
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                    # Next.js app directory
├── components/            # React components
│   ├── Sidebar.tsx
│   ├── PatientNotesInput.tsx
│   ├── ConditionSelection.tsx
│   ├── ICDCodeMapping.tsx
│   ├── TreatmentBasket.tsx
│   ├── TestResultsUpload.tsx
│   ├── MedicineSelection.tsx
│   ├── PrescriptionMotivation.tsx
│   └── ClaimSummary.tsx
├── types/                 # TypeScript type definitions
│   └── app.ts
├── Cardiovascular and Endocrine Conditions.csv
├── Cardiovascular and Endocrine Medicine.csv
├── Cardiovascular and Endocrine Treatments.csv
└── attention_visualization.ipynb
```

## Data Integration

The app integrates with three CSV datasets:

1. **Conditions** - ICD-10 codes and descriptions for chronic conditions
2. **Treatments** - Diagnostic and management procedures with coverage limits
3. **Medicines** - Medication lists with CDA values and plan exclusions

## Design System

- **Colors**: Primary palette with medical-appropriate blues and grays
- **Typography**: Inter and Instrument Sans fonts
- **Components**: Consistent button styles, cards, and form elements
- **Responsive**: Mobile-first design with tablet and desktop optimizations

## Compliance Features

- **PMB Alignment** - Treatment baskets aligned with Prescribed Minimum Benefits
- **Medical Scheme Coverage** - Automatic filtering based on selected plan
- **Audit Trail** - Complete documentation workflow
- **Data Privacy** - Local processing without external submissions

## Development

Built with modern React patterns:

- Functional components with hooks
- TypeScript for type safety
- Tailwind CSS for styling
- Framer Motion for animations
- React Dropzone for file uploads

## License

This project is proprietary software for medical documentation purposes.
