# REBEL Spoken English Website

A premium, responsive educational website for **REBEL Spoken English**, directed by **Kanhaiya Sir**. The website introduces the institute, showcases courses and books, shares learning resources, presents live-class information and helps visitors contact the institute.

> **Current release:** Frontend-first Version 1.0  
> **Project type:** React + Vite web application

---

## Contents

- [Project overview](#project-overview)
- [Goals](#goals)
- [Target audience](#target-audience)
- [Website sections](#website-sections)
- [Key features](#key-features)
- [Official brand palette](#official-brand-palette)
- [Technology stack](#technology-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Configuration](#configuration)
- [Course growth chart](#course-growth-chart)
- [Images and assets](#images-and-assets)
- [Backend-ready approach](#backend-ready-approach)
- [Development commands](#development-commands)
- [Deployment notes](#deployment-notes)
- [Pending content](#pending-content)
- [Project status](#project-status)

---

## Project overview

REBEL Spoken English is focused on helping learners improve:

- Spoken English
- Communication skills
- Personality development
- Interview preparation
- Confidence building

The website follows a modern EdTech/SaaS design approach rather than a traditional coaching-centre layout. It prioritises clear navigation, concise content, strong visuals and direct enquiry actions.

## Goals

- Build a professional online presence for REBEL Spoken English.
- Introduce Kanhaiya Sir and the institute.
- Showcase available courses, live classes, books and study materials.
- Present course growth information visually.
- Convert interested visitors into WhatsApp enquiries.
- Send book buyers to the correct Amazon product page.
- Keep images and business content easy to replace.
- Keep the frontend organised for future backend integration.

## Target audience

- School and college students.
- Job seekers and interview candidates.
- Working professionals.
- Competitive-exam aspirants.
- Parents.
- Existing students looking for classes and learning resources.

---

## Website sections

| Section | Purpose |
|---|---|
| Home | First impression, learning benefits, course highlights and primary CTAs |
| About | Institute story, mission, teaching philosophy and instructor profile |
| Courses | Course listing and course discovery |
| Course Details | Overview, topics, learning method, timeline and enquiry |
| Live Classes | Online/offline class information and demo videos |
| Course Growth | Institute-level course completion/growth chart |
| Study Materials | Notes, practice resources and learning materials |
| Books | Book showcase with Amazon purchase links |
| Contact | Contact information and enquiry form |
| FAQ | Answers to common questions through an accordion |

---

## Key features

### User experience
- Sticky navigation with a mobile menu.
- Responsive layouts for desktop, tablet and mobile.
- Minimal copy and image-led storytelling.
- Reusable cards and page components.
- Smooth, restrained transitions and scroll animations.
- Accessible labels, focus states and keyboard interactions.

### Courses
- Data-driven course cards.
- Course detail views.
- Course-specific WhatsApp enquiry messages.
- Course information can be updated centrally.

### WhatsApp enquiries
- Course enquiry buttons open WhatsApp.
- Messages can be pre-filled with the relevant course name.
- The WhatsApp number should be stored in one central configuration file.
- A valid number must be supplied before production use.

### Books and Amazon
- Replaceable book cover images.
- Book title, author and short description.
- Each book can have its own Amazon product URL.
- Buy Now opens the configured Amazon page in a new tab.
- Missing URLs should show a disabled or “Link Coming Soon” state. Do not use invented links.

### Course growth chart
- Responsive line chart for institute-level course completion/growth.
- Data should be maintained separately from the chart component.
- Monthly, yearly or all-time filters may be shown when the dataset supports them.
- Demo values must be labelled **Sample Data** until verified figures are supplied.
- This chart is not an individual student's live progress tracker in Version 1.0.

### Replaceable media
- Instructor, classroom, course and book images should use organised asset paths.
- Keep paths in a central asset configuration or relevant data objects.
- Use placeholders until approved photographs and covers are provided.

---

## Official brand palette

The following palette is the current approved palette for the website. It replaces the earlier draft colour system.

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

### Usage guidance

| Variable | Hex | Suggested usage |
|---|---|---|
| `--primary` | `#102D91` | Primary buttons, selected states and key actions |
| `--red` | `#F00016` | Gradient accent and selected highlights |
| `--pink` | `#C00072` | Gradient accent and visual emphasis |
| `--purple` | `#650080` | Gradient accent and decorative surfaces |
| `--yellow` | `#FFD900` | Small highlights, badges and selected icons |
| `--white` | `#FFFFFF` | Main text and high-contrast content |
| `--dark` | `#101014` | Main website background |

**Design direction:** dark premium background, white typography, red-pink-purple gradient accents, deep-blue primary actions and restrained yellow highlights. Keep contrast readable and avoid using every accent colour at equal intensity.

### Typography

- Headings: Poppins or Manrope.
- Body: Inter.
- Use bold, concise headings and readable body text.

---

## Technology stack

### Frontend

- React
- Vite
- JavaScript
- CSS
- React Router
- Lucide React
- Recharts (course growth chart)
- Framer Motion (optional animation library)

### Planned future backend

- Node.js
- Express
- MongoDB
- REST APIs
- Authentication and role-based access

The backend stack is planned for future phases; it is not part of the frontend-only release.

---

## Getting started

### Prerequisites

Install:

- Node.js (current LTS version recommended).
- npm (included with Node.js).
- Git (if cloning the repository).

Check your installed versions:

```bash
node -v
npm -v
```

### 1. Clone the repository

Replace the placeholder below with the actual repository URL:

```bash
git clone <YOUR_REPOSITORY_URL>
```

### 2. Open the project directory

```bash
cd <PROJECT_FOLDER>
```

If the React application is inside a subfolder, move into that folder before running npm commands.

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Vite will print the local development URL in the terminal. Open that URL in your browser.

### 5. Create a production build

```bash
npm run build
```

### 6. Preview the production build locally

```bash
npm run preview
```

---

## Project structure

The exact structure may vary with the generated implementation. Keep the code organised around reusable components, pages, data and configuration.

```text
rebel-spoken-english/
├── public/
│   ├── images/
│   │   ├── brand/
│   │   ├── instructor/
│   │   ├── courses/
│   │   ├── activities/
│   │   └── books/
│   └── favicon.svg
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   ├── common/
│   │   ├── courses/
│   │   ├── books/
│   │   ├── charts/
│   │   └── forms/
│   ├── pages/
│   │   ├── Home/
│   │   ├── About/
│   │   ├── Courses/
│   │   ├── CourseDetails/
│   │   ├── LiveClasses/
│   │   ├── CourseGrowth/
│   │   ├── Materials/
│   │   ├── Books/
│   │   ├── Contact/
│   │   └── FAQ/
│   ├── data/
│   │   ├── courses.js
│   │   ├── books.js
│   │   ├── faqs.js
│   │   ├── testimonials.js
│   │   └── courseGrowth.js
│   ├── config/
│   │   ├── siteConfig.js
│   │   ├── assets.js
│   │   └── externalLinks.js
│   ├── services/
│   │   ├── enquiryService.js
│   │   ├── courseService.js
│   │   └── bookService.js
│   ├── hooks/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── SRD.md
```

This is a suggested structure, not a requirement to rename an existing working project. Preserve the current Vite entry points and adapt the folders to the actual codebase.

---

## Configuration

Keep frequently changed values in one central location rather than scattering them through page components.

Example configuration:

```js
// src/config/siteConfig.js

export const siteConfig = {
  brandName: "REBEL Spoken English",
  directorName: "Kanhaiya Sir",

  // Add the confirmed WhatsApp number with country code.
  // Example format only: "91XXXXXXXXXX"
  whatsappNumber: "",

  contactEmail: "",
  contactPhone: "",
  address: ""
};
```

Example book data:

```js
// src/data/books.js

export const books = [
  {
    id: "book-01",
    title: "Book title",
    author: "",
    description: "Short book description.",
    cover: "/images/books/book-placeholder.webp",
    amazonUrl: ""
  }
];
```

Example course data:

```js
// src/data/courses.js

export const courses = [
  {
    id: "course-01",
    title: "Course title",
    summary: "Short course benefit.",
    duration: null,
    level: null,
    image: "/images/courses/course-placeholder.webp",
    topics: []
  }
];
```

Do not publish invented contact information, course details or purchase links. Replace empty values with client-approved information.

---

## Course growth chart

The course growth chart should read from a dedicated data file rather than hard-coded values inside the chart component.

Example shape (illustrative only):

```js
// src/data/courseGrowth.js

export const courseGrowth = {
  isSampleData: true,
  unit: "courses completed",
  data: [
    { period: "Jan", completed: 0 },
    { period: "Feb", completed: 0 },
    { period: "Mar", completed: 0 }
  ]
};
```

Replace the illustrative values with verified institute data before publishing real performance claims. The chart should display a visible “Sample Data” label while `isSampleData` is true.

---

## Images and assets

Suggested asset folders:

```text
public/images/
  brand/
  instructor/
  courses/
  activities/
  books/
  resources/
```

Guidelines:

- Use approved photos and book covers.
- Use descriptive filenames.
- Prefer optimised WebP images where possible.
- Keep image paths centralised or data-driven.
- Add descriptive alt text.
- Lazy-load images that are below the fold.
- Keep image dimensions/aspect ratios consistent within similar cards.
- Replace placeholders without changing component layout.

---

## Backend-ready approach

Version 1.0 is frontend-only. Keep the code ready for future backend integration by:

1. Separating data from presentation components.
2. Keeping API-related logic inside service modules.
3. Centralising external links and business configuration.
4. Using stable IDs for courses, books and resources.
5. Keeping form submission logic separate from form UI.
6. Avoiding direct database or authentication assumptions in frontend components.

Possible future API routes:

```text
GET    /api/courses
GET    /api/courses/:id
GET    /api/books
GET    /api/materials
POST   /api/enquiries
GET    /api/analytics/course-growth
POST   /api/auth/login
GET    /api/students/me
```

These routes are examples for a future backend and are not expected to work in the current frontend-only version.

---

## Development commands

Common Vite scripts:

| Command | Purpose |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start local development server |
| `npm run build` | Build the production website |
| `npm run preview` | Preview the production build |

Run only scripts that are present in the project's `package.json`.

---

## Deployment notes

Before deployment:

- Run `npm run build`.
- Resolve build errors and important console warnings.
- Configure the hosting platform to serve the Vite build output.
- Configure SPA fallback/rewrite rules so direct navigation to React Router routes works after refresh.
- Add the real WhatsApp number and verify the enquiry message.
- Add and test each Amazon product URL.
- Replace all placeholder images and content approved for publication.
- Replace or clearly label sample analytics.
- Test mobile, tablet and desktop layouts.
- Test all internal and external links.

---

## Pending content

The following information is required from the institute/client to complete the live website content:

- Official logo.
- Kanhaiya Sir's approved profile photographs and short biography.
- Approved classroom and student activity photographs.
- Confirmed course names, levels, duration, curriculum and schedules.
- Live and offline class details.
- Demo class/video URLs.
- WhatsApp number with country code.
- Contact phone, email, address and social links, if required.
- Book titles, authors, covers and exact Amazon product URLs.
- Study material files or valid resource URLs.
- Approved student testimonials and publication permission.
- Verified course completion/growth figures.
- Verified institute statistics and achievements.

Until the above details are supplied, use editable placeholders or “Coming Soon” states. Never present sample data as actual institute results.

---

## Project status

### Version 1.0 — Frontend

- [ ] Responsive navigation and footer.
- [ ] Home page.
- [ ] About page.
- [ ] Courses and course details.
- [ ] Live Classes page.
- [ ] Course Growth chart.
- [ ] Study Materials page.
- [ ] Books page with Amazon link configuration.
- [ ] Contact page and enquiry form.
- [ ] FAQ accordion.
- [ ] WhatsApp enquiry configuration.
- [ ] Replaceable image assets.
- [ ] Responsive and accessibility checks.
- [ ] Production build verification.

### Future versions

- [ ] Backend and database.
- [ ] Authentication.
- [ ] Student dashboard.
- [ ] LMS and course lessons.
- [ ] Assignments and tests.
- [ ] Admin panel.
- [ ] Online payments.
- [ ] Live student progress and analytics.

---

## Project documentation

- **[SRD.md](./SRD.md)** — Full software requirements, scope, user journeys, page requirements, features, design system, technical architecture, quality standards and delivery phases.
- **[README.md](./README.md)** — Project overview, setup instructions, structure, configuration and development guidance.

---

## Final note

REBEL Spoken English is intended to be more than a static coaching website. It should be a modern, visual-first learning platform that builds trust, helps students explore learning options and makes it simple to connect with the institute.
