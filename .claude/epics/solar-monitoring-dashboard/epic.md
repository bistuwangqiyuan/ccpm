---
name: solar-monitoring-dashboard
status: backlog
created: 2025-09-05T08:11:23Z
progress: 0%
prd: .claude/prds/solar-monitoring-dashboard.md
github: https://github.com/bistuwangqiyuan/ccpm/issues/1
---

# Epic: Solar Monitoring Dashboard

## Overview

A Next.js web application with Supabase backend for monitoring 5 distributed solar power stations (250 panels total). Features industrial dark blue theme, 10-minute data refresh, animated visualizations, AI integration for predictive analytics, and maintenance management system. Leverages existing Excel data format and deploys on Netlify.

## Architecture Decisions

- **Frontend Framework**: Next.js with TypeScript for type safety and SSR capabilities
- **Backend Service**: Supabase for database, authentication, and real-time subscriptions
- **State Management**: React Context + useReducer for simple state management without Redux complexity
- **Data Visualization**: Chart.js/D3.js for interactive charts and heat maps
- **Animation Library**: Framer Motion for smooth power flow animations
- **Styling**: Tailwind CSS with custom dark blue industrial theme
- **Time-Series Data**: PostgreSQL with TimescaleDB extension in Supabase for efficient time-series storage
- **AI Integration**: Unified API service layer for multiple AI providers (DeepSeek, Moonshot, OpenAI)
- **Data Import**: CSV import functionality to handle Excel sample data conversion

## Technical Approach

### Frontend Components
- **Dashboard Layout**: Main grid layout showing 5 station overview cards
- **Station Detail View**: Drill-down panel showing 50 individual panels with metrics
- **Heat Map Component**: Color-coded visualization of panel performance
- **Animated Power Flow**: SVG-based energy flow visualization between panels and grid
- **Alert System**: Toast notifications and status indicators for threshold violations
- **Maintenance Calendar**: Schedule view for maintenance tasks and work orders
- **Historical Charts**: Time-series charts for trend analysis (400-day retention)
- **AI Insights Panel**: Display AI-generated recommendations and predictions

### Backend Services
- **Data Models**: 
  - Stations (5 records)
  - Panels (250 records, 50 per station)
  - Metrics (time-series: voltage, current, power, efficiency, temperature)
  - Weather Data (external API integration)
  - Maintenance Records
  - Alerts/Notifications
- **API Endpoints**: Supabase RLS policies for secure data access
- **Real-time Updates**: Supabase subscriptions for live dashboard updates
- **AI Service Integration**: Async background jobs for AI analysis and recommendations
- **Data Ingestion**: Batch import system for Excel data migration

### Infrastructure
- **Deployment**: Netlify with environment variables for Supabase and AI API keys
- **Database**: Supabase PostgreSQL with TimescaleDB for time-series optimization
- **Authentication**: Supabase Auth with simple email/password (no complex roles)
- **Monitoring**: Built-in Supabase monitoring and Netlify analytics
- **Backup**: Automated Supabase daily backups with 400-day retention

## Implementation Strategy

### Phase 1: Core Infrastructure (Week 1-2)
- Set up Next.js project with TypeScript and Tailwind
- Configure Supabase project and database schema
- Implement basic authentication and routing
- Create industrial dark blue theme system

### Phase 2: Data Layer & Visualization (Week 3-4)
- Build time-series data models and import Excel data
- Develop dashboard layout and station overview cards
- Implement heat map and basic chart components
- Add 10-minute auto-refresh functionality

### Phase 3: Advanced Features (Week 5-6)
- Build animated power flow visualizations
- Implement alert system and threshold monitoring
- Add maintenance scheduling and work order management
- Integrate AI services for predictive analytics

### Risk Mitigation
- **External API Dependencies**: Implement fallback mechanisms and error handling for AI services
- **Data Volume**: Use database indexing and pagination for 400-day historical data
- **Performance**: Implement caching strategies and optimize chart rendering
- **Supabase Limits**: Monitor usage and implement data archiving if needed

### Testing Approach
- Unit tests for utility functions and data processing
- Integration tests for Supabase API interactions
- E2E tests for critical user workflows (monitoring, alerts, maintenance)
- Performance testing for large dataset visualization

## Task Breakdown Preview

High-level task categories that will be created:
- [ ] **Project Setup & Infrastructure**: Next.js + Supabase configuration, deployment pipeline
- [ ] **Database Schema & Data Import**: Time-series models, Excel data migration, seeding
- [ ] **Core Dashboard UI**: Station overview, industrial theme, responsive layout
- [ ] **Panel Detail & Heat Maps**: Drill-down views, color-coded performance visualization  
- [ ] **Real-time Data & Charts**: 10-minute refresh, historical trending, time-series charts
- [ ] **Alert System & Notifications**: Threshold monitoring, visual indicators, notifications
- [ ] **Animated Visualizations**: Power flow animations, interactive elements
- [ ] **Maintenance Management**: Calendar scheduling, work orders, task tracking
- [ ] **AI Integration & Analytics**: External API integration, predictive insights, recommendations
- [ ] **Testing & Deployment**: E2E testing, performance optimization, production deployment

## Dependencies

### External Dependencies
- **Supabase Service**: Database hosting, authentication, real-time subscriptions
- **Netlify Platform**: Static site hosting with serverless functions
- **AI API Services**: DeepSeek, Moonshot, OpenAI for analytics and recommendations
- **Weather API**: External weather data for correlation analysis
- **Chart.js/D3.js**: Visualization libraries for charts and animations

### Internal Dependencies
- **Excel Sample Data**: Analysis and import of existing data format
- **Industrial Design System**: Dark blue theme specification and component library
- **AI Prompt Engineering**: Effective prompts for solar performance analysis

### Technical Dependencies
- **Next.js 14+**: Latest stable version with App Router
- **Supabase JS SDK**: Client library for database and auth
- **TimescaleDB Extension**: For efficient time-series data storage
- **TypeScript 5+**: Type definitions for all components and APIs

## Success Criteria (Technical)

### Performance Benchmarks
- Dashboard loads in < 3 seconds with 250 panels
- Charts render historical data (400 days) in < 5 seconds  
- Real-time updates refresh every 10 minutes without performance degradation
- Heat map visualization supports smooth interactions with 250+ data points

### Quality Gates
- 90%+ test coverage for critical business logic
- Zero TypeScript errors in production build
- All accessibility standards met (WCAG 2.1 AA)
- Successful deployment to Netlify with zero downtime

### Acceptance Criteria
- All 5 stations display with accurate panel-level metrics
- Alert system triggers within 30 seconds of threshold violations
- Maintenance scheduling supports calendar view and work order creation
- AI recommendations display relevant, actionable insights
- Historical data visualizations cover full 400-day retention period

## Estimated Effort

### Overall Timeline: 6-8 Weeks
- **Setup & Infrastructure**: 1-2 weeks
- **Core Functionality**: 2-3 weeks  
- **Advanced Features**: 2-3 weeks
- **Testing & Polish**: 1 week

### Resource Requirements
- 1 Full-stack developer (Next.js + Supabase experience)
- Access to Excel sample data for schema design
- Supabase Pro plan for production deployment
- AI API credits for development and testing

### Critical Path Items
1. Database schema design based on Excel data analysis
2. Time-series data optimization for 400-day retention
3. AI service integration and prompt engineering
4. Performance optimization for 250-panel visualization
5. Industrial theme implementation and animation development

## Tasks Created
- [ ] #2 - Project Setup & Infrastructure (parallel: true)
- [ ] #5 - Database Schema & Data Import (parallel: false)
- [ ] #6 - Core Dashboard UI (parallel: false)
- [ ] #4 - Panel Detail & Heat Maps (parallel: false)
- [ ] #8 - Real-time Data & Charts (parallel: true)
- [ ] #9 - Alert System & Notifications (parallel: true)
- [ ] #11 - Animated Visualizations (parallel: true)
- [ ] #3 - Maintenance Management (parallel: true)
- [ ] #7 - AI Integration & Analytics (parallel: true)
- [ ] #10 - Testing & Deployment (parallel: false)

Total tasks: 10
Parallel tasks: 6
Sequential tasks: 4
Estimated total effort: 208-264 hours (6-8 weeks)
