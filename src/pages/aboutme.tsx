import {
  CodeBracketIcon,
} from '@heroicons/react/24/outline'

const stats = [
  { label: 'Age', value: '20 years old' },
  { label: 'Major', value: 'Computer Science' },
  { label: 'University', value: 'Tec de Monterrey' },
  { label: 'Graduating', value: 'June 2027' },
]

const skills = [
  'Python', 'SQL', 'Swift', 'HTML', 'Tailwind CSS (COMING SOON)', 'React (COMING SOON)',
]

export default function AboutMe() {
  return (
    <div className="bg-white dark:bg-gray-900">

      {/* Hero */}
      <div className="relative isolate overflow-hidden bg-gray-900 dark:bg-gray-800 py-24 sm:py-32">
        <svg
          viewBox="0 0 1024 1024"
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -z-10 size-256 -translate-y-1/2 -translate-x-1/2 mask-[radial-gradient(closest-side,white,transparent)]"
        >
          <circle r={512} cx={512} cy={512} fill="url(#aboutme-gradient)" fillOpacity="0.5" />
          <defs>
            <radialGradient id="aboutme-gradient">
              <stop stopColor="#7775D6" />
              <stop offset={1} stopColor="#E935C1" />
            </radialGradient>
          </defs>
        </svg>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <p className="text-base font-semibold text-indigo-400 uppercase tracking-widest">About Me</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Hi, I'm Emily Castillo
          </h1>
          <p className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto">
            A Computer Science student from Guatemala, currently studying at Tec de Monterrey in Mexico.
            Passionate about building things that matter, whether it's software, art, or meaningful connections with people. I believe in learning by doing, and I'm always looking for new challenges to grow from.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-gray-50 dark:bg-gray-800 px-6 py-8 text-center">
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.label}</dt>
              <dd className="mt-2 text-lg font-semibold text-gray-900 dark:text-white">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Bio */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">My Story</h2>
          <div className="space-y-4 text-gray-600 dark:text-gray-300 text-base/7">
            <p>
              I was born and raised in Guatemala, and from a young age I was drawn to technology and problem-solving.
              I moved to Monterrey, Mexico to pursue my degree in Computer Science at Tec de Monterrey, one of the
              top universities in Latin America.
            </p>
            <p>
              I'm currently in my 6th semester, exploring areas like software development and
              web design. This personal webpage is actually one of my first projects, which I built entirely
              with React, TypeScript, and Tailwind CSS!
            </p>
            <p>
              Outside of school, I love meeting new people, hanging out with my boyfriend and friends, and finding creative ways to express myself. 
              I am both a resilient and hard working person, and I am always looking for new opportunities to learn and grow. 
              I am excited to see where my journey takes me next!
            </p>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="bg-gray-50 dark:bg-gray-800/50 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8">
            <CodeBracketIcon className="inline size-6 mr-2 text-indigo-500" />
            Technical Skills
          </h2>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-indigo-50 dark:bg-indigo-900/30 px-5 py-2 text-sm font-semibold text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-200 dark:ring-indigo-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
