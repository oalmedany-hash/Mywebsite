import { Linkedin, Twitter, Mail } from 'lucide-react';

const team = [
  {
    name: 'Dr. Sarah Chen',
    role: 'Chief AI Architect',
    bio: 'Former Google AI researcher with 15+ years in machine learning and neural networks. Pioneer in ethical AI development.',
    image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
    gradient: 'from-cyan-400 to-blue-500',
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Head of Automation',
    bio: 'Ex-Tesla automation engineer who led scaling initiatives. Specialized in enterprise workflow optimization.',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
    gradient: 'from-blue-500 to-cyan-500',
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 mb-6">
            <span className="text-cyan-400 text-sm font-medium">Leadership</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Meet Our Visionaries
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Industry leaders who are shaping the future of AI automation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {team.map((member, index) => (
            <div
              key={member.name}
              className="group relative"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-3xl p-8 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20">
                <div className="relative mb-6">
                  <div className={`absolute inset-0 bg-gradient-to-br ${member.gradient} rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity`}></div>
                  <img
                    src={member.image}
                    alt={member.name}
                    className="relative w-full h-80 object-cover rounded-2xl"
                  />
                  <div className={`absolute bottom-4 left-4 right-4 bg-gradient-to-r ${member.gradient} rounded-xl p-4`}>
                    <h3 className="text-2xl font-bold text-white">{member.name}</h3>
                    <p className="text-white/90 font-medium">{member.role}</p>
                  </div>
                </div>

                <p className="text-gray-400 leading-relaxed mb-6">
                  {member.bio}
                </p>

                <div className="flex space-x-4">
                  <button className="w-10 h-10 bg-gray-700/50 rounded-full flex items-center justify-center hover:bg-cyan-500/20 hover:text-cyan-400 text-gray-400 transition-all duration-300">
                    <Linkedin className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 bg-gray-700/50 rounded-full flex items-center justify-center hover:bg-cyan-500/20 hover:text-cyan-400 text-gray-400 transition-all duration-300">
                    <Twitter className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 bg-gray-700/50 rounded-full flex items-center justify-center hover:bg-cyan-500/20 hover:text-cyan-400 text-gray-400 transition-all duration-300">
                    <Mail className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
