import Image from 'next/image'

// Component data - you can expand this with more components
const components = [
  { id: 1, name: 'Command Palette 2', day: 110, isNew: true },
  { id: 2, name: 'Social Media Post 2', day: 109, isNew: true },
  { id: 3, name: 'Verification Modal', day: 108, isNew: true },
  { id: 4, name: 'Activity Feed', day: 107, isNew: true },
  { id: 5, name: 'Kanban Board List 2', day: 106, isNew: true },
  { id: 6, name: 'Laptop Device Mockup', day: 105, isNew: true },
  { id: 7, name: 'Review Box 3', day: 104, isNew: true },
  { id: 8, name: 'Task Management Card', day: 103, isNew: true },
  { id: 9, name: 'Payment Method Card', day: 102, isNew: false },
  { id: 10, name: 'Property Listing Card', day: 101, isNew: false },
  { id: 11, name: 'Modern Story Card 3', day: 100, isNew: false },
  { id: 12, name: 'Success Modal', day: 99, isNew: false },
  { id: 13, name: 'Blog Posts List 2', day: 98, isNew: false },
  { id: 14, name: 'Calendar Event List', day: 97, isNew: false },
  { id: 15, name: 'Contact List', day: 96, isNew: false },
  { id: 16, name: 'Product Card with Rating', day: 95, isNew: false },
  { id: 17, name: 'Mini Calendar', day: 94, isNew: false },
  { id: 18, name: 'Confirmation Modal', day: 93, isNew: false },
  { id: 19, name: 'Social Media Profile', day: 92, isNew: false },
  { id: 20, name: 'Modern Story Card 2', day: 91, isNew: false },
  { id: 21, name: 'Timeline with Icons Alternate', day: 90, isNew: false },
  { id: 22, name: 'AI Prompt Box 2', day: 89, isNew: false },
  { id: 23, name: 'Onboarding Steps', day: 88, isNew: false },
  { id: 24, name: 'Empty State 2', day: 87, isNew: false },
  { id: 25, name: 'Social Media Post', day: 86, isNew: false },
  { id: 26, name: 'CTA Card with Features', day: 85, isNew: false },
  { id: 27, name: 'Freelancer Card', day: 84, isNew: false },
  { id: 28, name: 'CTA Card', day: 83, isNew: false },
  { id: 29, name: 'Experience Card', day: 82, isNew: false },
  { id: 30, name: 'Flight Card', day: 81, isNew: false }
]

export default function Home () {
  return (
    <div className='min-h-screen bg-white dark:bg-zinc-900'>
      {/* Header */}
      <header className='border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 sticky top-0 z-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex items-center justify-between h-16'>
            <div className='flex items-center'>
              <h1 className='text-2xl font-bold text-zinc-900 dark:text-white'>
                taildrops
              </h1>
            </div>
            <nav className='hidden md:flex items-center gap-6'>
              <a
                href='#how-to-use'
                className='text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors'
              >
                How to use
              </a>
              <a
                href='#license'
                className='text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors'
              >
                License
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24'>
        <div className='text-center max-w-3xl mx-auto'>
          <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-white mb-6'>
            Beautifully crafted, completely free Tailwind CSS UI components and
            code snippets
          </h2>
          <p className='text-xl text-zinc-600 dark:text-zinc-400 mb-8'>
            Looking for free polished Tailwind components? You're in the right
            place! Learn, get inspired, customize them and start building your
            next project!
          </p>
        </div>
      </section>

      {/* Components Grid */}
      <section className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
          {components.map(component => (
            <a
              key={component.id}
              href={`#${component.name.toLowerCase().replace(/\s+/g, '-')}`}
              className='group relative bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg p-6 hover:border-zinc-300 dark:hover:border-zinc-600 transition-all hover:shadow-lg'
            >
              {component.isNew && (
                <span className='absolute top-4 right-4 bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded'>
                  New!
                </span>
              )}
              <div className='mb-2'>
                <h3 className='text-lg font-semibold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors'>
                  {component.name}
                </h3>
              </div>
              <p className='text-sm text-zinc-500 dark:text-zinc-400'>
                Day {component.day}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className='bg-zinc-50 dark:bg-zinc-800 py-16'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <h3 className='text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-4'>
            Be the first to access new snippets & also unlock 15+ free Tailwind
            CSS templates.
          </h3>
          <p className='text-lg text-zinc-600 dark:text-zinc-400 mb-8'>
            Join our pixelcave newsletter today, and we'll send you a custom UI
            Design Kit — just for you!
          </p>
          <form className='flex flex-col sm:flex-row gap-4 max-w-md mx-auto'>
            <input
              type='email'
              placeholder='Enter your email'
              className='flex-1 px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400'
            />
            <button
              type='submit'
              className='px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors'
            >
              Subscribe Now!
            </button>
          </form>
          <p className='text-sm text-zinc-500 dark:text-zinc-400 mt-4'>
            No spam ever, unsubscribe at any time.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className='border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-8'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col md:flex-row justify-between items-center gap-4'>
            <p className='text-sm text-zinc-600 dark:text-zinc-400'>
              taildrops © {new Date().getFullYear()}
            </p>
            <p className='text-sm text-zinc-600 dark:text-zinc-400'>
              Crafted with by pixelcave
            </p>
            <p className='text-sm text-zinc-600 dark:text-zinc-400'>
              Designed with Tailkit
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
