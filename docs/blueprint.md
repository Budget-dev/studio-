# **App Name**: GameSpec Guard

## Core Features:

- AI PC Spec Analyzer: Users input their PC specifications (copy-paste or chat), and the Gemini 1.5 Flash AI analyzes the data to determine game compatibility. The AI will act as a tool to interpret raw data and provide a clear compatibility verdict for selected games.
- Dynamic Compatibility Results Display: Visualize game compatibility with an ultimate animation. Individual PC component specs (CPU, GPU, RAM) animate one-by-one, utilizing distinct visual cues such as strong black/white contrast, varying icon styles (e.g., checkmark, warning, cross), and subtle shading to clearly indicate exceeding, borderline, or falling short of requirements.
- Intelligent Game Recommendations & Affiliate Links: Based on compatibility results, recommend games users can play. For compatible games, provide direct referral links to affiliate partners (Fanatical, CDKeys, Humble Bundle, etc.) for purchase, generating commission.
- Cloud Console Offering: If a user's PC cannot run a game, offer a 'Cloud Console' subscription for ₹1,000 per month, allowing them to stream games directly from the website. This page will appear prominently on the results screen for incompatible systems.
- Personalized 'Support' Messaging: Implement emotionally intelligent AI responses for compatibility results, using phrases like 'We got you, bro' or 'and that's okay' to offer supportive guidance whether the PC can run the game or not.
- User Authentication & Free Trial Management: Allow users to create an account (using Supabase Auth) and manage their '60 free checks' trial, storing usage data and preferences in Supabase for future use.
- Supabase Database Integration: Utilize Supabase for storing user accounts, free trial counts, game compatibility data, and potentially user-submitted PC specifications for faster future analysis or historical tracking.

## Style Guidelines:

- The color scheme is strictly monochromatic, utilizing pure black (#000000) for primary text and strong interactive elements, and pure white (#FFFFFF) for backgrounds and main content areas. This creates a crisp, high-contrast, and modern aesthetic.
- Accentuation and visual hierarchy are achieved through varying shades of dark grey (#222222) for subtle borders, secondary text, and hover states, maintaining a sophisticated, modern feel without introducing additional hues. Compatibility indicators will be distinguished through distinct iconography and strong black/white contrast rather than color.
- Headlines and prominent text use 'Space Grotesk' (sans-serif), chosen for its modern, slightly technical, and impactful appearance, ensuring strong visual presence in a high-contrast environment.
- Body text and extended descriptions utilize 'Inter' (sans-serif), prioritizing excellent readability and a clean, neutral tone essential for long-form content within the monochromatic design.
- Icons are minimalist, line-art or solid-fill, and strictly monochromatic (black on white, or white on black). They are designed for immediate recognition and clarity, complementing the clean aesthetic. Specific icons will clearly denote compatibility status (e.g., checkmark, warning triangle, 'X' mark) without relying on color.
- The layout is structured, clean, and component-based, reflecting modern development practices and 
- 21st-century design. It emphasizes ample whitespace, clear visual hierarchy, and modular sections for an intuitive user experience. Key elements like the AI chat interface, compatibility results, and recommendation cards are distinctly separated for intuitive user flow.
- Animations are subtle, performant, and enhance user experience through transitions and feedback rather than relying on decorative elements. This includes smooth sliding transitions for content blocks, distinct hover effects for interactive elements using shades of grey, and sequential, high-contrast reveals for compatibility results to create a dynamic yet focused presentation.