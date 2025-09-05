import { formatDate } from "@/lib/utils";

export default function Home() {
  const currentDate = new Date();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-primary-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold">Solar Monitor</h1>
                <p className="text-sm text-muted-foreground">Dashboard System</p>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              {formatDate(currentDate)}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">
            Solar Monitoring Dashboard
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Welcome to your industrial-grade solar monitoring system. Monitor
            real-time performance, track energy generation, and optimize your
            solar infrastructure.
          </p>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <span className="text-accent-foreground font-semibold text-sm">
                  P
                </span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Panels</p>
                <p className="text-2xl font-bold">24</p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">A</span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-2xl font-bold">22</p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">⚡</span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Current Output</p>
                <p className="text-2xl font-bold">8.4kW</p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">%</span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Efficiency</p>
                <p className="text-2xl font-bold">87.3%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <button className="bg-primary text-primary-foreground px-4 py-3 rounded-md hover:bg-primary/90 transition-colors">
              View Dashboard
            </button>
            <button className="bg-secondary text-secondary-foreground px-4 py-3 rounded-md hover:bg-secondary/90 transition-colors">
              System Status
            </button>
            <button className="bg-accent text-accent-foreground px-4 py-3 rounded-md hover:bg-accent/90 transition-colors">
              Generate Report
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-12">
        <div className="container mx-auto px-6 py-4">
          <div className="text-center text-sm text-muted-foreground">
            <p>
              Solar Monitoring Dashboard v1.0 | Built with Next.js 15 &
              TypeScript
            </p>
            <p className="mt-1">Industrial Dark Blue Theme Active</p>
          </div>
        </div>
      </footer>
    </div>
  );
}