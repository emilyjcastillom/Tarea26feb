import img1 from "../images/interest1.jpeg"
import img2 from "../images/interest2.jpeg"
import img3 from "../images/interest3.jpeg"
const posts = [
  {
    id: 1,
    title: 'Hangout with my loved ones',
    description:
      'Whether it is going out to eat, going to the movies, or just hanging out at home, I love spending time with my family and friends. I am very close to my loved ones and I enjoy spending time with them whenever I can.',
    date: 'Mar 16, 2020',
    datetime: '2020-03-16',
    category: { title: 'Social'},
    image: img1,
  },
  {
    id: 2,
    title: 'Sports Climbing',
    description: 'I have been climbing for about a year and a half now and I really enjoy it. It is a great way to stay active and it is also a lot of fun. I enjoy the challenge of climbing and I also enjoy the social aspect of it, as I have made many friends through climbing.',
    date: 'Sep 14, 2025',
    datetime: '2020-03-10',
    category: { title: 'Sports'},
    image: img2,
  },
  {
    id: 3,
    title: 'Embroidery',
    description:
      'I started embroidery on September 2025 as a way to learn a new skill. I really enjoy it and I find it very relaxing. I also enjoy the creative aspect of it, as I can create whatever design I want.',
    date: 'Sep 17, 2025',
    datetime: '2020-02-12',
    category: { title: 'Artistic'},
    image: img3,
  },
]
export default function Interests() {
  return (
    <div className="bg-gray-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            My interests
          </h2>
          <p className="mt-10 text-lg text-gray-300">
            What I enjoy doing on my free time.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-700 pt-10 sm:mt-16 sm:pt-16 lg:max-w-none lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex max-w-xl flex-col items-start"
            >
              <div className="w-full overflow-hidden rounded-2xl">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="mt-4 flex items-center gap-x-4 text-xs">
                <time dateTime={post.datetime} className="text-gray-400">
                  {post.date}
                </time>
                <a
                  className="rounded-full bg-gray-800/60 px-3 py-1.5 font-medium text-gray-300 hover:bg-gray-800"
                >
                  {post.category.title}
                </a>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-white">
                <a>{post.title}</a>
              </h3>
              <p className="mt-3 line-clamp-3 text-sm text-gray-400">
                {post.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}