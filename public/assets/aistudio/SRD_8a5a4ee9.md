# REBEL Spoken English Website
## Software Requirements Document (SRD)

| Field | Details |
|---|---|
| Project name | REBEL Spoken English Website |
| Client / Brand | REBEL Spoken English |
| Director / Instructor | Kanhaiya Sir |
| Document | Software Requirements Document |
| Version | 1.1 |
| Project type | Premium Educational Website |
| Platform | Responsive Web Application |
| Current delivery phase | Frontend-first (Version 1.0) |
| Status | Requirements baseline |

---

## 1. Introduction

### 1.1 Purpose

This document defines the functional, non-functional, visual, technical and future-expansion requirements for the REBEL Spoken English website. It is intended for the client, designers, frontend developers, testers and any future backend developers.

### 1.2 Project overview

REBEL Spoken English is an educational institute and learning brand focused on:

- Spoken English
- Communication skills
- Personality development
- Interview preparation
- Confidence building

The website will create a premium digital presence for the institute. It should feel like a modern EdTech platform rather than a traditional coaching-centre website.

### 1.3 Product vision

Create a premium, trustworthy and engaging online experience that helps visitors understand the institute, explore learning options, build confidence in the teaching brand and contact REBEL easily.

The intended visitor journey is:

**Curiosity → Trust → Interest → Enquiry / Action**

### 1.4 Project goals

1. Build a strong online presence for REBEL Spoken English.
2. Present Kanhaiya Sir and the institute clearly.
3. Showcase courses, live classes, books and learning resources.
4. Explain the learning benefits through concise, visual content.
5. Encourage course enquiries through WhatsApp.
6. Direct book buyers to the relevant Amazon product page.
7. Display course growth and completion information through a visual chart.
8. Deliver a responsive, accessible and fast frontend.
9. Keep the application architecture ready for future backend integration.

### 1.5 Success criteria

The website will be considered successful when it:

- Communicates the REBEL identity clearly.
- Looks professional and trustworthy on desktop and mobile.
- Makes the main pages and course information easy to find.
- Provides working course enquiry and book purchase actions when real destination details are configured.
- Shows the course growth chart without presenting placeholder values as real institute results.
- Uses replaceable images and editable content data.
- Has reusable components and a structure that can be extended with APIs later.

---

## 2. Scope

### 2.1 Version 1.0 — In scope

Version 1.0 is a frontend-only website. It includes:

- Responsive navigation and footer.
- Home page.
- About page.
- Courses listing page.
- Course details page or reusable course details route.
- Live Classes page.
- Course Progress / Growth section or page.
- Study Materials page.
- Books page.
- Contact page.
- Help / FAQ section or page.
- WhatsApp enquiry links with pre-filled messages.
- Amazon book links that open in a new tab.
- Course growth line chart using clearly labelled sample/demo data until verified institute data is supplied.
- Replaceable image placeholders.
- Reusable UI components and centralised content/configuration.
- Basic frontend form validation and user feedback.
- Responsive layouts, accessibility basics and restrained animations.

### 2.2 Out of scope for Version 1.0

The following must not be represented as live, working backend functionality in this release:

- User registration and login.
- Student accounts and personal dashboards.
- Real-time student progress synchronisation.
- Admin panel or content management.
- Backend database and API services.
- Online payment processing.
- Protected course video delivery.
- Assignment submission and grading.
- Automated email/SMS notifications.
- Real enrolment processing or payment confirmation.

These may be implemented in later phases.

### 2.3 Future scope

The architecture should allow future development of:

- Node.js and Express backend.
- MongoDB database.
- REST API integration.
- Authentication and role-based access.
- Student dashboard.
- Learning Management System (LMS).
- Course, lesson, assignment and test management.
- Admin dashboard.
- Student and enquiry management.
- Payment gateway integration.
- Dynamic course and book management.
- Real student/course progress analytics.

---

## 3. Target users and user needs

### 3.1 School and college students

Needs:
- Improve spoken English and confidence.
- Understand course options and duration.
- Access practice material and learning resources.

### 3.2 Job seekers and interview candidates

Needs:
- Improve interview communication.
- Practise speaking and presentation.
- Find relevant course information and enquire.

### 3.3 Working professionals

Needs:
- Improve workplace communication.
- Build presentation and interpersonal skills.
- Quickly understand class formats and available programmes.

### 3.4 Competitive-exam aspirants

Needs:
- Improve English communication and vocabulary.
- Find relevant learning resources.
- Contact the institute for course guidance.

### 3.5 Parents

Needs:
- Understand the institute and instructor.
- Find trustworthy, accurate information.
- Contact the institute easily.

### 3.6 Existing students

Needs:
- Find live-class information.
- Access study materials and books.
- View institute learning updates and course information.

---

## 4. User journeys

### 4.1 New visitor

1. Opens the Home page.
2. Understands the institute's offering from the hero section.
3. Views learning benefits and course highlights.
4. Reads the About / instructor information.
5. Opens a course or FAQ.
6. Starts a WhatsApp enquiry.

### 4.2 Career-focused learner

1. Opens Home or Courses.
2. Reviews communication and interview-related benefits.
3. Opens a relevant course details page.
4. Checks curriculum, learning method and duration when supplied.
5. Clicks the enquiry / enrol CTA.
6. WhatsApp opens with a course-specific message.

### 4.3 Existing student

1. Opens the website.
2. Navigates to Live Classes or Study Materials.
3. Opens the available resource or demo link.
4. Visits Books if they need a recommended book.

### 4.4 Book visitor

1. Opens Books.
2. Views the book cover, title and short description.
3. Clicks **Buy Now**.
4. The configured Amazon product page opens in a new browser tab.

---

## 5. Information architecture and pages

### 5.1 Global navigation

Main navigation should provide access to:

- Home
- About
- Courses
- Live Classes
- Course Growth
- Study Materials
- Books
- Contact

FAQ may be a dedicated page or a clearly accessible section. The navigation should remain uncluttered and adapt to a mobile menu.

### 5.2 Home page

**Purpose:** Create a strong first impression and guide visitors towards courses or enquiries.

Recommended section order:

1. Sticky navigation.
2. Hero section.
3. Learning benefits.
4. Popular courses.
5. Why Choose REBEL.
6. Instructor introduction.
7. Learning activity gallery.
8. Course growth highlight.
9. Student testimonials, only when verified content is provided.
10. FAQ preview.
11. Final WhatsApp CTA.
12. Footer.

Hero requirements:
- Split-screen or similarly clear visual layout.
- Short heading (maximum 8 words).
- Description limited to approximately two lines.
- No more than two prominent CTA buttons.
- Instructor image placeholder.
- Animated gradient / abstract visual elements.
- Primary CTA: Start Learning.
- Secondary CTA: Explore Courses or Watch Demo.

### 5.3 About page

**Purpose:** Build trust and explain the institute.

Sections:
- About REBEL.
- Institute story.
- Mission and vision.
- Teaching philosophy.
- Kanhaiya Sir profile.
- Verified achievements or milestones.
- CTA to explore courses or contact the institute.

Keep the instructor introduction concise. Do not invent qualifications, awards, experience, student counts or achievements.

### 5.4 Courses page

**Purpose:** Help visitors discover learning programmes.

Each course card should support:
- Replaceable course image.
- Course title.
- Short benefit.
- Level, if provided.
- Duration, if provided.
- View Details action.
- Enquire / Join action.

Course listing should be data-driven so new courses can be added without rebuilding the card layout.

### 5.5 Course details page

Each course details view should support:
- Course title and visual.
- Short overview.
- Intended learner / level, if known.
- Learning outcomes.
- Topics or curriculum.
- Teaching methodology.
- Duration and schedule, when supplied.
- Course timeline.
- Related FAQ.
- WhatsApp enquiry CTA.

Do not invent course fees, schedules, duration, syllabus or guarantees. Use clearly marked editable placeholders or omit unknown fields.

### 5.6 Live Classes page

Include:
- Online class information.
- Offline class information, if applicable.
- Demo lesson/video cards.
- Class format and schedule only when confirmed.
- Enquiry CTA.

A demo card should open its configured video destination. If no URL exists, show a non-clickable “Coming Soon” state rather than a broken link.

### 5.7 Course Progress / Growth page or section

**Purpose:** Present institute-level course growth and completion trends visually.

Requirements:
- Use a responsive line chart.
- Support monthly, yearly and all-time views when the underlying dataset supports those filters.
- Provide a concise chart title and clear axis labels.
- Include compact summary cards where verified data exists.
- Keep chart data in a separate data module so it can later be replaced by API responses.
- Clearly label demonstration values as **Sample Data** until actual institute figures are supplied.
- Never fabricate student counts, course completion rates, growth percentages or historical performance.
- Explain what the chart measures (for example, courses completed or course completion trend) so visitors do not confuse institute-level figures with an individual student's progress.
- Do not imply that a visitor's personal progress is being tracked in Version 1.0.

### 5.8 Study Materials page

Include:
- Resource categories.
- Notes and practice material cards.
- Resource title and short description.
- Access / view / download action only when a valid destination is configured.
- Search or category filters may be included where useful.

If a resource URL or file is not yet available, show a clear “Coming Soon” state.

### 5.9 Books page

Each book card should support:
- Replaceable cover image.
- Book title.
- Author, if confirmed.
- Short description.
- Optional category.
- Buy Now button.

Purchase behaviour:
- Each book has its own configurable Amazon product URL.
- Clicking Buy Now opens that URL in a new tab.
- Use safe external-link attributes: `target="_blank"` and `rel="noopener noreferrer"`.
- Do not invent Amazon URLs. If a real URL has not been supplied, disable the purchase action or display “Link Coming Soon”.

### 5.10 Contact page

Include:
- Confirmed phone / WhatsApp details.
- Email and address only if supplied.
- Enquiry form with name, phone/email, course of interest and message fields as appropriate.
- WhatsApp CTA.
- Map or social links only when valid destinations are supplied.

Frontend form behaviour:
- Validate required fields.
- Show clear success/error feedback.
- In Version 1.0, do not claim that a form has been stored or delivered to a server.
- The form may prepare an enquiry message for WhatsApp or show a frontend-only confirmation explaining the next step.
- Keep the form submission handler isolated so it can later call an API.

### 5.11 Help / FAQ

Use an accordion interface with categories such as:
- Courses
- Fees
- Classes
- Books
- Enrollment

Only publish confirmed answers. Do not invent policies or fees.

---

## 6. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The site shall provide responsive global navigation. | Must |
| FR-02 | The site shall provide Home, About, Courses, Live Classes, Materials, Books and Contact destinations. | Must |
| FR-03 | Visitors shall be able to view course cards and course details. | Must |
| FR-04 | Course enquiry actions shall open WhatsApp with a pre-filled message. | Must |
| FR-05 | The WhatsApp number shall be configurable from one central location. | Must |
| FR-06 | Book cards shall display replaceable covers and book information. | Must |
| FR-07 | A configured Buy Now action shall open the book's Amazon URL in a new tab. | Must |
| FR-08 | Missing Amazon URLs shall not produce broken or fabricated links. | Must |
| FR-09 | The site shall display a responsive course growth/completion line chart. | Must |
| FR-10 | Demo chart values shall be visibly identified as sample data. | Must |
| FR-11 | Images shall be replaceable through organised assets and/or central configuration. | Must |
| FR-12 | FAQ questions shall expand and collapse accessibly. | Should |
| FR-13 | Testimonials shall only use authentic, approved review content. | Must |
| FR-14 | Statistics shall only display verified values or clearly labelled placeholders. | Must |
| FR-15 | Demo video and material links shall work only when valid URLs are configured. | Must |
| FR-16 | Contact form shall validate input and provide honest frontend feedback. | Must |
| FR-17 | Reusable components and data modules shall support future API integration. | Must |
| FR-18 | Animations shall respect reduced-motion preferences. | Should |

---

## 7. Visual design and brand requirements

### 7.1 Design direction

The website should use a premium, modern, minimal and student-focused EdTech/SaaS visual language.

Use:
- Dark surfaces.
- Bold, readable typography.
- Strong visual hierarchy.
- Glassmorphism in moderation.
- Soft shadows and controlled glow.
- Rounded cards and buttons.
- Smooth gradients.
- Image-led storytelling.
- Generous spacing.

Avoid:
- Crowded layouts.
- Long paragraphs.
- Too many competing gradients.
- Excessive animation.
- Unverified marketing claims.
- Large blocks of decorative text.

### 7.2 Official updated colour palette

The following palette is the current approved palette and supersedes the older purple/pink palette in the initial draft requirements.

```css
:root {
  --primary: #102D91;
  --red: #F00016;
  --pink: #C00072;
  --purple: #650080;
  --yellow: #FFD900;
  --white: #FFFFFF;
  --dark: #101014;

  --hero-gradient: linear-gradient(
    115deg,
    #F00016,
    #C00072,
    #650080,
    #102D91
  );
}
```

Usage guidance:
- `--dark`: main page background.
- `--white`: primary text and high-contrast content.
- `--primary`: primary buttons, selected states and key interface elements.
- `--red`, `--pink`, `--purple`: gradient accents, hero visuals, CTA surfaces and highlights.
- `--yellow`: sparing emphasis for badges, small highlights and selected icons.
- Use subtle transparent white borders and dark translucent surfaces where needed, without introducing a competing colour palette.
- Maintain readable contrast, especially for text placed over gradients.

### 7.3 Typography

- Headings: Poppins or Manrope, bold weights.
- Body: Inter, regular to medium weights.
- Headings should be confident and concise.
- Body text should remain readable and short.

### 7.4 Content limits

- Hero heading: maximum 8 words.
- Hero description: approximately 2 lines.
- Cards: maximum 15 words where practical.
- Buttons: 2–3 words.
- Instructor biography: maximum 100 words.
- Avoid long explanatory paragraphs; use icons, cards, images and visual timelines.

### 7.5 Component styling

- Cards: glass effect, rounded corners, soft shadow and restrained hover lift.
- Suggested card radius: 24px.
- Buttons: clear primary and secondary hierarchy.
- Icons: Lucide React outline icons.
- Inputs: clear labels, focus state and validation feedback.

---

## 8. Image and asset requirements

### 8.1 Required image categories

- Kanhaiya Sir / instructor photographs.
- Student learning activities.
- Classroom / group discussion / debate visuals.
- Course visuals.
- Book covers.
- Brand logo.

### 8.2 Replaceable image strategy

- Keep images in an organised public assets directory.
- Use descriptive filenames.
- Keep image paths in a central configuration or data module where practical.
- Use local placeholder assets or neutral placeholders until approved photographs are supplied.
- Avoid hard-coding the same image path across multiple components.
- Add meaningful alt text.
- Use responsive image sizing and lazy loading for below-the-fold images.
- Prefer optimised WebP images where available.

Suggested structure:

```text
public/
  images/
    brand/
      logo.svg
    instructor/
      kanhaiya-sir-placeholder.webp
    courses/
    activities/
    books/
    resources/
```

The placeholder image should be easy to replace without editing page layout code.

---

## 9. Technical requirements and architecture

### 9.1 Current frontend stack

- React
- Vite
- JavaScript
- CSS
- React Router
- Lucide React
- Recharts for the course growth chart
- Framer Motion or CSS transitions for motion, if used

### 9.2 Architecture principles

- Use reusable components.
- Separate page layout from content data.
- Keep navigation routes centralised.
- Keep WhatsApp number, Amazon URLs and other external destinations in configuration.
- Keep courses, books, FAQs, testimonials and chart data in separate data modules.
- Isolate form submission logic behind a service/helper function.
- Avoid placing future API calls directly inside presentation components.
- Use clear naming and a consistent folder structure.

Suggested project structure (adapt to the generated project as needed):

```text
src/
  assets/
  components/
    layout/
    common/
    courses/
    books/
    charts/
    forms/
  pages/
    Home/
    About/
    Courses/
    CourseDetails/
    LiveClasses/
    CourseGrowth/
    Materials/
    Books/
    Contact/
    FAQ/
  data/
    courses.js
    books.js
    faqs.js
    testimonials.js
    courseGrowth.js
  config/
    siteConfig.js
    assets.js
    externalLinks.js
  services/
    enquiryService.js
    courseService.js
    bookService.js
  hooks/
  styles/
  App.jsx
  main.jsx
```

### 9.3 Future backend integration

Possible future stack:
- Node.js
- Express
- MongoDB
- REST APIs
- Authentication and role-based authorisation

Potential API domains:
- `/api/courses`
- `/api/books`
- `/api/materials`
- `/api/enquiries`
- `/api/testimonials`
- `/api/analytics/course-growth`
- `/api/auth`
- `/api/students`

These are future integration suggestions, not endpoints that must exist in Version 1.0.

### 9.4 Data readiness

Frontend data should use predictable object structures. For example:

```js
const course = {
  id: "course-id",
  title: "Course title",
  summary: "Short course benefit",
  duration: null,
  level: null,
  image: "/images/courses/course-placeholder.webp",
  topics: [],
  enquiryEnabled: true
};

const book = {
  id: "book-id",
  title: "Book title",
  author: null,
  description: "Short book description",
  cover: "/images/books/book-placeholder.webp",
  amazonUrl: null
};
```

Unknown details should remain empty / null until confirmed. Do not fill them with invented business data.

---

## 10. Responsive requirements

### Desktop
- Use spacious layouts and multi-column sections.
- Keep navigation visible and readable.
- Use large but controlled visual elements.

### Tablet
- Adapt grids and spacing.
- Reduce heading sizes.
- Keep controls touch-friendly.

### Mobile
- Use single-column layouts where appropriate.
- Provide a mobile navigation menu.
- Use readable text and touch-friendly buttons.
- Prevent horizontal overflow.
- Simplify or disable non-essential motion.
- Keep WhatsApp and key CTAs easy to reach.

---

## 11. Accessibility and usability

The website should:
- Use semantic HTML landmarks and heading order.
- Provide keyboard navigation.
- Include visible focus indicators.
- Use descriptive labels for forms.
- Provide useful alt text for meaningful images.
- Maintain sufficient colour contrast.
- Use accessible accordion and menu controls.
- Avoid communicating status through colour alone.
- Respect `prefers-reduced-motion`.
- Display understandable validation and error messages.

---

## 12. Performance and quality requirements

- Optimise image size and format.
- Lazy-load non-critical images.
- Avoid unnecessary dependencies.
- Use route-level code splitting if appropriate.
- Prevent layout shifts by reserving image dimensions.
- Keep animations lightweight.
- Ensure all internal routes load correctly.
- Ensure external links point to configured destinations.
- Check console errors and broken assets before release.

---

## 13. Animation and interaction requirements

Use restrained motion such as:
- Fade-up entrance.
- Slide reveal.
- Subtle card lift.
- Image zoom on hover.
- Button hover/focus transitions.
- Smooth FAQ accordion.
- Light gallery transitions.
- Animated counters only for verified values.
- Animated hero gradient.

Suggested transition duration: 300–600ms. Avoid excessive movement, distracting parallax or animation that harms readability.

---

## 14. Content and data integrity

- Do not invent institute history, instructor qualifications, awards or achievements.
- Do not invent student reviews or ratings.
- Do not invent course prices, duration, schedules or guarantees.
- Do not invent contact details, WhatsApp number, address or social links.
- Do not invent Amazon URLs or video/resource links.
- Use clear editable placeholders or “Coming Soon” where details are not supplied.
- Mark all demonstration analytics as sample data.
- Obtain approval before publishing real student photographs, names or testimonials.

---

## 15. Testing and acceptance criteria

### Functional checks
- All navigation links open the correct page.
- Mobile menu opens and closes.
- Course cards open the correct details view.
- Course enquiry CTA opens WhatsApp with the expected pre-filled text once a valid number is configured.
- Book Buy Now opens the configured Amazon URL in a new tab.
- Missing external URLs do not create broken actions.
- Growth chart renders on desktop and mobile.
- Sample chart data is clearly labelled.
- FAQ accordion works by mouse and keyboard.
- Contact form validates required fields and gives honest feedback.
- Images can be replaced through the asset/configuration approach.

### Visual checks
- Updated official palette is applied consistently.
- Layout is not congested.
- Text remains concise.
- Text contrast is readable.
- Images maintain appropriate aspect ratios.
- Desktop, tablet and mobile layouts are usable.

### Technical checks
- Development server starts.
- Production build completes.
- No critical console errors.
- Routes work after refresh when deployment routing is configured.
- Components and data are separated cleanly.

---

## 16. Assumptions, dependencies and pending client inputs

The following details must be supplied or confirmed before the website can be considered fully populated:

- Official logo and brand assets.
- Approved photographs of Kanhaiya Sir.
- Approved student/classroom photographs.
- Confirmed course names, descriptions, duration, level and curriculum.
- Live/offline class details and demo video URLs.
- Confirmed WhatsApp number with country code.
- Contact email, phone, address and social links, if they should be displayed.
- Book titles, authors, cover images and exact Amazon product URLs.
- Study material files or destination URLs.
- Approved testimonials and permission to publish them.
- Verified institute-level course completion/growth dataset.
- Verified statistics and achievements.

Until supplied, use clearly labelled placeholders and do not imply that sample data is factual.

---

## 17. Delivery phases

### Phase 1 — Frontend website
- Design system and global layout.
- All public pages.
- Course and book showcases.
- WhatsApp enquiry links.
- Amazon book links.
- Course growth chart with labelled sample data.
- Responsive and accessible interactions.

### Phase 2 — Backend foundation
- Node.js / Express API.
- MongoDB models.
- Authentication and roles.
- Enquiry storage.
- Dynamic course, book and material data.

### Phase 3 — Learning platform
- Student dashboard.
- Course enrolment.
- Lessons, assignments and tests.
- Individual student progress.

### Phase 4 — Administration and payments
- Admin panel.
- Content and student management.
- Payment integration.
- Reporting and analytics.

---

## 18. Approval and change management

This SRD is the working requirements baseline for Version 1.0. Any change to scope, page structure, external integrations, data handling or backend functionality should be reviewed and recorded before implementation.

---

## 19. Final product statement

The REBEL Spoken English website is a premium, visual-first educational platform that introduces the institute, presents learning programmes and resources, builds trust and makes it easy for learners to enquire. Version 1.0 delivers the responsive frontend while keeping its data, components and services structured for future backend and LMS development.
