@tailwind base;
@tailwind components;
@tailwind utilities;

/* Definition of the design system. All colors, gradients, fonts, etc should be defined here. 
All colors MUST be HSL.
*/

@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

@layer base {
  :root {
    --background: 220 20% 97%;
    --foreground: 220 30% 12%;
    --card: 0 0% 100%;
    --card-foreground: 220 30% 12%;
    --popover: 0 0% 100%;
    --popover-foreground: 220 30% 12%;
    --primary: 12 80% 60%;
    --primary-foreground: 0 0% 100%;
    --secondary: 220 20% 92%;
    --secondary-foreground: 220 30% 12%;
    --muted: 220 15% 94%;
    --muted-foreground: 220 10% 50%;
    --accent: 220 25% 16%;
    --accent-foreground: 0 0% 98%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 220 15% 88%;
    --input: 220 15% 88%;
    --ring: 12 80% 60%;
    --radius: 0.75rem;

    --font-heading: 'Space Grotesk', sans-serif;
    --font-body: 'Inter', sans-serif;

    --sidebar-background: 0 0% 98%;
    --sidebar-foreground: 240 5.3% 26.1%;
    --sidebar-primary: 240 5.9% 10%;
    --sidebar-primary-foreground: 0 0% 98%;
    --sidebar-accent: 240 4.8% 95.9%;
    --sidebar-accent-foreground: 240 5.9% 10%;
    --sidebar-border: 220 13% 91%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground;
  }
}
