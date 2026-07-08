# Meta Ads Copilot

An AI-powered Meta Ads campaign generator that creates complete ad blueprints using the latest 2026 Andromeda algorithm best practices, consumer psychology principles, and proven ad frameworks.

## Features

- **Smart Targeting**: Recommendations optimized for Meta's Andromeda algorithm
- **Psychology-Driven Copy**: Each ad variant uses proven psychological principles
- **Budget Optimization**: Recommended budget splits across campaign types
- **Persona Development**: Detailed audience personas with messaging guidance
- **Retargeting Tips**: Specific strategies for re-engaging non-converters
- **Setup Instructions**: Actionable tips for Meta Ads Manager configuration

## How It Works

1. Enter your business details (name, location, audience, offer, etc.)
2. The AI generates a complete campaign blueprint including:
   - Budget allocation recommendations
   - 4 distinct ad variants with different psychological principles and frameworks
   - Targeting strategy optimized for the Andromeda algorithm
   - Audience personas with messaging guidance
   - Retargeting tips
   - Setup instructions for Meta Ads Manager

## Local Development

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Anthropic API key

### Setup
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory with your Anthropic API key:
   ```
   ANTHROPIC_API_KEY=your_actual_api_key_here
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Visit `http://localhost:3000` in your browser

## Deployment

### Vercel (Recommended)
1. Push your code to a GitHub repository
2. Import the project to Vercel
3. Add your `ANTHROPIC_API_KEY` as an environment variable in Vercel settings
4. Vercel will automatically deploy your application

### Other Platforms
This application can be deployed to any Node.js hosting platform:
- Set the `ANTHROPIC_API_KEY` environment variable
- Start the server with `node server.js`

## Important Notes

### Security
- **Never expose your Anthropic API key in client-side code**
- This application uses a backend proxy to securely access the Anthropic API
- The API key is stored only in server environment variables

### API Usage
- Each blueprint generation consumes Anthropic API tokens
- Monitor your usage to avoid unexpected charges
- The application uses the `claude-sonnet-4-6` model (verify this is the correct model name)

### Customization
- Modify the prompt in `api/generate.js` to change the AI's behavior
- Adjust the UI styles in the CSS section of `meta-ads-copilot.html`
- Add additional fields to the form as needed

## File Structure

```
meta-ads-copilot/
├── meta-ads-copilot.html   # Main application file
├── server.js               # Express server
├── package.json            # Dependencies and scripts
├── vercel.json             # Vercel deployment configuration
├── api/
│   └── generate.js         # API route handler
└── README.md               # This file
```

## Browser Support

This application works in all modern browsers:
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (responsive design)

## Troubleshooting

### API Errors
If you see API errors:
1. Check that your `ANTHROPIC_API_KEY` is correctly set
2. Verify you have sufficient credits in your Anthropic account
3. Check the server logs for detailed error messages

### Deployment Issues
If deployment fails:
1. Ensure all dependencies are listed in `package.json`
2. Verify that the `ANTHROPIC_API_KEY` environment variable is set
3. Check the build logs for specific error messages

## License

MIT License - feel free to use and modify this application for your own projects.

## Credits

Built with:
- [Express.js](https://expressjs.com/)
- [Anthropic Claude API](https://www.anthropic.com/)
- Modern HTML5/CSS3/JavaScript

© 2026 Meta Ads Copilot. All rights reserved.