import { Brain, Bot, Workflow, BarChart3, Shield, Rocket } from 'lucide-react';

const services = [
  {
    icon: Brain,
    title: 'Intelligent Process Automation',
    description: 'Leverage advanced AI models to automate complex business processes and decision-making workflows.',
    color: 'from-cyan-400 to-blue-500',
  },
  {
    icon: Bot,
    title: 'Custom AI Chatbots',
    description: 'Deploy intelligent chatbots that understand context, learn from interactions, and provide 24/7 customer support.',
    color: 'from-blue-400 to-indigo-500',
  },
  {
    icon: Workflow,
    title: 'Workflow Orchestration',
    description: 'Connect your tools and automate repetitive tasks with seamless integrations across your tech stack.',
    color: 'from-cyan-500 to-teal-500',
  },
  {
    icon: BarChart3,
    title: 'Predictive Analytics',
    description: 'Make data-driven decisions with AI-powered analytics that forecast trends and identify opportunities.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption and compliance with SOC 2, GDPR, and HIPAA standards for peace of mind.',
    color: 'from-teal-400 to-cyan-500',
  },
  {
    icon: Rocket,
    title: 'Rapid Deployment',
    description: 'Go from concept to production in weeks, not months, with our proven implementation framework.',
    color: 'from-cyan-400 to-blue-600',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 mb-6">
            <span className="text-cyan-400 text-sm font-medium">Our Solutions</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Powerful AI Services
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Comprehensive automation solutions tailored to transform your business operations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
