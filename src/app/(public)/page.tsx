import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';
import { staticEventRepository } from '@/modules/events';
import { staticPublicCourseRepository } from '@/modules/learning';
import { serviceTimes, staticMinistryRepository } from '@/modules/public-site';
import { staticSermonRepository } from '@/modules/sermons';

export default async function HomePage() {
  const [ministries, sermons, events, courses] = await Promise.all([
    staticMinistryRepository.listFeatured(3),
    staticSermonRepository.listLatest(2),
    staticEventRepository.listFeatured(undefined, 2),
    staticPublicCourseRepository.listFeatured(2),
  ]);
  const service = serviceTimes[0];

  return (
    <>
      <section className="home-hero">
        <Image
          src="/images/brand/ecclesia-hero.png"
          alt=""
          fill
          priority
          quality={86}
          sizes="100vw"
          className="home-hero-image"
        />
        <div className="home-hero-shade" />
        <Container className="home-hero-inner">
          <div className="home-hero-copy">
            <p className="home-kicker reveal-up">
              Ecclesia Kingdom Community · Cape Town
            </p>
            <h1 className="home-title reveal-up">
              A place to <em>belong.</em>
            </h1>
            <p className="home-intro reveal-up-delay">
              Prepared for Eternity. On Earth as it is in Heaven.
            </p>
            <div className="reveal-up-delay mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/plan-your-visit">Plan your visit</ButtonLink>
              <ButtonLink href="/about" variant="light">
                Discover our story
              </ButtonLink>
            </div>
          </div>
          <aside
            className="home-service-card"
            aria-label="Sunday service summary"
          >
            <p>Sunday gathering</p>
            <strong>{service?.startTime}</strong>
            <span>
              {service?.locationName}
              <br />
              Klipfontein Road, Athlone
            </span>
            <Link href="/service-times">
              Service details <span aria-hidden="true">↗</span>
            </Link>
          </aside>
        </Container>
        <a className="home-scroll" href="#welcome">
          <span>Discover Ecclesia</span>
          <i aria-hidden="true" />
        </a>
      </section>

      <section id="welcome" className="home-manifesto">
        <Container>
          <p className="home-kicker text-brand-primary">You are welcome here</p>
          <h2>
            Faith for every day.
            <br />
            <span>Community for every season.</span>
          </h2>
          <p>
            We are a multicultural church growing together in worship, purpose
            and a life shaped by the Father.
          </p>
        </Container>
      </section>

      <section className="home-story">
        <div className="home-story-image">
          <Image
            src="/images/brand/ecclesia-hero.png"
            alt=""
            fill
            sizes="(max-width: 900px) 100vw, 55vw"
            className="object-cover object-[68%_center]"
          />
        </div>
        <div className="home-story-copy">
          <p className="home-kicker">This is Ecclesia</p>
          <h2>Prepared for Eternity.</h2>
          <p>
            Since 2010, Ecclesia has carried an apostolic mandate to raise a
            generation of worshippers who worship the Father in Spirit and in
            Truth.
          </p>
          <ButtonLink href="/about" variant="secondary">
            Meet our community
          </ButtonLink>
        </div>
      </section>

      <Container className="py-16 sm:py-24">
        <PlaceholderNotice />
      </Container>

      <section className="home-pathways">
        <Container>
          <div className="home-section-head">
            <div>
              <p className="home-kicker">Find your place</p>
              <h2>
                Life is better
                <br />
                together.
              </h2>
            </div>
            <p>
              Spaces to connect, serve and grow—whatever your age or season.
            </p>
          </div>
          <div className="home-pathway-list">
            {ministries.map((item, index) => (
              <Link href={`/ministries/${item.slug}`} key={item.id}>
                <span>0{index + 1}</span>
                <strong>{item.name}</strong>
                <p>{item.summary}</p>
                <i aria-hidden="true">↗</i>
              </Link>
            ))}
          </div>
          <ButtonLink className="mt-10" href="/ministries" variant="light">
            Explore all ministries
          </ButtonLink>
        </Container>
      </section>

      <section className="home-sermons">
        <Container>
          <div className="home-section-head">
            <div>
              <p className="home-kicker text-brand-primary">Latest messages</p>
              <h2>
                Truth that
                <br />
                travels with you.
              </h2>
            </div>
            <ButtonLink href="/sermons" variant="secondary">
              All sermons
            </ButtonLink>
          </div>
          <div className="home-sermon-grid">
            {sermons.map((item, index) => (
              <article key={item.id}>
                <span className="home-sermon-number">0{index + 1}</span>
                <p>{item.scriptureReference}</p>
                <h3>
                  <Link href={`/sermons/${item.slug}`}>{item.title}</Link>
                </h3>
                <div>
                  <span>{item.speakerLabel}</span>
                  <span aria-hidden="true">Read message →</span>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="home-events">
        <Container>
          <p className="home-kicker">What’s happening</p>
          <div className="home-events-title">
            <h2>
              Come and
              <br />
              be part of it.
            </h2>
            <ButtonLink href="/events" variant="light">
              View all events
            </ButtonLink>
          </div>
          <div className="home-event-list">
            {events.map((item) => (
              <article key={item.id}>
                <div>
                  <p>Upcoming gathering</p>
                  <h3>
                    <Link href={`/events/${item.slug}`}>{item.title}</Link>
                  </h3>
                </div>
                <p>{item.summary}</p>
                <span aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="home-courses">
        <Container>
          <div className="home-section-head">
            <div>
              <p className="home-kicker text-brand-primary">Grow in faith</p>
              <h2>
                Take your
                <br />
                next step.
              </h2>
            </div>
            <p>
              Explore simple pathways designed to help you build strong
              foundations and grow alongside others.
            </p>
          </div>
          <div className="home-course-grid">
            {courses.map((course, index) => (
              <article key={course.id}>
                <span aria-hidden="true">0{index + 1}</span>
                <h3>
                  <Link href={`/courses/${course.slug}`}>{course.title}</Link>
                </h3>
                <p>{course.summary}</p>
                <span className="home-course-link" aria-hidden="true">
                  Explore course →
                </span>
              </article>
            ))}
          </div>
          <ButtonLink className="mt-10" href="/courses" variant="secondary">
            View all courses
          </ButtonLink>
        </Container>
      </section>

      <section className="home-visit">
        <Container>
          <div>
            <p className="home-kicker text-brand-primary">Your first Sunday</p>
            <h2>
              Come as you are.
              <br />
              <span>Leave encouraged.</span>
            </h2>
            <p>
              Everything you need to know about parking, children, what to wear
              and what your first visit will feel like.
            </p>
            <ButtonLink href="/plan-your-visit">Plan your visit</ButtonLink>
          </div>
          <dl>
            <div>
              <dt>When</dt>
              <dd>Sunday · {service?.startTime}</dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>
                {service?.locationName}
                <br />
                Klipfontein Road, Athlone
              </dd>
            </div>
            <div>
              <dt>Questions</dt>
              <dd>
                <a href="mailto:info@ecclesia.org.za">info@ecclesia.org.za</a>
              </dd>
            </div>
          </dl>
        </Container>
      </section>
    </>
  );
}
