# **App Name**: StrokeGuard

## Core Features:

- Anonymous Authentication: Allow users to sign in anonymously using Firebase Authentication.
- Risk Assessment Form: A responsive form to collect user data including age, BMI, glucose level, gender, and other relevant factors.
- Data Submission: Submit the form data to the Flask API to determine the risk of stroke.
- Stroke Prediction API: A Python Flask API endpoint to receive user data and predict stroke risk using a pre-trained machine learning model. Returns JSON response with prediction and probability.
- AI Model Reasoning: A tool that incorporates data on patient gender, health history, and lifestyle factors to enhance the precision and accuracy of the final stroke risk evaluation.
- Result Display: Display the stroke risk assessment in a modal popup, indicating the level of risk.
- Data Logging: Log the submitted form data along with the prediction results to a private Firestore collection.

## Style Guidelines:

- Primary color: Deep blue (#2E3192) to convey trust and stability, referencing medical environments.
- Background color: Light blue (#D8E2DC), desaturated for a calm, clinical feel.
- Accent color: Soft green (#79B479) to highlight important results and actions, for clarity.
- Body and headline font: 'Inter', a grotesque-style sans-serif for a modern and neutral look, appropriate for both headlines and body text.
- Use simple, clear icons to represent form fields and result indicators.
- Responsive layout with clear sections for input form, loading indicator, and results display.
- Subtle loading animations to indicate data processing.