import { CopyEmail } from "@/components/copy-email"
import { profile } from "@/lib/site-data"

export function SiteFooter() {
  return (
    <footer className="resume-footer">
      <div className="resume-footer-contact">
        <a className="resume-link" href={`mailto:${profile.email}`}>{profile.email}</a>
        <CopyEmail />
      </div>
      <p>&copy; {new Date().getFullYear()} {profile.name}</p>
    </footer>
  )
}
