# Solar Monitoring Dashboard

A modern web application built with Next.js 14+ for monitoring and managing solar energy systems. Features real-time data visualization, energy production tracking, and comprehensive system analytics.

## Features

- **Real-time Monitoring**: Live solar panel performance tracking
- **Energy Analytics**: Detailed production and consumption reports
- **System Health**: Monitor panel efficiency and system status
- **User Authentication**: Secure login with Supabase Auth
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Dark Theme**: Industrial dark blue theme optimized for monitoring
- **Data Export**: Export historical data and reports

## Tech Stack

- **Frontend**: Next.js 14+ with App Router, TypeScript, Tailwind CSS
- **Backend**: Supabase (Authentication, Database, Real-time subscriptions)
- **Deployment**: Netlify
- **Styling**: Tailwind CSS with custom dark blue theme
- **Charts**: React-based charting library for data visualization
- **Authentication**: Supabase Auth with email/password and social providers

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 20 or higher)
- **npm** or **yarn** or **pnpm**
- **Git**
- A **Supabase** account and project
- A **Netlify** account (for deployment)

## Quick Start

### 1. Clone and Install

```bash
git clone <your-repository-url>
cd solar-monitoring-dashboard
npm install
```

### 2. Environment Setup

Copy the environment template:

```bash
cp ../.env.local.example .env.local
```

Edit `.env.local` and fill in your Supabase credentials:

```bash
# Get these from https://supabase.com/dashboard/project/[project-id]/settings/api
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 3. Database Setup

The application requires the following Supabase tables:

```sql
-- Users table (handled by Supabase Auth)
-- Additional profile information
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique,
  full_name text,
  avatar_url text,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Solar systems table
create table solar_systems (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade,
  name text not null,
  location text,
  capacity_kw decimal,
  installation_date date,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Energy production data
create table energy_data (
  id uuid default uuid_generate_v4() primary key,
  system_id uuid references solar_systems on delete cascade,
  timestamp timestamp with time zone not null,
  production_kwh decimal not null,
  consumption_kwh decimal default 0,
  grid_export_kwh decimal default 0,
  efficiency_percentage decimal,
  created_at timestamp with time zone default timezone('utc'::text, now())
);
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Development Workflow

### Project Structure

```
solar-monitoring-dashboard/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── dashboard/       # Main dashboard pages
│   │   ├── auth/           # Authentication pages
│   │   └── api/            # API routes
│   ├── components/         # Reusable React components
│   │   ├── ui/            # Basic UI components
│   │   ├── charts/        # Chart components
│   │   └── dashboard/     # Dashboard-specific components
│   ├── lib/               # Utility functions and configurations
│   │   ├── supabase.ts    # Supabase client configuration
│   │   ├── auth.ts        # Authentication utilities
│   │   └── utils.ts       # General utilities
│   ├── hooks/             # Custom React hooks
│   ├── types/             # TypeScript type definitions
│   └── styles/            # Global styles and Tailwind config
├── public/                # Static assets
├── .env.local.example     # Environment variables template
├── netlify.toml          # Netlify deployment configuration
└── README.md             # This file
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Code Style and Standards

- **TypeScript**: Strict mode enabled
- **ESLint**: Configured with Next.js and React rules
- **Prettier**: Code formatting (configured in project)
- **File Naming**: kebab-case for files, PascalCase for components
- **Import Order**: External libraries, then internal modules

## Deployment

### Netlify Deployment

The project is configured for automatic deployment to Netlify.

#### Prerequisites
1. Connect your repository to Netlify
2. Set up environment variables in Netlify dashboard

#### Environment Variables (Netlify)

In your Netlify site settings, add these environment variables:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=https://your-site.netlify.app
```

#### Deployment Configuration

The `netlify.toml` file in the project root configures:
- Build command: `npm run build`
- Publish directory: `out`
- Environment variables
- Redirects for SPA routing
- Security headers

#### Manual Deployment

```bash
# Build the project
npm run build

# Deploy to Netlify (if CLI is installed)
netlify deploy --prod
```

### Production Checklist

Before deploying to production:

- [ ] Environment variables configured in Netlify
- [ ] Supabase project configured for production
- [ ] Database tables created and configured
- [ ] Authentication providers set up in Supabase
- [ ] Domain configured (if using custom domain)
- [ ] SSL certificate enabled
- [ ] Performance testing completed
- [ ] Security headers verified

## Configuration

### Tailwind CSS Theme

The project uses a custom dark blue industrial theme. Primary colors:

```css
/* Industrial Dark Blue Theme */
primary: {
  50: '#f0f4ff',
  100: '#e0e9ff',
  500: '#1e40af',  /* Primary blue */
  600: '#1d4ed8',
  700: '#1e3a8a',  /* Dark blue */
  900: '#0f172a',  /* Very dark blue */
}
```

### Supabase Configuration

Key configuration files:
- `src/lib/supabase.ts` - Client configuration
- `src/lib/auth.ts` - Authentication helpers
- Database policies configured for row-level security

## Troubleshooting

### Common Issues

**Build fails with "Module not found" error**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Supabase connection issues**
- Verify environment variables are correctly set
- Check Supabase project settings
- Ensure RLS policies are configured

**Authentication not working**
- Verify Supabase Auth is enabled
- Check auth provider configuration
- Ensure redirect URLs are configured

**Netlify deployment fails**
- Check build logs for errors
- Verify environment variables in Netlify
- Ensure all dependencies are in package.json

### Development Tips

1. **Hot Reload**: The development server supports hot reload for rapid development
2. **Type Safety**: Use TypeScript interfaces for all data structures
3. **Performance**: Use Next.js Image component for optimized images
4. **SEO**: Use Next.js metadata API for SEO optimization

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and test thoroughly
4. Run linting: `npm run lint`
5. Submit a pull request

## Security

- All sensitive environment variables should be prefixed with `NEXT_PUBLIC_` only if they need to be exposed to the browser
- Database access is secured with Supabase Row Level Security (RLS)
- Authentication is handled by Supabase Auth
- Security headers are configured in `netlify.toml`

## Performance

- Images are optimized using Next.js Image component
- Static assets are cached with appropriate headers
- Code splitting is automatic with Next.js App Router
- Database queries are optimized and cached where appropriate

## License

This project is licensed under the MIT License. See LICENSE file for details.

## Support

For support and questions:
- Check the troubleshooting section above
- Review the [Next.js documentation](https://nextjs.org/docs)
- Check [Supabase documentation](https://supabase.com/docs)
- Create an issue in this repository
