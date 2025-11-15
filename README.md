# ScootMe

ScootMe is a modern scooter-sharing application built with Next.js and Tailwind CSS. It provides users with features like scooter tracking, ride management, payments, and safety monitoring.

## Features

- **Scooter Map**: View available scooters on a map.
- **Ride Tracker**: Track your ride in real-time.
- **Payments**: Integrated payment system using Stripe.
- **QR Scanner**: Unlock scooters using QR codes.
- **Safety Monitor**: Ensure safe rides with monitoring features.
- **User Profile**: Manage user information and ride history.

## Project Structure

The project is organized as follows:

```
/Users/falgunipachchigar/Downloads/Projects/ScootMe
├── jsconfig.json
├── next.config.mjs
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── public/
│   └── icons/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.js
│   │   ├── page.js
│   │   ├── map/
│   │   │   └── page.js
│   │   ├── payments/
│   │   │   └── page.js
│   │   ├── profile/
│   │   │   └── page.js
│   │   └── rides/
│   │       └── page.js
│   ├── components/
│   │   ├── FeatureCard.js
│   │   ├── Navbar.js
│   │   ├── QRScanner.js
│   │   ├── RideTracker.js
│   │   ├── SafetyMonitor.js
│   │   ├── ScooterMap.js
│   │   └── StripeCheckout.js
│   ├── hooks/
│   ├── lib/
│   ├── types/
│   └── utils/
```

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd ScootMe
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open the app in your browser at `http://localhost:3000`.

## Technologies Used

- **Next.js**: React framework for building server-side rendered and static web applications.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **Stripe**: Payment processing integration.

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a new branch for your feature or bug fix.
3. Commit your changes and push the branch.
4. Open a pull request.

## License

This project is licensed under the MIT License. See the LICENSE file for details.

## Contact

For any inquiries or feedback, please contact the project maintainer.