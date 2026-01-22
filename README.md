# Time & Attendance Kiosk

A modern, tablet-based employee time clock kiosk built with React and shadcn/ui. Designed for fast, secure, and accurate time tracking with multiple authentication methods.

## Features

### Core Functionality
- **Clock Actions**: Clock In, Clock Out, Start Break, End Break
- **Multiple Login Methods**: NFC tap (primary), PIN entry, facial verification, QR code
- **Security Features**: Photo capture on every action, facial verification, fraud prevention
- **Real-time Status**: Network connectivity, NFC availability, current time/date

### User Experience
- **Fast Interaction**: ≤ 3 steps to clock in/out
- **Large Touch Targets**: Optimized for tablet use
- **High Contrast UI**: Clear visibility in workplace environments
- **Auto-return**: Screens automatically return to idle state
- **Accessibility**: Touch-friendly, minimal text, clear feedback

### Security & Fraud Prevention
- Photo capture on every clock action
- Facial verification to detect buddy punching
- NFC card authentication
- PIN-based backup authentication
- Offline mode support

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **UI Framework**: shadcn/ui + Tailwind CSS
- **Build Tool**: Vite
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd time-attendance-kiosk
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── ui/                 # shadcn/ui components
│   │   ├── button.tsx
│   │   └── card.tsx
│   └── screens/            # Main kiosk screens
│       ├── IdleScreen.tsx      # Main screen with action selection
│       ├── LoginScreen.tsx     # Authentication methods
│       ├── SuccessScreen.tsx   # Success confirmation
│       └── ErrorScreen.tsx     # Error handling
├── lib/
│   └── utils.ts           # Utility functions
├── types/
│   └── index.ts           # TypeScript type definitions
├── App.tsx                # Main application component
├── main.tsx              # Application entry point
└── index.css             # Global styles and CSS variables
```

## Screen Flow

1. **Idle Screen**: 
   - Shows current time/date
   - Displays network and NFC status
   - Action selection buttons (Clock In/Out, Break Start/End)
   - NFC tap instruction when available

2. **Login Screen**:
   - NFC card tap (primary method)
   - PIN entry with numeric keypad
   - Photo verification option
   - QR code scanning option

3. **Success Screen**:
   - Confirmation of action
   - Employee name and department
   - Timestamp of action
   - Photo capture confirmation
   - Auto-return to idle (5 seconds)

4. **Error Screen**:
   - Clear error messaging
   - Retry and back options
   - Auto-return to previous screen (10 seconds)

## Configuration

### Mock Data
The application currently uses mock employee data in `src/App.tsx`. In production, this would be replaced with API calls to your employee management system.

### NFC Integration
NFC functionality is currently simulated. For production deployment, you'll need to integrate with actual NFC hardware APIs.

### Camera Integration
Photo capture is mocked. Production deployment requires camera API integration for security photos.

## Customization

### Styling
- Colors and themes can be modified in `src/index.css`
- Component variants can be adjusted in `src/components/ui/`
- Kiosk-specific styles are in the `.kiosk-*` classes

### Authentication Methods
- Add/remove login methods in `LoginScreen.tsx`
- Modify authentication logic in `App.tsx`
- Update employee data structure in `src/types/index.ts`

### Branding
- Update company branding in screen headers
- Modify color scheme in CSS variables
- Add company logo to idle screen

## Production Considerations

### Hardware Requirements
- Tablet with touch screen (10"+ recommended)
- NFC reader (built-in or external)
- Camera for photo capture
- Stable network connection
- Wall mount or kiosk stand

### Security
- Implement proper API authentication
- Use HTTPS for all communications
- Encrypt sensitive employee data
- Regular security updates
- Physical security for kiosk hardware

### Performance
- Optimize for tablet performance
- Implement proper error handling
- Add offline mode capabilities
- Monitor and log usage analytics

## License

This project is licensed under the MIT License.