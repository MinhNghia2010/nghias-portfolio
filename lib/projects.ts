import type { StaticImageData } from "next/image"
import cosmeticaCover from "@/public/images/projects/cosmetica-cover.png"
import cosmeticaImage from "@/public/images/projects/cosmetica-catalog.png"
import cosmeticaFeed from "@/public/images/projects/cosmetica-community-feed.png"
import cosmeticaProductDetails from "@/public/images/projects/cosmetica-product-details.png"
import cosmeticaProfile from "@/public/images/projects/cosmetica-profile.png"
import cosmeticaReviews from "@/public/images/projects/cosmetica-reviews.png"
import jimFortImage from "@/public/images/projects/jim-fort-memberships.png"
import jimFortOverview from "@/public/images/projects/jim-fort-owner-overview.png"
import jimFortSchedule from "@/public/images/projects/jim-fort-trainer-schedule.png"
import jimFortSubscriptions from "@/public/images/projects/jim-fort-member-subscriptions.png"
import phimHubCover from "@/public/images/projects/phimhub-cover.png"
import phimHubHome from "@/public/images/Home Page - Desktop.jpg"
import phimHubMoviesAndShows from "@/public/images/Movies & Shows Page - Desktop.jpg"

export type PortfolioProject = {
  slug: string
  title: string
  lines: string[]
  category: string
  image: StaticImageData
  imageAlt: string
  detailImage?: { src: StaticImageData; alt: string }
  screenshots?: { src: StaticImageData; alt: string; caption: string }[]
  description: string
  year?: string
  role: string
  status?: string
  links: { label: string; href: string }[]
}

export const projects: PortfolioProject[] = [
  {
    slug: "jim-fort",
    title: "Jim Fort",
    lines: ["Jim Fort"],
    category: "Next.js · TypeScript · Supabase",
    image: jimFortImage,
    imageAlt: "Jim Fort’s Memberships dashboard with member counts, revenue, and membership plans",
    screenshots: [
      {
        src: jimFortOverview,
        alt: "Owner workspace with gym revenue, member counts, facility usage, and membership charts",
        caption: "Owner overview",
      },
      {
        src: jimFortSchedule,
        alt: "Trainer workspace with a monthly session calendar and sessions awaiting feedback",
        caption: "Trainer schedule",
      },
      {
        src: jimFortSubscriptions,
        alt: "Member workspace with a directory of subscriptions, payment amounts, and activation statuses",
        caption: "Member subscriptions",
      },
    ],
    description: "A gym management app for owners, managers, trainers, and members. Each role has a workspace for tasks such as managing memberships, scheduling training sessions, and tracking payments.",
    year: "2026",
    role: "Full-stack development",
    status: "Completed",
    links: [
      { label: "Visit website", href: "https://jim-fort.vercel.app/login" },
      { label: "View source", href: "https://github.com/MinhNghia2010/jim-fort" },
    ],
  },
  {
    slug: "cosmetica",
    title: "Cosmetica",
    lines: ["Cosmetica"],
    category: "Next.js · TypeScript · PostgreSQL",
    image: cosmeticaImage,
    imageAlt: "Cosmetica’s product catalog with category filters, shade swatches, and product ratings",
    detailImage: {
      src: cosmeticaCover,
      alt: "Cosmetica’s homepage featuring a Jumbo Lip Pencil review and a grid of trending beauty products",
    },
    screenshots: [
      {
        src: cosmeticaFeed,
        alt: "Cosmetica’s community feed showing member posts, images, and reactions",
        caption: "Community feed",
      },
      {
        src: cosmeticaReviews,
        alt: "Cosmetica’s reviews page showing top product reviews and popular reviewers",
        caption: "Product reviews",
      },
      {
        src: cosmeticaProfile,
        alt: "A Cosmetica member profile with follower counts, products used, and written reviews",
        caption: "Member profile",
      },
      {
        src: cosmeticaProductDetails,
        alt: "Cosmetica product details with shade options, ratings, longevity, and price value",
        caption: "Product details",
      },
    ],
    description: "A beauty discovery and review platform. Users can browse a cosmetics catalog, read and write product reviews, and see what others are trying in a community activity feed.",
    year: "2026",
    role: "Full-stack development",
    status: "Ongoing",
    links: [
      { label: "Open sign-in page", href: "https://cosmetica-eta.vercel.app/sign-in" },
    ],
  },
  {
    slug: "uwux",
    title: "PhimHub",
    lines: ["PhimHub"],
    category: "Streaming website design · Figma",
    image: phimHubCover,
    imageAlt: "PhimHub streaming homepage with a film poster grid and a central play symbol",
    detailImage: {
      src: phimHubHome,
      alt: "Full PhimHub desktop homepage design with content categories, supported devices, and subscription plans",
    },
    screenshots: [
      {
        src: phimHubMoviesAndShows,
        alt: "Full PhimHub Movies & Shows desktop design with genre, trending, and new release sections",
        caption: "Movies & Shows",
      },
    ],
    description: "A streaming website design created in Figma. The homepage introduces the service and subscription plans, and the Movies & Shows page organizes the catalog by genre, popularity, and new releases.",
    year: "2025",
    role: "UI/UX design",
    status: "Completed",
    links: [
      {
        label: "View Figma design",
        href: "https://www.figma.com/design/864NYcMvWAU3bKm3XFYT4S/UwUx?node-id=7-8627&t=SMqAMZkWgQBBf4gf-1",
      },
    ],
  },
]
