import { Link } from "react-router-dom";
import {
  ShieldCheckIcon,
  LockClosedIcon,
  CpuChipIcon,
  CloudIcon,
  BoltIcon,
  ChartBarIcon,
  ArrowRightIcon,
  GlobeAltIcon,
  ServerIcon
} from "@heroicons/react/24/outline";

export default function LandingPage() {
  const dataFlowSteps = [
    { icon: CpuChipIcon, title: "Sensor Data", step: "Step 1", color: "teal" },
    { icon: ServerIcon, title: "ESP32 Device", step: "Step 2", color: "emerald" },
    { icon: LockClosedIcon, title: "AES Encryption", step: "Step 3", color: "teal" },
    { icon: CloudIcon, title: "Cloud Storage", step: "Step 4", color: "emerald" },
    { icon: ShieldCheckIcon, title: "Decryption", step: "Step 5", color: "teal" },
    { icon: ChartBarIcon, title: "Dashboard", step: "Step 6", color: "emerald" }
  ];

  const securityFeatures = [
    {
      icon: ShieldCheckIcon,
      title: "End-to-End Encryption",
      description: "256-bit AES encryption ensures data confidentiality from device to dashboard."
    },
    {
      icon: LockClosedIcon,
      title: "Secure Authentication",
      description: "Firebase and token-based security with multi-factor authentication."
    },
    {
      icon: GlobeAltIcon,
      title: "Cloud Reliability",
      description: "Deployed on scalable infrastructure for 24/7 reliable access."
    },
    {
      icon: BoltIcon,
      title: "Real-time Monitoring",
      description: "Instant alerts, live dashboards, and automated response systems."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/90">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                <ShieldCheckIcon className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">Smart Gateway</span>
              <span className="text-sm text-slate-500 ml-2">IoT Security Platform</span>
            </div>
            
            <div className="flex items-center gap-3">
              <Link to="/login">
                <button className="px-5 py-2 text-slate-700 font-medium hover:text-slate-900 transition-colors">
                  Sign in
                </button>
              </Link>
              <Link to="/signup">
                <button className="px-5 py-2 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 transition-colors">
                  Sign up
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-gray-50 to-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, #e5e7eb 1px, transparent 1px), linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)",
              backgroundSize: "40px 40px"
            }}
          ></div>
        </div>

        <div className="absolute top-20 left-10 w-20 h-20 bg-teal-200 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-emerald-200 rounded-full opacity-20 blur-xl"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
              Secure IoT Analytics for <br />
              <span className="text-teal-600">Smarter Healthcare</span>
            </h1>

            <p className="text-xl text-slate-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              Empowering healthcare IoT devices with encrypted, real-time data analysis and secure communication.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup">
                <button className="px-8 py-4 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-2">
                  Launch Console
                  <ArrowRightIcon className="h-5 w-5" />
                </button>
              </Link>
              <Link to="/login">
                <button className="px-8 py-4 bg-white text-teal-700 font-semibold rounded-lg border-2 border-teal-600 hover:bg-gray-50 transition-colors">
                  Secure Login
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Security Demonstration */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <ShieldCheckIcon className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-slate-900">Security Demonstration</h2>
                <p className="text-slate-600">Visual encryption flow from sensor to dashboard</p>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-xl font-semibold text-slate-800 mb-8">Data Flow Process</h3>

              <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
                {dataFlowSteps.map((step, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-24 h-24 bg-${step.color}-50 border-2 border-${step.color}-200 rounded-2xl flex flex-col items-center justify-center hover:shadow-lg transition-all`}
                      >
                        <step.icon className={`h-8 w-8 text-${step.color}-600 mb-1`} />
                        <span className={`text-xs font-semibold text-${step.color}-600`}>{step.step}</span>
                      </div>
                      <p className="text-sm font-medium text-slate-700 mt-2 text-center">{step.title}</p>
                    </div>
                    {index < dataFlowSteps.length - 1 && (
                      <ArrowRightIcon className="hidden lg:block h-6 w-6 text-gray-400" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold text-slate-800 mb-4">Before Encryption</h4>
                <div className="bg-slate-900 rounded-xl p-6 font-mono text-sm">
                  <pre className="text-emerald-400">
{`{
  "heartRate": 72,
  "spo2": 98,
  "temperature": 36.5,
  "timestamp": "2025-10-09T18:12:11Z"
}`}
                  </pre>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-slate-800 mb-4">After Encryption</h4>
                <div className="bg-slate-900 rounded-xl p-6 font-mono text-sm">
                  <pre className="text-teal-400 break-all">
a8f5f1671447496de6c998dee827116c
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Enterprise-Grade Security</h2>
              <p className="text-xl text-slate-600">Designed for healthcare and industrial IoT</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {securityFeatures.map((feature, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all">
                  <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-teal-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to secure your IoT infrastructure?
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Join leading institutions safeguarding healthcare data with Smart Gateway.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup">
              <button className="px-8 py-4 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition-colors shadow-lg">
                Start Free Trial
              </button>
            </Link>
            <Link to="/login">
              <button className="px-8 py-4 bg-slate-800 text-white font-semibold rounded-lg border border-slate-700 hover:bg-slate-700 transition-colors">
                Sign in
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
                    <ShieldCheckIcon className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-lg font-bold text-white">Smart Gateway</span>
                </div>
                <p className="text-slate-400 text-sm">
                  Secure IoT platform for healthcare and industrial applications
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold text-white mb-4">Product</h3>
                <ul className="space-y-2 text-slate-400 text-sm">
                  <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-white mb-4">Resources</h3>
                <ul className="space-y-2 text-slate-400 text-sm">
                  <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-white mb-4">Company</h3>
                <ul className="space-y-2 text-slate-400 text-sm">
                  <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-slate-800 mt-12 pt-8 text-center">
              <p className="text-slate-500 text-sm">&copy; 2025 Smart Gateway IoT. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
