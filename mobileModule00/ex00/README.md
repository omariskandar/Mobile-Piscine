# Mobile Module 00 - Exercise 00

## Description
First React Native application with a text widget and button, both centered horizontally and vertically.

## Requirements Met
✅ Text widget centered horizontally and vertically  
✅ Button below the text  
✅ Button click displays "Button pressed" in debug console  
✅ Application is responsive  

## How to Run

### Prerequisites
- Node.js 20+
- npm
- Expo Go app on your phone (or Android emulator)

### Installation
```bash
npm install
```

### Run the App
```bash
npx expo start
```

Then:
- Scan the QR code with Expo Go app on your phone
- Or press `w` to open in web browser
- Or press `a` to open in Android emulator (if available)

### Test the Button
1. Click/tap the "Click me" button
2. Check the terminal console output
3. You should see: "Button pressed"

## Project Structure
```
ex00/
├── App.js              # Main application component
├── package.json        # Project dependencies
├── app.json           # Expo configuration
└── README.md          # This file
```

## Code Explanation

### App.js
- **Text component**: Displays "Hello World"
- **Button component**: When pressed, logs to console
- **handlePress function**: Logs "Button pressed" to debug console
- **Flexbox layout**: Centers everything horizontally and vertically
- **Responsive**: Uses flex layout that adapts to screen size

## Submission
Turn in the entire `ex00` directory with all necessary files.
