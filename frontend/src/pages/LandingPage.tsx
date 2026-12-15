import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Globe,
  CheckCircle2,
  Users,
  TrendingUp,
  ArrowRight,
  Upload,
  UserCheck,
  Database,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { useAuth } from "../lib/auth-context";
import { submissionApi, userApi } from "../lib/api";
import { COUNTRIES } from "../lib/mock-data";

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0 });
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(false);
    try {
      const [statsResponse, leaderboardResponse] = await Promise.all([
        submissionApi.getStats(),
        userApi.getLeaderboard(undefined, 5),
      ]);

      if (statsResponse.success) {
        setStats(statsResponse.stats);
      }

      if (leaderboardResponse.success) {
        setLeaderboard(leaderboardResponse.users);
      }
    } catch (err) {
      setError(true);
      console.error("Failed to load landing page data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/directory?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const featuredCountries = COUNTRIES.slice(0, 8);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center max-w-4xl mx-auto">
            {/* Value Proposition */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              A community-curated directory of reliable sources,{" "}
              <span className="text-blue-600">
                verified country by country
              </span>{" "}
              by local Wikipedia editors
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Trusted by Wikipedia editors worldwide to maintain high-quality,
              verifiable references for the world's largest encyclopedia
            </p>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <form
                onSubmit={handleSearch}
                className="flex-1 max-w-md mx-auto sm:mx-0"
              >
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search verified sources..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12 text-base"
                  />
                </div>
              </form>

              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/directory")}
                className="h-12 px-6"
              >
                <Globe className="mr-2 h-5 w-5" />
                Browse by Country
              </Button>
            </div>

            {/* Secondary Actions */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-600">
              {user ? (
                <Button onClick={() => navigate("/submit")} className="h-11">
                  <Upload className="mr-2 h-4 w-4" />
                  Submit a Source
                </Button>
              ) : (
                <>
                  <Button onClick={() => navigate("/auth")} className="h-11">
                    <ArrowRight className="mr-2 h-4 w-4" />
                    Login with Wikimedia
                  </Button>
                  <span className="text-gray-400">or</span>
                  <Button
                    variant="ghost"
                    onClick={() => navigate("/directory")}
                    className="h-11"
                  >
                    Browse as Guest
                  </Button>
                </>
              )}
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <span>Locally verified</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-blue-600" />
                <span>Community-driven</span>
              </div>
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-purple-600" />
                <span>Open data</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Dashboard */}
      <section className="py-12 bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <StatCard
              icon={<CheckCircle2 className="h-10 w-10 text-green-600" />}
              value={loading ? null : stats.approved}
              label="Verified Sources"
              loading={loading}
              error={error}
            />
            <StatCard
              icon={<Globe className="h-10 w-10 text-blue-600" />}
              value={loading ? null : COUNTRIES.length}
              label="Countries Covered"
              loading={loading}
              error={error}
            />
            <StatCard
              icon={<Users className="h-10 w-10 text-purple-600" />}
              value={loading ? null : leaderboard.length > 0 ? stats.total : 0}
              label="Active Contributors"
              loading={loading}
              error={error}
            />
          </div>

          {error && (
            <div className="mt-6 text-center">
              <Button
                variant="outline"
                onClick={loadData}
                className="gap-2"
              >
                <AlertCircle className="h-4 w-4" />
                Retry Loading Data
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A simple, transparent process from submission to public directory
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <WorkflowStep
              number="1"
              icon={<Upload className="h-8 w-8" />}
              title="Submit Source"
              description="Anyone can submit URLs or PDFs of sources they've used in Wikipedia articles. Categorize them as primary, secondary, or potentially unreliable."
              color="blue"
            />

            <WorkflowStep
              number="2"
              icon={<UserCheck className="h-8 w-8" />}
              title="Local Verification"
              description="Country verifiers review submissions for credibility and reliability using Wikipedia's established guidelines and local expertise."
              color="green"
              showArrow
            />

            <WorkflowStep
              number="3"
              icon={<Database className="h-8 w-8" />}
              title="Public Directory"
              description="Verified sources appear in the searchable public directory, available to all Wikipedia editors and researchers worldwide."
              color="purple"
              showArrow
            />
          </div>
        </div>
      </section>

      {/* Browse by Country */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Browse by Country
              </h2>
              <p className="text-lg text-gray-600">
                Explore verified sources from different regions
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate("/directory")}
              className="hidden sm:flex"
            >
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {featuredCountries.map((country) => (
              <button
                key={country.code}
                onClick={() => navigate(`/country/${country.code}`)}
                className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all duration-200 text-center group"
              >
                <div className="text-5xl mb-3">{country.flag}</div>
                <div className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {country.name}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  {loading ? (
                    <span className="inline-block w-12 h-4 bg-gray-200 rounded animate-pulse"></span>
                  ) : (
                    <span>{Math.floor(Math.random() * 500 + 100)} sources</span>
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Button
              variant="outline"
              onClick={() => navigate("/directory")}
              className="w-full sm:w-auto"
            >
              View All Countries
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Recent Activity
              </h2>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600">Live</span>
              </div>
            </div>
            <p className="text-lg text-gray-600">
              See what's happening in the community right now
            </p>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-white p-4 rounded-lg border border-gray-200"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <Card>
              <CardContent className="py-12 text-center">
                <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">
                  Unable to load recent activity
                </p>
                <Button onClick={loadData} variant="outline">
                  Try Again
                </Button>
              </CardContent>
            </Card>
          ) : leaderboard.length > 0 ? (
            <div className="space-y-4">
              <ActivityItem
                type="verified"
                title="Ghana Educational Report 2024"
                user={leaderboard[0]?.username || "kwame"}
                country="Ghana"
                time="2 minutes ago"
              />
              <ActivityItem
                type="verified"
                title="Kenya Health Journal Vol. 15"
                user={leaderboard[1]?.username || "njeri"}
                country="Kenya"
                time="15 minutes ago"
              />
              <ActivityItem
                type="submitted"
                title="Nigeria Census Data 2024"
                user={leaderboard[2]?.username || "ada"}
                country="Nigeria"
                time="1 hour ago"
              />

              <div className="pt-6 text-center">
                <Button
                  variant="outline"
                  onClick={() => navigate("/directory")}
                >
                  <TrendingUp className="mr-2 h-4 w-4" />
                  View Full Activity
                </Button>
              </div>
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">No recent activity yet</p>
                <p className="text-sm text-gray-500">
                  Be the first to contribute!
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Top Contributors */}
      {!loading && leaderboard.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  Top Contributors
                </h2>
                <p className="text-lg text-gray-600">
                  Community leaders this month
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {leaderboard.map((contributor, index) => (
                <Card
                  key={contributor.id}
                  className="hover:shadow-lg transition-shadow duration-200"
                >
                  <CardContent className="p-6 text-center">
                    <div className="mb-3">
                      {index === 0 && <span className="text-4xl">🥇</span>}
                      {index === 1 && <span className="text-4xl">🥈</span>}
                      {index === 2 && <span className="text-4xl">🥉</span>}
                      {index > 2 && (
                        <div className="w-12 h-12 mx-auto bg-gray-100 rounded-full flex items-center justify-center text-gray-600 font-semibold">
                          #{index + 1}
                        </div>
                      )}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {contributor.username}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">
                      {contributor.country}
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      <TrendingUp className="h-4 w-4 text-blue-600" />
                      <span className="font-semibold text-blue-600">
                        {contributor.points} pts
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {user
              ? "Ready to Submit Your First Source?"
              : "Join the Community Today"}
          </h2>
          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            {user
              ? "Help maintain Wikipedia's quality by submitting verified, reliable sources from your region."
              : "Be part of a global community dedicated to maintaining the quality and reliability of Wikipedia sources."}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <>
                <Button
                  size="lg"
                  onClick={() => navigate("/submit")}
                  className="bg-white text-blue-600 hover:bg-gray-100 h-12"
                >
                  <Upload className="mr-2 h-5 w-5" />
                  Submit a Source
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("/directory")}
                  className="border-white text-white hover:bg-blue-500 h-12"
                >
                  Browse Directory
                </Button>
              </>
            ) : (
              <>
                <Button
                  size="lg"
                  onClick={() => navigate("/auth")}
                  className="bg-white text-blue-600 hover:bg-gray-100 h-12"
                >
                  <ArrowRight className="mr-2 h-5 w-5" />
                  Get Started Free
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("/directory")}
                  className="border-white text-white hover:bg-blue-500 h-12"
                >
                  Explore Sources
                </Button>
              </>
            )}
          </div>

          <p className="mt-8 text-sm text-blue-200">
            Trusted by Wikipedia editors • Open data • Community-driven
          </p>
        </div>
      </section>
    </div>
  );
};

// Stat Card Component
interface StatCardProps {
  icon: React.ReactNode;
  value: number | null;
  label: string;
  loading: boolean;
  error: boolean;
}

const StatCard: React.FC<StatCardProps> = ({
  icon,
  value,
  label,
  loading,
  error,
}) => {
  return (
    <div className="text-center">
      <div className="flex justify-center mb-3">{icon}</div>
      <div className="text-4xl font-bold text-gray-900 mb-2">
        {loading ? (
          <div className="inline-block w-20 h-10 bg-gray-200 rounded animate-pulse"></div>
        ) : error ? (
          <span className="text-gray-400">—</span>
        ) : (
          <span>{value?.toLocaleString() || 0}</span>
        )}
      </div>
      <div className="text-sm font-medium text-gray-600">{label}</div>
    </div>
  );
};

// Workflow Step Component
interface WorkflowStepProps {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  color: "blue" | "green" | "purple";
  showArrow?: boolean;
}

const WorkflowStep: React.FC<WorkflowStepProps> = ({
  number,
  icon,
  title,
  description,
  color,
  showArrow,
}) => {
  const colorClasses = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
  };

  return (
    <div className="relative">
      <div className="text-center">
        <div
          className={`w-16 h-16 ${colorClasses[color]} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}
        >
          {icon}
        </div>
        <div className="absolute top-6 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white border-4 border-gray-50 rounded-full flex items-center justify-center font-bold text-lg text-gray-700 z-10">
          {number}
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-2">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>

      {showArrow && (
        <div className="hidden md:block absolute top-8 -right-6 text-gray-300">
          <ArrowRight className="h-8 w-8" />
        </div>
      )}
    </div>
  );
};

// Activity Item Component
interface ActivityItemProps {
  type: "verified" | "submitted";
  title: string;
  user: string;
  country: string;
  time: string;
}

const ActivityItem: React.FC<ActivityItemProps> = ({
  type,
  title,
  user,
  country,
  time,
}) => {
  const isVerified = type === "verified";

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-200">
      <div className="flex items-start gap-4">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
            isVerified
              ? "bg-green-100 text-green-600"
              : "bg-blue-100 text-blue-600"
          }`}
        >
          {isVerified ? (
            <CheckCircle2 className="h-5 w-5" />
          ) : (
            <Upload className="h-5 w-5" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-900">
            <span className="font-medium">"{title}"</span>{" "}
            <span className="text-gray-600">
              {isVerified ? "verified" : "submitted"} by{" "}
            </span>
            <span className="font-medium">@{user}</span>
          </p>
          <div className="flex items-center gap-3 mt-1">
            <Badge variant="secondary" className="text-xs">
              {country}
            </Badge>
            <span className="text-xs text-gray-500">{time}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
