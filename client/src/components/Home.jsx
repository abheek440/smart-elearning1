import React from 'react'
import { Link } from 'react-router-dom'

const FEATURES = [
  { icon: '🤖', title: 'AI Tutor', desc: 'Get instant answers and personalised explanations from your AI tutor, available 24/7.' },
  { icon: '🎥', title: 'HD Video Lessons', desc: 'Stream expert-recorded lessons at your own pace with auto-saved progress across devices.' },
  { icon: '📝', title: 'Smart Quizzes', desc: 'AI-generated quizzes that adapt to your level and reinforce exactly what you need.' },
  { icon: '🏆', title: 'Certificates', desc: 'Earn verified certificates on completion — shareable on LinkedIn in one click.' },
  { icon: '🎯', title: 'Learning Paths', desc: 'Our AI maps your goals and experience to the perfect personalised roadmap.' },
  { icon: '👨‍🏫', title: 'Live Classes', desc: 'Join real-time sessions with expert instructors and ask questions on the spot.' },
]

const STATS = [
  { value: '10K+', label: 'Students'},
  { value: '500+', label: 'Courses' },
  { value: '98%',  label: 'Success Rate'},
  { value: '24/7', label: 'AI Support'},
]

const TESTIMONIALS = [
  { name: 'Priya S.',  role: 'Software Engineer', text: 'The AI tutor explained in minutes what I struggled with for months. Best platform ever!',   stars: 5 },
  { name: 'Rahul M.',  role: 'Data Analyst', text: 'Completed Python in 3 weeks and got a job offer. The certificate made a real difference.',    stars: 5 },
  { name: 'Ananya I.', role: 'UX Designer', text: 'Live classes + 24/7 AI support — that combination is absolutely unbeatable.',                 stars: 5 },
]

const Home = () => {
  return (
    <div>

      
      <section
        className='min-h-screen flex items-center'
        style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 45%, #6d28d9 100%)' }}
      >
        <div className='max-w-7xl mx-auto px-6 lg:px-10 py-20 w-full'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-14 items-center'>

            
            <div className='text-white'>
              <span className='inline-block text-xs font-bold tracking-[0.25em] uppercase
                               text-blue-200 bg-white/10 px-4 py-1.5 rounded-full mb-6'>
                AI-Powered Learning Platform
              </span>
              <h1 className='text-5xl lg:text-6xl font-extrabold leading-tight mb-6'>
                Learn Smarter.<br />
                <span className='text-yellow-300'>Grow Faster.</span>
              </h1>
              <p className='text-blue-100 text-base leading-relaxed max-w-lg mb-10'>
                The new e-learning experience is beautifully designed and AI-augmented. Expert courses, an always-on AI tutor, live classes, and personalised recommendations — all in one platform. Stay tuned to see more
              </p>
              <div className='flex flex-wrap gap-4'>
                <Link
                  to='/service'
                  className='px-8 py-3.5 bg-white text-blue-700 font-bold rounded-xl
                             hover:bg-blue-50 transition-colors shadow-lg'
                >
                  Get Started Free
                </Link>
                <Link
                  to='/about'
                  className='px-8 py-3.5 border-2 border-white/60 text-white font-bold
                             rounded-xl hover:bg-white/10 transition-colors'
                >
                  Learn More
                </Link>
              </div>
            </div>

            
            <div>
              <div className='bg-white rounded-2xl shadow-2xl p-8 lg:p-10'>

                <div className='flex items-center gap-3 mb-5'>
                  <div className='w-8 h-1.5 rounded-full bg-indigo-600' />
                  <h2 className='text-xl font-bold text-gray-900'>AI Learning Dashboard</h2>
                </div>

                <p className='text-gray-600 text-sm leading-relaxed mb-4'>
                  Centralised hub to manage{' '}
                  <span className='text-blue-600 font-semibold'>
                    courses, progress, and AI tutor sessions
                  </span>{' '}
                  — built for students, instructors, and enterprises.
                </p>
                <p className='text-gray-500 text-sm leading-relaxed mb-8'>
                  Leverage real-time analytics, AI-generated quizzes, and{' '}
                  <strong className='text-gray-700'>smart course recommendations</strong>{' '}
                  to accelerate your learning journey.
                </p>

                
                <div className='grid grid-cols-3 gap-4 pt-6 border-t border-gray-100'>
                  {[
                    { value: '24/7',  label: 'AI SUPPORT'   },
                    { value: '500+',  label: 'COURSES'       },
                    { value: '98.6%', label: 'SUCCESS RATE' },
                  ].map((s) => (
                    <div key={s.label} className='text-center'>
                      <p className='text-2xl font-extrabold text-indigo-600'>{s.value}</p>
                      <p className='text-xs text-gray-400 font-semibold tracking-wide mt-1'>
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      
      <section className='bg-white py-10 border-b border-gray-100'>
        <div className='max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center'>
          {STATS.map((s) => (
            <div key={s.label}>
              <p className='text-3xl font-extrabold text-indigo-600'>{s.value}</p>
              <p className='text-sm text-gray-400 mt-1'>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      
      <section className='py-20 bg-gray-50'>
        <div className='max-w-7xl mx-auto px-6 lg:px-10'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl font-extrabold text-gray-900 mb-3'>
              Everything You Need to Succeed
            </h2>
            <p className='text-gray-500 text-sm max-w-xl mx-auto'>
              A complete AI-powered ecosystem — courses, tutoring, quizzes,
              and certificates all in one place.
            </p>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className='bg-white rounded-xl p-6 shadow-sm border border-gray-100
                           hover:shadow-md hover:-translate-y-0.5 transition-all'
              >
                <div className='text-3xl mb-3'>{f.icon}</div>
                <h3 className='font-semibold text-gray-900 mb-1'>{f.title}</h3>
                <p className='text-sm text-gray-500 leading-relaxed'>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section
        className='py-20 text-white text-center'
        style={{ background: 'linear-gradient(90deg, #2563eb 0%, #6d28d9 100%)' }}
      >
        <div className='max-w-2xl mx-auto px-6'>
          <h2 className='text-4xl font-extrabold mb-4'>
            Start Learning Today — It's Free
          </h2>
          <p className='text-blue-100 text-base mb-8'>
            Join over 10,000 students already learning smarter.
          </p>
          <Link
            to='/service'
            className='px-10 py-3.5 bg-white text-blue-700 font-bold rounded-xl
                       hover:bg-blue-50 transition-colors shadow-lg inline-block'
          >
            Browse Courses →
          </Link>
        </div>
      </section>

    </div>
  )
}

export default Home
